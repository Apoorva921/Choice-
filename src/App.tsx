import { useEffect, useState } from 'react';
import { ArrowUp, BookOpen, Menu, ShieldCheck, X } from 'lucide-react';
import { OverviewSection } from './sections/OverviewSection';
import { BusinessPerformanceSection } from './sections/BusinessPerformanceSection';
import { ProductsSection } from './sections/ProductsSection';
import { PricingSection } from './sections/PricingSection';
import { GeographySection } from './sections/GeographySection';
import { CustomerExperienceSection } from './sections/CustomerExperienceSection';
import { GapAndSwotSection } from './sections/GapAndSwotSection';
import { AiAnalystSection } from './sections/AiAnalystSection';
import { RecommendationsSection } from './sections/RecommendationsSection';
import { GlossaryModal } from './components/GlossaryModal';

const PRESENTATION_SECTIONS = [
  { id: 'sec-overview', num: '01', label: 'Project Overview', desc: 'Key highlights' },
  { id: 'sec-competitors', num: '02', label: 'Competitor Overview', desc: 'All 5 companies' },
  { id: 'sec-performance', num: '03', label: 'Business Performance', desc: 'Revenue, profit & clients' },
  { id: 'sec-products', num: '04', label: 'Products & Services', desc: 'Product comparison' },
  { id: 'sec-pricing', num: '05', label: 'Pricing & Brokerage', desc: 'Fees, MTF & calculators' },
  { id: 'sec-geography', num: '06', label: 'Geographical Presence', desc: 'India map & branches' },
  { id: 'sec-cx', num: '07', label: 'Customer Experience', desc: 'Ratings & complaints' },
  { id: 'sec-gaps', num: '08', label: 'Gap Analysis & SWOT', desc: 'Where Choice leads or lags' },
  { id: 'sec-analyst', num: '09', label: 'AI Business Analyst', desc: 'Ask questions & insights' },
  { id: 'sec-recommendations', num: '10', label: 'Strategic Roadmap', desc: 'Next steps & goals' },
];

export function App() {
  const [activeId, setActiveId] = useState<string>('sec-overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0.05 }
    );

    for (const sec of PRESENTATION_SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setShowBackToTop(scrollTop > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col lg:flex-row">
      {/* Subtle Top Reading Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-slate-200/70">
        <div
          className="h-full bg-blue-700 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Left Consulting Presentation Table of Contents */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200">
        <div className="border-b border-slate-200 px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-sm font-bold text-white">
              C
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-slate-900">
                Choice Intelligence
              </h1>
              <p className="text-[11px] text-slate-500">Choice vs 4 Peers</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 px-3 py-4 overflow-y-auto">
          {PRESENTATION_SECTIONS.map((sec) => {
            const active = activeId === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className={`w-full flex items-start gap-2.5 rounded-md px-3 py-2 text-left transition cursor-pointer ${
                  active
                    ? 'bg-blue-50 text-blue-900 border-l-2 border-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span
                  className={`font-mono-num mt-0.5 text-[11px] font-bold ${
                    active ? 'text-blue-700' : 'text-slate-400'
                  }`}
                >
                  {sec.num}
                </span>
                <div>
                  <div className="text-xs font-semibold leading-snug">{sec.label}</div>
                  <div className="text-[11px] text-slate-400">{sec.desc}</div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4 space-y-2.5 text-xs">
          <button
            onClick={() => setGlossaryOpen(true)}
            className="flex w-full items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-blue-700" />
            Financial Terms Glossary
          </button>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            Verified Public Data Only
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded bg-slate-900 text-xs font-bold text-white">
            C
          </div>
          <span className="text-sm font-bold text-slate-900">Choice Intelligence</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGlossaryOpen(true)}
            className="rounded border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700"
          >
            Glossary
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded border border-slate-200 p-1.5 text-slate-700"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Jump Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[53px] z-20 max-h-[75vh] overflow-y-auto border-b border-slate-200 bg-white p-3 shadow-lg lg:hidden">
          <div className="grid gap-1">
            {PRESENTATION_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className={`flex items-center gap-2.5 rounded px-3 py-2 text-left text-xs font-semibold ${
                  activeId === sec.id ? 'bg-blue-50 text-blue-800' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="font-mono-num text-[11px] text-slate-400">{sec.num}</span>
                <span>{sec.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Continuous Presentation Document */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <div className="hidden lg:flex items-center justify-between border-b border-slate-200 bg-white px-8 py-3">
          <div className="text-xs text-slate-600">
            <strong className="text-slate-900">Choice Equity Broking</strong> vs Zerodha · Groww · Angel One · Upstox
          </div>
          <div className="text-xs text-slate-400">FY24 – Mar 2026 Verified Data</div>
        </div>

        <main className="flex-1 px-4 py-8 sm:px-8 sm:py-10 max-w-6xl w-full mx-auto space-y-12">
          <OverviewSection />
          <hr className="border-slate-200" />
          <BusinessPerformanceSection />
          <hr className="border-slate-200" />
          <ProductsSection />
          <hr className="border-slate-200" />
          <PricingSection />
          <hr className="border-slate-200" />
          <GeographySection />
          <hr className="border-slate-200" />
          <CustomerExperienceSection />
          <hr className="border-slate-200" />
          <GapAndSwotSection />
          <hr className="border-slate-200" />
          <AiAnalystSection />
          <hr className="border-slate-200" />
          <RecommendationsSection />
        </main>
      </div>

      {/* Back to Top Control */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-md hover:bg-slate-50 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Top
        </button>
      )}

      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}

export default App;
