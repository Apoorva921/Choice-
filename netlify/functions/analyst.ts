interface GeminiRequestBody {
  question?: string;
  context?: string;
}

interface CompetitorComparisonItem {
  competitor: string;
  metric: string;
  comparisonNote: string;
}

interface ValidatedGeminiResponse {
  queryMatched: string;
  choicePosition: string;
  competitorComparison: CompetitorComparisonItem[];
  supportingEvidence: string[];
  identifiedGap: string;
  recommendedAction: string;
  relevanceToChoice: string;
  kpiToMeasure: string;
  dataCaveat?: string;
}

function isValidStructuredResponse(obj: unknown): obj is ValidatedGeminiResponse {
  if (!obj || typeof obj !== 'object') return false;
  const r = obj as Record<string, unknown>;
  if (
    typeof r.queryMatched !== 'string' ||
    !r.queryMatched.trim() ||
    typeof r.choicePosition !== 'string' ||
    !r.choicePosition.trim() ||
    typeof r.identifiedGap !== 'string' ||
    !r.identifiedGap.trim() ||
    typeof r.recommendedAction !== 'string' ||
    !r.recommendedAction.trim() ||
    typeof r.relevanceToChoice !== 'string' ||
    !r.relevanceToChoice.trim() ||
    typeof r.kpiToMeasure !== 'string' ||
    !r.kpiToMeasure.trim()
  ) {
    return false;
  }
  if (!Array.isArray(r.supportingEvidence) || r.supportingEvidence.length === 0) {
    return false;
  }
  if (!Array.isArray(r.competitorComparison)) {
    return false;
  }
  for (const c of r.competitorComparison) {
    if (
      !c ||
      typeof c !== 'object' ||
      typeof (c as Record<string, unknown>).competitor !== 'string' ||
      typeof (c as Record<string, unknown>).metric !== 'string' ||
      typeof (c as Record<string, unknown>).comparisonNote !== 'string'
    ) {
      return false;
    }
  }
  return true;
}

export const handler = async (event: { httpMethod: string; body: string | null }) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 503,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: 'GEMINI_API_KEY is not configured in Netlify environment variables.',
        userMessage: 'Live Gemini AI is temporarily unavailable. Showing verified project data analysis instead.',
        fallbackRequired: true,
      }),
    };
  }

  let parsed: GeminiRequestBody = {};
  try {
    parsed = event.body ? JSON.parse(event.body) : {};
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: 'Invalid JSON request body.',
        userMessage: 'Could not read your request. Showing verified rule-based analysis instead.',
        fallbackRequired: true,
      }),
    };
  }

  const question = (parsed.question || '').trim();
  const context = (parsed.context || '').trim();

  if (!question) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Question is required.' }),
    };
  }

  const systemInstruction = `You are a Business Analyst working for Choice Equity Broking's management team.
Analyze every question from Choice Equity Broking's perspective against Zerodha, Groww, Angel One, and Upstox.

STRICT GROUNDING & ACCURACY RULES:
1. Use ONLY the verified context provided below. NEVER invent numbers, sources, percentages, city customer counts, or unverified claims.
2. If the verified context does not contain enough information to answer, state "Insufficient verified data to answer this question" clearly.
3. Write in simple, clear, everyday professional English—short sentences and bullet points, no jargon.
4. Clearly distinguish Choice International Ltd. Consolidated financials (₹921.7 Cr FY25 rev, ₹162.7 Cr PAT) from Choice Equity Broking Standalone figures (₹349.47 Cr FY24 rev, ₹89.12 Cr PBT). Never treat consolidated group results as standalone brokerage figures.
5. Clearly label any future numerical target as "Proposed management target — illustrative strategic objective, not an actual result or guaranteed forecast."
6. Do NOT treat Choice CBAs vs Angel One APs as directly comparable evidence.
7. Output valid JSON matching this exact schema:
{
  "queryMatched": "Short clear title of the analysis",
  "choicePosition": "1-2 clear sentences on Choice's verified current position",
  "competitorComparison": [
    { "competitor": "Broker Name", "metric": "Verified numbers", "comparisonNote": "How Choice compares" }
  ],
  "supportingEvidence": ["Verified fact with source/period", "Verified fact with source/period"],
  "identifiedGap": "Clear gap between Choice and leading competitor(s)",
  "recommendedAction": "Specific business action for Choice management",
  "relevanceToChoice": "Why this action matters specifically to Choice",
  "kpiToMeasure": "Proposed management target — illustrative strategic objective, not an actual result or guaranteed forecast: <target>",
  "dataCaveat": "Optional scope warning or Insufficient Data note"
}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000);
  const candidateModels = ['gemini-3.5-flash-lite', 'gemini-flash-latest'];

  try {
    let response: Response | null = null;
    for (const modelName of candidateModels) {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      response = await fetch(geminiUrl, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `VERIFIED PROJECT CONTEXT:\n${context}\n\nMANAGEMENT QUESTION:\n${question}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (response.status !== 404) {
        break;
      }
    }

    clearTimeout(timeoutId);

    if (!response) {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'No response received from Gemini API.',
          userMessage: 'Live Gemini AI is temporarily unavailable. Showing verified project data analysis instead.',
          fallbackRequired: true,
        }),
      };
    }

    if (response.status === 429) {
      return {
        statusCode: 429,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Gemini API rate limit reached.',
          userMessage: 'Live Gemini AI is temporarily busy (rate limit reached). Showing verified project data analysis instead.',
          fallbackRequired: true,
        }),
      };
    }

    if (!response.ok) {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: `Gemini API returned HTTP ${response.status}.`,
          userMessage: 'Live Gemini AI is temporarily unavailable. Showing verified project data analysis instead.',
          fallbackRequired: true,
        }),
      };
    }

    const data = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
    };
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const textPart = parts.find((p) => !p.thought && typeof p.text === 'string') ?? parts[0];
    const rawText = textPart?.text?.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    if (!rawText) {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Empty response from Gemini.',
          userMessage: 'Live Gemini AI returned an empty response. Showing verified project data analysis instead.',
          fallbackRequired: true,
        }),
      };
    }

    let structured: unknown;
    try {
      structured = JSON.parse(rawText);
    } catch {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Malformed JSON returned by Gemini.',
          userMessage: 'Live Gemini AI returned an unreadable format. Showing verified project data analysis instead.',
          fallbackRequired: true,
        }),
      };
    }

    if (!isValidStructuredResponse(structured)) {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Gemini response missed required structured fields.',
          userMessage: 'Live Gemini AI response failed validation. Showing verified project data analysis instead.',
          fallbackRequired: true,
        }),
      };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...structured, engineMode: 'gemini-live' }),
    };
  } catch (err) {
    clearTimeout(timeoutId);
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return {
      statusCode: isTimeout ? 504 : 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: isTimeout ? 'Gemini request timed out.' : err instanceof Error ? err.message : 'Serverless error',
        userMessage: isTimeout
          ? 'Live Gemini AI timed out after 18 seconds. Showing verified project data analysis instead.'
          : 'Live Gemini AI could not be reached. Showing verified project data analysis instead.',
        fallbackRequired: true,
      }),
    };
  }
};
