export type BrokerId = 'choice' | 'zerodha' | 'groww' | 'angelone' | 'upstox';

export type CompetitiveStatus =
  | 'Competitive Leader'
  | 'Competitive'
  | 'At Par'
  | 'Needs Improvement'
  | 'Significant Gap'
  | 'Insufficient Data';

export type ComparisonDirection = 'higher-better' | 'lower-better' | 'neutral';

export type DataClassification =
  | 'Official Reported'
  | 'Calculated'
  | 'Secondary Verified'
  | 'Hypothesis'
  | 'Unavailable';

export interface SourceRecord {
  title: string;
  url: string;
  publisher: string;
  accessDate: string;
  reportingPeriod: string;
  definition: string;
  entity: string;
  classification: DataClassification;
  verificationStatus: 'Verified Direct URL' | 'Requires source verification';
}

export interface BrokerProfile {
  id: BrokerId;
  name: string;
  legalEntity: string;
  shortName: string;
  isBenchmark: boolean;
  businessModel: string;
  foundedYear: number;
  headquarters: string;
  flagshipApp: string;
  accentColor: string;
  summary: string;
}

export interface FinancialMetricRow {
  id: string;
  parameter: string;
  category: 'Financials' | 'Clients & Scale';
  unit: string;
  period: string;
  direction: ComparisonDirection;
  scopeNote: string;
  accountingScopeWarning?: string;
  source: string;
  sourceRecord: SourceRecord;
  values: Record<BrokerId, number | null>;
  displayValues: Record<BrokerId, string>;
  learningFromPeers: string;
}

export interface PricingParameter {
  id: string;
  parameter: string;
  category: 'Account & AMC' | 'Brokerage' | 'MTF & Charges';
  direction: ComparisonDirection;
  numericChoiceComparisonPossible: boolean;
  numericValues?: Record<BrokerId, number | null>;
  unit?: string;
  displayValues: Record<BrokerId, string>;
  advantageOwner: string;
  choiceStatus: CompetitiveStatus;
  gapNote: string;
  source: string;
  sourceRecord: SourceRecord;
}

export interface ProductFeatureRow {
  id: string;
  feature: string;
  category: 'Investments' | 'Trading & Tech' | 'Advisory & Wealth';
  availability: Record<BrokerId, 'Available' | 'Limited / Paid' | 'Not Available' | 'Discontinued'>;
  details: Record<BrokerId, string>;
  choicePosition: CompetitiveStatus;
  strategicImplication: string;
  source: string;
  sourceRecord: SourceRecord;
}

export interface ChoiceVerifiedCity {
  city: string;
  state: string;
  region: 'West' | 'North' | 'South' | 'East' | 'Central';
  tier: 'Tier 1' | 'Tier 2';
  lat: number;
  lon: number;
  verifiedLocalities: string;
  presenceType: string;
  source: string;
  sourceRecord: SourceRecord;
}

export interface CompetitorPhysicalLocation {
  id: string;
  brokerId: Exclude<BrokerId, 'choice'>;
  city: string;
  state: string;
  lat: number;
  lon: number;
  locationType: string;
  networkNote: string;
  sourceRecord: SourceRecord;
}

export interface GeoComparisonRow {
  brokerId: BrokerId;
  modelType: string;
  directBranches: string;
  partnerNetwork: string;
  statesCovered: string;
  cityReach: string;
  digitalAvailability: string;
  source: string;
  sourceRecord: SourceRecord;
}

export interface ExpansionOpportunity {
  market: string;
  state: string;
  region: 'West' | 'North' | 'South' | 'East' | 'Central';
  lat: number;
  lon: number;
  currentChoicePresence: string;
  competitorBenchmark: string;
  rationale: string;
  evidenceTag: 'Verified Gap' | 'Hypothesis — Requires Validation' | 'Illustrative hypothesis — not directly comparable';
}

export interface CustomerPlatformMetric {
  brokerId: BrokerId;
  playStoreRating: number | null;
  playStoreRatingDisplay: string;
  playStoreReviews: string;
  playStoreDownloads: string;
  trustpilotRating: number | null;
  trustpilotReviews: string;
  nseComplaintsFY25: number | null;
  nseActiveClientsFY25: number | null;
  nseComplaintRateFY25Pct: number | null;
  nseComplaintsFY26: number | null;
  nseActiveClientsFY26: number | null;
  nseComplaintRateFY26Pct: number | null;
  nseResolutionNote: string;
  source: string;
  sourceRecord: SourceRecord;
}

export interface PublicReviewRecord {
  id: string;
  brokerId: BrokerId;
  platform: string;
  date: string;
  rating: number | null;
  reviewText: string;
  sourceUrl: string;
  isBuiltInSample?: boolean;
}

export interface CustomerSentimentProfile {
  brokerId: BrokerId;
  curationNote: string;
  strengthsPraised: string[];
  recurringComplaints: string[];
  onboardingFeedback: string;
  supportFeedback: string;
  techStabilityFeedback: string;
  whatChoiceCanLearn: string;
  sources: string;
}

export interface SwotItem {
  id: string;
  title: string;
  detail: string;
  evidenceType: 'Verified Evidence' | 'Hypothesis — Requires Validation';
  source: string;
  relatedCompetitor: string;
}

export interface GapAnalysisItem {
  id: string;
  parameter: string;
  category: 'Business Performance' | 'Products & Pricing' | 'Geography' | 'Customer Experience';
  choicePosition: string;
  classification: CompetitiveStatus;
  leadingCompetitor: string;
  leadingCompetitorMetric: string;
  evidence: string;
  competitiveGap: string;
  recommendedImprovement: string;
  targetKpi: string;
}

export interface AnalystStructuredResponse {
  queryMatched: string;
  engineMode?: 'gemini-live' | 'rule-fallback';
  fallbackReason?: string;
  choicePosition: string;
  competitorComparison: {
    competitor: string;
    metric: string;
    comparisonNote: string;
  }[];
  supportingEvidence: string[];
  identifiedGap: string;
  recommendedAction: string;
  relevanceToChoice: string;
  kpiToMeasure: string;
  dataCaveat?: string;
}
