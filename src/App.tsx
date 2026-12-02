import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileDown,
  Menu,
  Printer,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  AUDIT_FINDINGS,
  EXPECTED_BENEFITS,
  PRIORITY_MATRIX,
  ROADMAP_PHASES,
  SITE_INVENTORY,
  WEBSITE_URL,
  type AuditCategory,
  type PriorityLevel,
} from './data/auditData';
import { AnnotatedWireframes } from './components/AnnotatedWireframes';
import { RedesignShowcase } from './components/RedesignShowcase';
import { BeforeAfterSection } from './components/BeforeAfterSection';

const PRIORITY_STYLES: Record<PriorityLevel, { text: string; bg: string; border: string }> = {
  Critical: { text: '#991B1B', bg: '#FEF2F2', border: '#FCA5A5' },
  High: { text: '#9A3412', bg: '#FFF7ED', border: '#FDBA74' },
  Medium: { text: '#1D4ED8', bg: '#EFF6FF', border: '#93C5FD' },
  Low: { text: '#334155', bg: '#F8FAFC', border: '#CBD5E1' },
};

function SectionHeading({
  number,
  kicker,
  title,
  subtitle,
}: {
  number: string;
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 border-b border-[#E5DFD3] pb-5">
      <div className="text-xs font-medium tracking-widest uppercase text-[#0D7A7A] mb-2">
        <span className="font-mono">{number}</span>
        <span className="mx-2 text-[#94A3B8]" aria-hidden="true">·</span>
        <span>{kicker}</span>
      </div>
      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-[#475569] max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [categoryFilter, setCategoryFilter] = useState<AuditCategory | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | 'All'>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredFindings = AUDIT_FINDINGS.filter((item) => {
    const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
    const matchPri = priorityFilter === 'All' || item.priority === priorityFilter;
    return matchCat && matchPri;
  });

  const handlePrintA4 = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0B1F3A]">
      {/* Top Navigation Bar (Strict 3-Zone Contract, Hidden in A4 Print) */}
      <header className="no-print sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#cover"
            className="font-serif text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0"
          >
            IAF Digital Experience Lab
          </a>

          {/* Zone 2: 5 Concise Single-Line Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#475569]">
            <a
              href="#executive-summary"
              className="hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Executive Brief
            </a>
            <a
              href="#annotated-screenshots"
              className="hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Annotated Screens
            </a>
            <a
              href="#ux-audit"
              className="hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              UX Audit
            </a>
            <a
              href="#redesign-concepts"
              className="hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Redesign Lab
            </a>
            <a
              href="#roadmap"
              className="hover:text-[#0B1F3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Roadmap
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrintA4}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold rounded hover:bg-[#132F54] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A7A]"
            >
              <Printer className="w-3.5 h-3.5" />
              Export A4 PDF
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#0B1F3A] border border-[#E5DFD3] rounded cursor-pointer"
              aria-label="Toggle report sections"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Section Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5DFD3] bg-white px-5 py-4 flex flex-col gap-3 text-sm font-medium text-[#0B1F3A]">
            <a href="#executive-summary" onClick={() => setMobileMenuOpen(false)}>
              02. Executive Summary
            </a>
            <a href="#annotated-screenshots" onClick={() => setMobileMenuOpen(false)}>
              05. Annotated Screenshots
            </a>
            <a href="#ux-audit" onClick={() => setMobileMenuOpen(false)}>
              06. Detailed UX Audit
            </a>
            <a href="#redesign-concepts" onClick={() => setMobileMenuOpen(false)}>
              08. Redesigned UI Concepts
            </a>
            <a href="#roadmap" onClick={() => setMobileMenuOpen(false)}>
              12. Implementation Roadmap
            </a>
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-16 print:max-w-none print:px-0 print:py-0 print:space-y-8">
        {/* ================================================================
            SECTION 01: COVER PAGE
           ================================================================ */}
        <section
          id="cover"
          className="print-break-after bg-[#0B1F3A] text-white rounded-md overflow-hidden border border-[#071526] shadow-sm print:rounded-none"
        >
          <div className="p-8 sm:p-14 md:p-16 flex flex-col justify-between min-h-[620px] print:min-h-[255mm]">
            {/* Top Monograph Index */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6 text-xs tracking-widest uppercase text-[#5EEAD4]">
              <span>01 · Website UX Audit &amp; Redesign Proposal</span>
              <span className="font-mono text-slate-300">Edition 2026</span>
            </div>

            {/* Center Editorial Title Block */}
            <div className="my-12 space-y-6 max-w-3xl">
              <div className="text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-300 font-medium">
                Digital Consultancy Case Study for InAmigos Foundation
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] text-white">
                IAF DIGITAL EXPERIENCE LAB
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-[#5EEAD4] leading-snug">
                From Digital Presence to Digital Impact
              </p>
              <div className="pt-4 border-t border-white/15 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                An evidence-based evaluation of InAmigos Foundation’s public web experience—examining
                information architecture, programme clarity, volunteer onboarding, donor trust,
                accessibility, and practical redesign concepts.
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D7A7A] text-white text-xs font-semibold rounded hover:bg-[#0B6B6B] transition-colors"
                >
                  Audited Site: inamigosfoundation.org.in
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handlePrintA4}
                  className="no-print inline-flex items-center gap-2 px-5 py-2.5 border border-white/30 text-white text-xs font-semibold rounded hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  Save as A4 PDF
                </button>
              </div>
            </div>

            {/* Bottom Colophon Grid */}
            <div className="pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
              <div>
                <div className="uppercase tracking-wider text-slate-400 mb-1">Prepared By</div>
                <div className="font-semibold text-white text-sm">Likhith R</div>
              </div>
              <div>
                <div className="uppercase tracking-wider text-slate-400 mb-1">Organisation</div>
                <div className="font-semibold text-white text-sm">InAmigos Foundation</div>
              </div>
              <div>
                <div className="uppercase tracking-wider text-slate-400 mb-1">Deliverable</div>
                <div className="font-semibold text-white text-sm">UX Audit &amp; Redesign</div>
              </div>
              <div>
                <div className="uppercase tracking-wider text-slate-400 mb-1">Year</div>
                <div className="font-mono font-semibold text-white text-sm">2026</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 02: EXECUTIVE SUMMARY
           ================================================================ */}
        <section id="executive-summary" className="report-section">
          <SectionHeading
            number="02"
            kicker="Executive Summary"
            title="Bridging grassroots credibility and digital clarity"
            subtitle="InAmigos Foundation has built substantial pan-India momentum since September 2020. Aligning its web experience with that real-world credibility unlocks stronger donor, volunteer, and CSR outcomes."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              <p>
                A full heuristic and structural inspection of{' '}
                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D7A7A] font-semibold underline underline-offset-4"
                >
                  inamigosfoundation.org.in
                </a>{' '}
                shows a foundation with genuine institutional credentials—Section 8 registration,
                80G and 12A tax exemptions, CSR-1 eligibility, NITI Aayog registration, and ISO
                9001:2015 certification—built on a modern Next.js architecture.
              </p>
              <p>
                However, critical execution gaps currently dilute that credibility at key moments of
                visitor evaluation. Most urgently, a live draft cause at{' '}
                <span className="font-mono text-xs bg-[#F3EFE7] px-1.5 py-0.5 rounded">/causes/new</span>{' '}
                renders unedited placeholder text (<span className="font-mono text-xs">&ldquo;Testintggg&rdquo;</span>)
                inside both the main navigation and the live <span className="font-mono text-xs">/donate</span>{' '}
                designation menu, while the homepage announces &ldquo;7 programmes&rdquo; yet displays only six.
              </p>
              <p>
                Compounding this, impact counters initialize at <span className="font-mono text-xs">0</span>{' '}
                inside hidden scroll-reveal blocks, three different email domains appear across Contact,
                Events, and Footer, registration certificates display an empty state, and all featured
                homepage events date back to early 2025. Resolving these findings systematically turns
                passive presence into measurable engagement.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 content-start">
              {[
                { num: '10', label: 'Core Site Areas Audited', note: 'Verified against live HTML & routes' },
                { num: '03', label: 'Critical Defects Found', note: 'Live test route, SSR 0s, donate dropdown' },
                { num: '06', label: 'Redesign Concepts Built', note: 'Hero, Causes, Impact, Volunteer, Events, Contact' },
                { num: '03', label: 'Phased Delivery Waves', note: 'Quick wins through advanced governance' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-4 bg-white border border-[#E5DFD3] rounded-md space-y-1"
                >
                  <div className="font-mono tabular-nums text-2xl font-semibold text-[#0B1F3A]">
                    {kpi.num}
                  </div>
                  <div className="text-xs font-semibold text-[#0D7A7A]">{kpi.label}</div>
                  <div className="text-[11px] text-[#64748B] leading-snug">{kpi.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 03: PROJECT OBJECTIVES & METHODOLOGY
           ================================================================ */}
        <section id="methodology" className="report-section">
          <SectionHeading
            number="03"
            kicker="Project Objectives & Methodology"
            title="Evidence-based auditing grounded in real visitor journeys"
            subtitle="Every finding in this report was verified directly against live pages of inamigosfoundation.org.in, separating confirmed DOM defects from runtime metrics that require live browser instrumentation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                index: '01 · Objective',
                title: 'Diagnose Friction Across Key Journeys',
                body: 'Evaluate first-time visitor orientation, volunteer and internship conversion, donor assurance, and CSR due-diligence readiness across all ten audited areas.',
              },
              {
                index: '02 · Methodology',
                title: 'Direct Route & Heuristic Inspection',
                body: 'Inspected rendered HTML, navigation structures, form semantics, metadata, and sub-routes (/, /about, /causes, /causes/new, /volunteer, /donate, /events, /contact, /resources/*, /privacy).',
              },
              {
                index: '03 · Verification Standard',
                title: 'Zero Invented Claims Policy',
                body: 'All cited text, routes, and defects exist on the live site. Dynamic metrics such as Core Web Vitals, computed CSS contrast, and keyboard traps are explicitly labeled as requiring live testing.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-5 bg-white border border-[#E5DFD3] rounded-md space-y-2 print-avoid-break"
              >
                <div className="font-mono text-xs text-[#0D7A7A] font-medium">{card.index}</div>
                <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">{card.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 04: EXISTING WEBSITE OVERVIEW
           ================================================================ */}
        <section id="existing-overview" className="report-section">
          <SectionHeading
            number="04"
            kicker="Existing Website Overview"
            title="Current architecture, verified programmes, and credentials"
            subtitle="Understanding what already works well ensures the redesign preserves InAmigos Foundation’s authentic voice and legal compliance foundation."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Site Architecture Table */}
            <div className="lg:col-span-7 border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break">
              <div className="px-5 py-3.5 bg-[#F3EFE7] border-b border-[#E5DFD3] flex items-center justify-between">
                <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
                  Current Top-Level Navigation Inventory
                </h3>
                <span className="font-mono text-xs text-[#475569]">32 Total Nav Items</span>
              </div>
              <div className="divide-y divide-[#E5DFD3] text-xs">
                {SITE_INVENTORY.topNavGroups.map((row) => (
                  <div key={row.group} className="px-5 py-3 grid grid-cols-12 gap-3 items-start">
                    <div className="col-span-4 font-semibold text-[#0B1F3A]">{row.group}</div>
                    <div className="col-span-2 font-mono tabular-nums text-[#0D7A7A]">
                      {row.count} links
                    </div>
                    <div className="col-span-6 text-[#475569] leading-relaxed">{row.notes}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Profile & Strengths */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 bg-white border border-[#E5DFD3] rounded-md space-y-3 print-avoid-break">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0D7A7A]">
                  Verified Institutional Strengths
                </div>
                <ul className="space-y-2 text-xs text-[#334155] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>
                      Strong legal credentials: Section 8, 80G &amp; 12A, CSR-1, NITI Aayog, and ISO
                      9001:2015 certification.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>
                      Dedicated <span className="font-mono">/privacy</span> disclosure transparently
                      documenting Vercel hosting, Supabase storage, and AI-assisted document review.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>
                      Built-in <span className="font-mono">&ldquo;Skip to content&rdquo;</span> anchor
                      link and semantic ARIA labels on impact counter elements.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-5 bg-[#0B1F3A] text-white rounded-md space-y-2 print-avoid-break">
                <div className="text-xs uppercase tracking-wider text-[#5EEAD4]">
                  Six Verified Core Programmes
                </div>
                <div className="space-y-1.5 text-xs">
                  {SITE_INVENTORY.verifiedCauses.map((c) => (
                    <div key={c.code} className="flex items-baseline gap-2">
                      <span className="font-mono text-[#5EEAD4]">{c.code}</span>
                      <span className="font-semibold">{c.name}</span>
                      <span className="text-slate-300 truncate">— {c.focus}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 05: WEBSITE SCREENSHOTS AND ANNOTATIONS
           ================================================================ */}
        <section id="annotated-screenshots" className="report-section print-break-before">
          <SectionHeading
            number="05"
            kicker="Website Screenshots & Annotations"
            title="Visual audit across six core views"
            subtitle="Reconstructed wireframes of the live website annotated with numbered callouts. Select any marker or color category below to inspect individual findings; all six figures render automatically for A4 export."
          />
          <AnnotatedWireframes />
        </section>

        {/* ================================================================
            SECTION 06: DETAILED UX AUDIT FINDINGS
           ================================================================ */}
        <section id="ux-audit" className="report-section print-break-before">
          <SectionHeading
            number="06"
            kicker="Detailed UX Audit Findings"
            title="Ten-area diagnostic breakdown"
            subtitle="Each audited section documents the exact issue observed, category, visitor impact, priority, practical recommendation, and verification status."
          />

          {/* Interactive Filters (Screen Only) */}
          <div className="no-print mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#F3EFE7] border border-[#E5DFD3] rounded-md">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#0B1F3A] mr-1">Category:</span>
              {(['All', 'UX', 'UI', 'Content', 'Navigation', 'Performance', 'Accessibility'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer whitespace-nowrap ${
                      categoryFilter === cat
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-white text-[#475569] border border-[#E5DFD3]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#0B1F3A] mr-1">Priority:</span>
              {(['All', 'Critical', 'High', 'Medium', 'Low'] as const).map((pri) => (
                <button
                  key={pri}
                  type="button"
                  onClick={() => setPriorityFilter(pri)}
                  className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer whitespace-nowrap ${
                    priorityFilter === pri
                      ? 'bg-[#0D7A7A] text-white'
                      : 'bg-white text-[#475569] border border-[#E5DFD3]'
                  }`}
                >
                  {pri}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredFindings.map((f) => {
              const pStyle = PRIORITY_STYLES[f.priority];
              return (
                <article
                  key={f.id}
                  className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break"
                >
                  <div className="px-5 py-3.5 bg-[#F3EFE7]/70 border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-xs font-semibold text-[#0D7A7A]">
                        {f.areaNumber}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-[#0B1F3A]">
                        {f.areaName}
                      </h3>
                      <span className="text-xs text-[#64748B]">
                        Ref: {f.screenshotRef} · {f.category} · <span className="font-mono">{f.route}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-[#475569] font-medium">{f.verification}</span>
                      <span
                        style={{
                          color: pStyle.text,
                          backgroundColor: pStyle.bg,
                          borderColor: pStyle.border,
                        }}
                        className="px-2.5 py-0.5 border font-semibold rounded text-[11px]"
                      >
                        {f.priority} Priority
                      </span>
                    </div>
                  </div>

                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-[13px] leading-relaxed">
                    <div className="space-y-2.5">
                      <div>
                        <span className="font-semibold uppercase tracking-wider text-[#0B1F3A] text-[11px] block mb-0.5">
                          Specific Issue Observed
                        </span>
                        <p className="text-[#334155]">{f.issueObserved}</p>
                      </div>
                      <div>
                        <span className="font-semibold uppercase tracking-wider text-[#0B1F3A] text-[11px] block mb-0.5">
                          Why It Matters to Visitors
                        </span>
                        <p className="text-[#475569]">{f.whyItMatters}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div>
                        <span className="font-semibold uppercase tracking-wider text-[#0D7A7A] text-[11px] block mb-0.5">
                          Suggested Improvement
                        </span>
                        <p className="text-[#0B1F3A]">{f.suggestedImprovement}</p>
                      </div>
                      <div>
                        <span className="font-semibold uppercase tracking-wider text-[#0D7A7A] text-[11px] block mb-0.5">
                          Visual Redesign Recommendation
                        </span>
                        <p className="text-[#475569]">{f.visualRedesignRec}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            SECTION 07: PRIORITY-BASED IMPROVEMENT MATRIX
           ================================================================ */}
        <section id="priority-matrix" className="report-section print-break-before">
          <SectionHeading
            number="07"
            kicker="Priority-Based Improvement Matrix"
            title="Sequencing fixes by user impact and implementation effort"
            subtitle="High-impact, low-effort defects (such as removing /causes/new and unifying emails) should ship immediately before larger visual overhauls."
          />

          {/* 2x2 Visual Matrix Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 print-avoid-break">
            <div className="p-5 bg-[#F0FDF4] border border-[#86EFAC] rounded-md space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                High Impact · Low Effort (Immediate Quick Wins)
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                Unpublish <span className="font-mono">/causes/new</span>, render SSR impact numbers
                immediately, replace footer Gmail with <span className="font-mono">@inamigosfoundation.org.in</span>,
                and upload existing 80G/12A/CSR-1 PDFs.
              </p>
            </div>
            <div className="p-5 bg-[#EFF6FF] border border-[#93C5FD] rounded-md space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                High Impact · Medium/High Effort (Core Redesign)
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                Restructure 30+ link dropdowns into 5 flat groups, build dual-CTA Hero, launch 2-step
                Volunteer intake, upgrade /donate with rupee impact tiers, and run live WCAG/Lighthouse QA.
              </p>
            </div>
          </div>

          {/* Full Structured Table */}
          <div className="border border-[#E5DFD3] bg-white rounded-md overflow-x-auto print-avoid-break">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F3EFE7] border-b border-[#E5DFD3] text-[#0B1F3A] uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4 font-mono">ID</th>
                  <th className="py-3 px-4">Recommended Action</th>
                  <th className="py-3 px-4">Section</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Impact / Effort</th>
                  <th className="py-3 px-4">Phase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD3]">
                {PRIORITY_MATRIX.map((row) => {
                  const pStyle = PRIORITY_STYLES[row.priority];
                  return (
                    <tr key={row.id} className="hover:bg-[#FBF9F5]">
                      <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[#0D7A7A]">
                        {row.id}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#0B1F3A]">{row.initiative}</td>
                      <td className="py-3 px-4 text-[#475569] whitespace-nowrap">{row.area}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          style={{ color: pStyle.text }}
                          className="font-semibold"
                        >
                          {row.priority}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#475569] whitespace-nowrap font-mono">
                        {row.impact} / {row.effort}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#0B1F3A] whitespace-nowrap">
                        {row.phase}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================================================================
            SECTION 08: PROPOSED REDESIGNED UI CONCEPTS
           ================================================================ */}
        <section id="redesign-concepts" className="report-section print-break-before">
          <SectionHeading
            number="08"
            kicker="Proposed Redesigned UI Concepts"
            title="Original interface concepts tailored to InAmigos Foundation"
            subtitle="Interactive prototypes preserving InAmigos Foundation’s mission, Bilaspur roots, and six verified programmes within a deep navy, warm off-white, and teal consultancy system."
          />
          <RedesignShowcase />
        </section>

        {/* ================================================================
            SECTION 09: BEFORE-AND-AFTER COMPARISONS
           ================================================================ */}
        <section id="before-after" className="report-section print-break-before">
          <SectionHeading
            number="09"
            kicker="Before-and-After Comparisons"
            title="How targeted design changes resolve visitor friction"
          />
          <BeforeAfterSection />
        </section>

        {/* ================================================================
            SECTION 10: MOBILE EXPERIENCE RECOMMENDATIONS
           ================================================================ */}
        <section id="mobile-ux" className="report-section">
          <SectionHeading
            number="10"
            kicker="Mobile Experience Recommendations"
            title="Designing for students, field volunteers, and mobile donors across India"
            subtitle="A substantial share of youth interns and community supporters access NGO websites on budget Android devices and 4G mobile networks."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Flatten Nested Mobile Accordion Menus',
                detail:
                  'Replace the current 30+ link drawer (which nests "Intern With Us" inside "Get Involved") with a single-level accordion capped at 5 clear sections and minimum 44px row tap targets.',
              },
              {
                title: 'Mobile-Native Form Inputs & Keyboards',
                detail:
                  'On /volunteer and /donate, enforce type="tel" for phone numbers, inputMode="numeric" for custom rupee amounts, and explicit autocomplete attributes to cut typing friction.',
              },
              {
                title: 'Keep Sticky Header & Bottom CTAs Under 15% Viewport',
                detail:
                  'Avoid stacking sticky donation banners above navigation on 360px–390px screens; preserve generous vertical breathing room for content reading.',
              },
              {
                title: 'Convert Horizontal Gallery Scrollers into Responsive Grids',
                detail:
                  'Homepage gallery currently asks users to "Swipe or scroll right to view more". Provide clear 2-column mobile cards with explicit tap affordances and sized 640px WebP imagery instead of 3840px assets.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 bg-white border border-[#E5DFD3] rounded-md space-y-2 print-avoid-break"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7A7A]">
                  <Smartphone className="w-4 h-4" />
                  <span>Mobile UX Guideline</span>
                </div>
                <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 11: ACCESSIBILITY RECOMMENDATIONS
           ================================================================ */}
        <section id="accessibility" className="report-section">
          <SectionHeading
            number="11"
            kicker="Accessibility Recommendations (WCAG 2.1 AA)"
            title="Verified DOM observations vs items requiring live testing"
            subtitle="In keeping with strict evidence standards, this section separates defects confirmed in the HTML source from accessibility checks that require live browser auditing."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-[#E5DFD3] bg-white rounded-md p-5 space-y-3 print-avoid-break">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
                Verified in Live Site DOM
              </div>
              <ul className="space-y-3 text-xs text-[#334155] leading-relaxed">
                <li>
                  <strong className="text-[#0B1F3A]">Positive — Skip Navigation Link:</strong>{' '}
                  A working <span className="font-mono">&lt;a href=&quot;#main&quot;&gt;Skip to content&lt;/a&gt;</span>{' '}
                  is present at the top of the document.
                </li>
                <li>
                  <strong className="text-[#B91C1C]">Issue — Hidden Scroll-Reveal Content:</strong>{' '}
                  Impact counters and event cards initialize with <span className="font-mono">opacity:0</span>{' '}
                  and <span className="font-mono">0</span> values until JS scroll listeners fire. Add{' '}
                  <span className="font-mono">prefers-reduced-motion</span> overrides and render real figures initially.
                </li>
                <li>
                  <strong className="text-[#B91C1C]">Issue — Generic Volunteer Page Title:</strong>{' '}
                  <span className="font-mono">/volunteer</span> falls back to the homepage{' '}
                  <span className="font-mono">&lt;title&gt;</span>, reducing screen-reader context when switching tabs.
                </li>
                <li>
                  <strong className="text-[#B91C1C]">Issue — Missing Semantic Input Types:</strong>{' '}
                  Volunteer name, phone, and city fields omit explicit <span className="font-mono">type</span>{' '}
                  and <span className="font-mono">autocomplete</span> attributes.
                </li>
              </ul>
            </div>

            <div className="border border-[#E5DFD3] bg-[#F3EFE7] rounded-md p-5 space-y-3 print-avoid-break">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D7A7A]">
                Requires Live Browser Testing (Unverified Yet)
              </div>
              <ul className="space-y-3 text-xs text-[#334155] leading-relaxed">
                <li>
                  <strong className="text-[#0B1F3A]">Computed Color Contrast (WCAG 1.4.3):</strong>{' '}
                  Exact contrast ratios of muted eyebrow labels, hero gradient overlays, and footer links
                  must be measured via axe-core or Chrome DevTools in rendered viewports.
                </li>
                <li>
                  <strong className="text-[#0B1F3A]">Keyboard Traversal of Nested Dropdowns:</strong>{' '}
                  Focus order, Escape-key closing, and arrow-key navigation on{' '}
                  <span className="font-mono">desktop-nested-trigger-intern-with-us</span> require manual keyboard testing.
                </li>
                <li>
                  <strong className="text-[#0B1F3A]">Hero Carousel Controls &amp; Focus Rings:</strong>{' '}
                  Screen-reader announcement of the <span className="font-mono">1 / 5</span> slide transitions
                  and visible <span className="font-mono">:focus-visible</span> indicators require manual NVDA/VoiceOver verification.
                </li>
                <li>
                  <strong className="text-[#0B1F3A]">Core Web Vitals (LCP / CLS / INP):</strong>{' '}
                  Actual payload timing of <span className="font-mono">w=3840</span> images requires live Lighthouse 4G throttling runs.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 12: IMPLEMENTATION ROADMAP
           ================================================================ */}
        <section id="roadmap" className="report-section print-break-before">
          <SectionHeading
            number="12"
            kicker="Implementation Roadmap"
            title="Three-phase rollout from immediate hygiene to full transformation"
            subtitle="Every recommendation includes its concrete action and the direct benefit delivered to visitors, volunteers, and donors."
          />

          <div className="space-y-6">
            {ROADMAP_PHASES.map((group) => (
              <div
                key={group.phase}
                className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break"
              >
                <div className="px-5 py-3.5 bg-[#0B1F3A] text-white flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold">{group.phase}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">{group.theme}</p>
                  </div>
                  <span className="font-mono text-xs text-[#5EEAD4] font-semibold">
                    {group.timeline}
                  </span>
                </div>

                <div className="divide-y divide-[#E5DFD3]">
                  {group.items.map((item) => (
                    <div
                      key={item.title}
                      className="p-4 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs leading-relaxed"
                    >
                      <div className="lg:col-span-3">
                        <div className="font-semibold text-[#0B1F3A]">{item.title}</div>
                        <div className="text-[#0D7A7A] font-medium mt-0.5">{item.area}</div>
                      </div>
                      <div className="lg:col-span-5 text-[#334155]">
                        <span className="font-semibold text-[#0B1F3A]">Action: </span>
                        {item.action}
                      </div>
                      <div className="lg:col-span-4 text-[#15803D] bg-[#F0FDF4] border border-[#DCFCE7] p-2.5 rounded">
                        <span className="font-semibold">Expected User Benefit: </span>
                        {item.expectedBenefit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 13: EXPECTED BENEFITS
           ================================================================ */}
        <section id="expected-benefits" className="report-section">
          <SectionHeading
            number="13"
            kicker="Expected Benefits"
            title="Projected impact once recommendations are implemented and tested"
            subtitle="These projections define measurable post-launch evaluation criteria rather than pre-implementation guarantees."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPECTED_BENEFITS.map((b) => (
              <div
                key={b.pillar}
                className="p-5 bg-white border border-[#E5DFD3] rounded-md space-y-2.5 print-avoid-break"
              >
                <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">{b.pillar}</h3>
                <div className="text-xs text-[#64748B]">
                  <strong className="text-[#0B1F3A]">Current Baseline:</strong> {b.baseline}
                </div>
                <div className="text-xs text-[#334155] leading-relaxed pt-2 border-t border-[#F3EFE7]">
                  <strong className="text-[#0D7A7A]">Projected Benefit:</strong> {b.projectedOutcome}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 14: CONCLUSION
           ================================================================ */}
        <section id="conclusion" className="report-section print-avoid-break">
          <div className="bg-[#0B1F3A] text-white rounded-md p-8 sm:p-10 space-y-6">
            <div className="text-xs uppercase tracking-widest text-[#5EEAD4]">
              14 · Conclusion &amp; Next Steps
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug max-w-2xl">
              Aligning digital experience with InAmigos Foundation’s real-world service
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              Since 2020, InAmigos Foundation has built a meaningful multi-state footprint across
              child education, food relief, animal care, women’s empowerment, environmental action,
              and youth employability. By resolving immediate content defects in Phase 1, clarifying
              volunteer and donation paths in Phase 2, and validating accessibility and analytics in
              Phase 3, the foundation’s website can serve as an authoritative, high-trust digital home
              for every citizen and CSR partner.
            </p>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="font-semibold text-white">
                  Prepared by Likhith R · InAmigos Foundation Internship Assignment (2026)
                </div>
                <div className="text-slate-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  <span>IAF Digital Experience Lab · Constructive UX Audit &amp; Redesign Case Study</span>
                </div>
              </div>

              <a
                href={WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0D7A7A] text-white font-semibold rounded hover:bg-[#0B6B6B] transition-colors"
              >
                Visit Live Website: inamigosfoundation.org.in
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
