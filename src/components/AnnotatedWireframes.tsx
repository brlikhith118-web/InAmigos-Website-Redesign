import React, { useState } from 'react';
import {
  ANNOTATED_FIGURES,
  ANNOTATION_LEGEND,
  type AnnotatedFigure,
  type AnnotationColor,
} from '../data/auditData';

const CATEGORY_TEXT: Record<AnnotationColor, string> = {
  red: 'Usability Problem',
  orange: 'Content & Clarity',
  blue: 'Navigation Improvement',
  green: 'Recommended Solution',
};

function WireframeCanvas({ figure }: { figure: AnnotatedFigure }) {
  switch (figure.wireframeType) {
    case 'hero':
      return (
        <div className="w-full h-full bg-[#FAF9F6] text-[#111827] flex flex-col text-[10px] leading-tight select-none overflow-hidden">
          {/* Existing Header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-stone-200 bg-white">
            <div className="font-bold tracking-tight text-[11px] text-[#0B1F3A]">
              InAmigos<sup className="text-[7px]">®</sup> FOUNDATION
            </div>
            <div className="hidden sm:flex items-center gap-2.5 text-[8.5px] text-stone-600">
              <span>Home</span>
              <span>About Us ▾</span>
              <span>Our Work ▾</span>
              <span>Get Involved ▾</span>
              <span>Resource Centre ▾</span>
              <span>Contact Us ▾</span>
            </div>
            <div className="px-2 py-1 bg-[#0B1F3A] text-white text-[8px] rounded">
              Support a cause
            </div>
          </div>

          {/* Existing Hero Slide 1/5 */}
          <div className="relative flex-1 bg-gradient-to-br from-[#1C2A3A] via-[#283B4E] to-[#111C28] text-white p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px] text-stone-300">
              <span>HERO SLIDE · SINGLE PROJECT FOCUS</span>
              <span className="font-mono">1 / 5</span>
            </div>
            <div className="max-w-[62%] my-auto space-y-1.5">
              <div className="text-[8px] tracking-widest uppercase text-teal-300">
                Project Bachpanshala
              </div>
              <div className="font-serif text-[15px] sm:text-[17px] font-semibold leading-snug">
                Nurturing young minds. Building bright futures.
              </div>
              <p className="text-[8.5px] text-stone-300 leading-relaxed">
                Learning sessions, mentorship and school supplies help children access the opportunities they deserve.
              </p>
              <div className="pt-1 flex items-center gap-3">
                <span className="inline-block px-2.5 py-1 bg-white text-[#0B1F3A] font-semibold text-[8.5px] rounded-sm">
                  Explore Bachpanshala →
                </span>
              </div>
            </div>
            {/* Bottom bar */}
            <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[8px] text-stone-300">
              <span>2020 · Our journey began</span>
              <span>7 programmes, one purpose</span>
              <span>Section 8 Registered</span>
            </div>
          </div>
        </div>
      );

    case 'causes':
      return (
        <div className="w-full h-full bg-[#FAF9F6] text-[#111827] flex flex-col p-3 gap-2 text-[9px] select-none overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-200 pb-1.5">
            <div>
              <div className="text-[7.5px] uppercase tracking-wider text-stone-500">Homepage Intro vs /causes</div>
              <div className="font-serif text-[12px] font-semibold text-[#0B1F3A]">
                &ldquo;7 programmes, one purpose&rdquo; — Live Grid: 01–06 + /causes/new
              </div>
            </div>
            <span className="font-mono text-[8px] text-stone-500">/causes/new [HTTP 200]</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 flex-1">
            {/* Left: 01-06 Grid */}
            <div className="border border-stone-200 bg-white p-2 flex flex-col justify-between rounded-sm">
              <div className="text-[8px] font-semibold text-stone-700 mb-1">
                OUR WORK (Homepage shows 01–06)
              </div>
              <div className="grid grid-cols-2 gap-1.5 flex-1">
                {['01 Sewa (Unsplash)', '02 BachpanShala', '03 Jeev (Unsplash)', '04 Udaan (Unsplash)'].map(
                  (item) => (
                    <div
                      key={item}
                      className="border border-stone-200 bg-stone-50 p-1.5 flex flex-col justify-end rounded-sm"
                    >
                      <div className="h-4 bg-stone-200/80 mb-1 rounded-[1px]" />
                      <div className="text-[7.5px] font-medium text-stone-700 truncate">{item}</div>
                    </div>
                  )
                )}
              </div>
              <div className="mt-1.5 text-[7.5px] text-stone-500">
                + 05 Prakriti, 06 Vikas (Missing #7 in homepage grid)
              </div>
            </div>

            {/* Right: Live /causes/new defect */}
            <div className="border border-red-300 bg-[#FFFDFD] p-2.5 flex flex-col justify-between rounded-sm">
              <div>
                <div className="text-[7.5px] font-mono text-red-700 mb-1">
                  LIVE ROUTE: /causes/new (Exposed in Nav & Donate)
                </div>
                <div className="font-serif text-[12px] font-bold text-stone-900">New</div>
                <div className="text-[8px] text-stone-600 mb-2">Serving Humanity</div>
                <div className="bg-red-50 border border-red-200 p-1.5 rounded-sm space-y-1">
                  <div className="text-[7.5px] uppercase tracking-wider text-red-800 font-semibold">
                    Overview
                  </div>
                  <div className="font-mono text-[9.5px] font-bold text-red-900">Testintggg</div>
                </div>
              </div>
              <div className="text-[8px] text-stone-600 border-t border-stone-200 pt-1.5">
                So far: <strong>20,000+</strong> Meal and Shelter Support New
              </div>
            </div>
          </div>
        </div>
      );

    case 'impact-events':
      return (
        <div className="w-full h-full bg-[#FAF9F6] text-[#111827] flex flex-col p-3 gap-2.5 text-[9px] select-none overflow-hidden">
          {/* Impact SSR strip */}
          <div className="border border-stone-200 bg-white p-2.5 rounded-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[8px] uppercase tracking-wider text-stone-500">
                OUR COLLECTIVE REACH (SSR Initial DOM · opacity:0)
              </span>
              <span className="font-mono text-[7.5px] text-stone-500">
                vs Vikas Blog: &ldquo;30,000+ onboarded&rdquo;
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { ssr: '0', aria: '200', label: 'Active Volunteers' },
                { ssr: '0', aria: '28', label: 'States Across India' },
                { ssr: '0', aria: '7', label: 'Core Causes' },
                { ssr: '0+', aria: '50,000+', label: 'Lives Impacted' },
              ].map((m) => (
                <div key={m.label} className="bg-stone-100/80 border border-stone-200 py-1.5 px-1 rounded-sm">
                  <div className="font-mono text-[11px] font-bold text-stone-400">
                    {m.ssr} <span className="text-[7px] font-normal">(aria: {m.aria})</span>
                  </div>
                  <div className="text-[7.5px] text-stone-600 truncate">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-serif text-[11px] font-semibold text-[#0B1F3A]">
                OUR EVENTS — Coming together. Taking action.
              </span>
              <span className="text-[8px] text-stone-500">Explore events →</span>
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {[
                { date: '22 March 2025', title: 'World Water Day 2025', loc: 'Online' },
                { date: '20 March 2025', title: 'Int’l Day of Happiness 2025', loc: 'Online' },
                { date: '11 February 2025', title: 'Women & Girls in Science', loc: 'Rohtak, HR' },
              ].map((ev) => (
                <div
                  key={ev.title}
                  className="border border-stone-200 bg-white p-2 flex flex-col justify-between rounded-sm"
                >
                  <div>
                    <div className="text-[7px] font-semibold text-amber-800 uppercase">
                      PAST EVENT · {ev.date}
                    </div>
                    <div className="font-semibold text-[8.5px] text-stone-900 mt-0.5 leading-snug">
                      {ev.title}
                    </div>
                    <div className="text-[7.5px] text-stone-500 mt-0.5">{ev.loc}</div>
                  </div>
                  <div className="text-[7.5px] text-blue-700 underline pt-1">
                    View event information → (/events)
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'volunteer':
      return (
        <div className="w-full h-full bg-[#FAF9F6] text-[#111827] flex flex-col p-3 gap-2 text-[9px] select-none overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-200 pb-1">
            <span className="font-mono text-[8px] text-stone-500">
              &lt;title&gt;: InAmigos Foundation — Uniting Minds for Change (Generic Fallback)
            </span>
            <span className="text-[8px] text-blue-700">Get Involved ▾ Intern With Us (Nested)</span>
          </div>

          <div className="grid grid-cols-12 gap-2.5 flex-1">
            {/* Left form */}
            <div className="col-span-7 border border-stone-200 bg-white p-2.5 rounded-sm flex flex-col justify-between">
              <div>
                <div className="font-serif text-[11px] font-semibold text-[#0B1F3A]">
                  Become a Volunteer
                </div>
                <div className="text-[7.5px] text-stone-500 mb-2">
                  Our HR team reaches out to every applicant personally.
                </div>
                <div className="space-y-1.5 text-[8px]">
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="border border-stone-300 px-1.5 py-1 text-stone-400">Full name</div>
                    <div className="border border-stone-300 px-1.5 py-1 text-stone-400">Phone (no type=tel)</div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="border border-stone-300 px-1.5 py-1 text-stone-400">Email</div>
                    <div className="border border-stone-300 px-1.5 py-1 text-stone-400">City</div>
                  </div>
                  <div className="border border-stone-300 px-1.5 py-1 text-stone-600 flex justify-between">
                    <span>Area of interest: On-ground / Virtual / Fundraising / Social...</span>
                    <span>▾</span>
                  </div>
                  <div className="border border-stone-300 px-1.5 py-1.5 text-stone-400 h-8">
                    Message (optional)
                  </div>
                </div>
              </div>
              <div className="mt-1.5 px-2.5 py-1 bg-[#0B1F3A] text-white text-center text-[8px] rounded-sm">
                Submit Application
              </div>
            </div>

            {/* Right team directory */}
            <div className="col-span-5 border border-stone-200 bg-white p-2.5 rounded-sm flex flex-col justify-between">
              <div>
                <div className="text-[8px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Our Team (Plain-Text Roster Below Form)
                </div>
                <div className="text-[7.5px] text-stone-700 space-y-0.5 leading-tight">
                  <div>Leadership: Govind Shukla, Sagarika J., Khush G., Iniya R.</div>
                  <div>Core Team: 7 named members</div>
                  <div className="text-stone-500">HR Team: 11+ HR Executives listed sequentially</div>
                </div>
              </div>
              <div className="border border-dashed border-emerald-400 bg-emerald-50/60 p-1.5 text-[7.5px] text-emerald-900 rounded-sm">
                Target Redesign: Track selector (Field vs Internship) + 48h onboarding SLA.
              </div>
            </div>
          </div>
        </div>
      );

    case 'donate-resources':
      return (
        <div className="w-full h-full bg-[#FAF9F6] text-[#111827] flex flex-col p-3 gap-2 text-[9px] select-none overflow-hidden">
          <div className="grid grid-cols-2 gap-2.5 flex-1">
            {/* Donate */}
            <div className="border border-stone-200 bg-white p-2.5 rounded-sm flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="font-serif text-[11px] font-semibold text-[#0B1F3A]">
                  /donate — Make a Donation
                </div>
                <div className="border border-red-300 bg-red-50/70 px-2 py-1 text-[8px] text-red-900 flex justify-between">
                  <span>Designate to: Vikas · ... · New — Serving Humanity</span>
                  <span>▾</span>
                </div>
                <div className="flex gap-1.5 text-[8px]">
                  <span className="px-2 py-0.5 bg-[#0B1F3A] text-white rounded-sm">One-time</span>
                  <span className="px-2 py-0.5 bg-stone-100 text-stone-400 border border-stone-200 rounded-sm">
                    Monthly (available soon)
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1 text-[7.5px] text-center font-mono">
                  {['₹500', '₹1,000', '₹2,500', '₹5,000', '₹10,000'].map((amt, idx) => (
                    <div
                      key={amt}
                      className={`py-1 border rounded-sm ${
                        idx === 1 ? 'border-[#0B1F3A] bg-stone-100 font-bold' : 'border-stone-200'
                      }`}
                    >
                      {amt}
                    </div>
                  ))}
                </div>
                <div className="text-[7.5px] text-stone-500">
                  No 80G tax deduction note or rupee impact equivalent shown near button.
                </div>
              </div>
              <div className="px-2 py-1 bg-[#0B1F3A] text-white text-center text-[8px] rounded-sm">
                Donate ₹1,000
              </div>
            </div>

            {/* Resources */}
            <div className="border border-stone-200 bg-white p-2.5 rounded-sm flex flex-col justify-between">
              <div>
                <div className="font-serif text-[11px] font-semibold text-[#0B1F3A]">
                  /resources/certificates &amp; Reports
                </div>
                <div className="mt-2 border border-red-200 bg-red-50 p-2 rounded-sm text-[8px] text-red-900">
                  &ldquo;No certificates are currently available. Please check back later or request registration documents...&rdquo;
                </div>
                <div className="mt-2 border border-stone-200 bg-stone-50 p-2 rounded-sm text-[8px] text-stone-700">
                  Annual Report 2025–2026 &amp; Financial Report → <strong>[Request a report]</strong> (gated form)
                </div>
              </div>
              <div className="text-[7.5px] text-emerald-800 bg-emerald-50 border border-emerald-200 p-1.5 rounded-sm">
                Opportunity: Open PDF previews for 80G, 12A, CSR-1 &amp; Section 8.
              </div>
            </div>
          </div>
        </div>
      );

    case 'contact-footer':
      return (
        <div className="w-full h-full bg-[#FAF9F6] text-[#111827] flex flex-col p-3 gap-2 text-[9px] select-none overflow-hidden">
          {/* Contact Top */}
          <div className="grid grid-cols-2 gap-2.5 border border-stone-200 bg-white p-2.5 rounded-sm">
            <div className="space-y-1">
              <div className="font-serif text-[10.5px] font-semibold text-[#0B1F3A]">
                /contact — Send Us a Message
              </div>
              <div className="grid grid-cols-2 gap-1 text-[7.5px] text-stone-400">
                <span className="border border-stone-200 px-1.5 py-0.5">Full Name</span>
                <span className="border border-stone-200 px-1.5 py-0.5">Email</span>
              </div>
              <div className="border border-stone-200 px-1.5 py-0.5 text-[7.5px] text-stone-400">
                Subject (optional) — No CSR/Volunteer routing
              </div>
            </div>
            <div className="space-y-1 text-[8px]">
              <div className="font-semibold text-stone-700">Official Contact Details</div>
              <div className="font-mono text-[8px] text-[#0D7A7A]">support@inamigosfoundation.org.in</div>
              <div className="text-stone-600">+91 626 730 9902 · Bilaspur, CG 495555</div>
              <div className="text-[7.5px] text-stone-500">(/events page lists Hr@inamigosfoundation.org.in)</div>
            </div>
          </div>

          {/* Global Footer */}
          <div className="flex-1 bg-[#14181F] text-stone-200 p-2.5 rounded-sm grid grid-cols-4 gap-2 text-[7.5px]">
            <div className="col-span-1 space-y-1">
              <div className="font-semibold text-white text-[8.5px]">InAmigos Foundation</div>
              <div className="text-stone-400">Sipat Ujwal Nagar, Bilaspur</div>
              <div className="font-mono text-red-300 bg-red-950/60 px-1 py-0.5 rounded-[2px]">
                inamigosfoundation@gmail.com
              </div>
            </div>
            <div>
              <div className="font-semibold text-white mb-0.5">Useful Links</div>
              <div className="text-stone-400 space-y-0.5">
                <div>Internships · Events</div>
                <div>Volunteers · Gallery · Blog</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-white mb-0.5">Pages</div>
              <div className="text-stone-400 space-y-0.5">
                <div>About us · Milestones · Causes</div>
                <div className="text-amber-300">Missing: Privacy / Governance / FAQ</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-white mb-0.5">Credentials</div>
              <div className="text-stone-400">Section 8 · 80G &amp; 12A · CSR-1 · NITI Aayog · ISO 9001</div>
            </div>
          </div>
        </div>
      );
  }
}

export const AnnotatedWireframes: React.FC = () => {
  const [activeFigIndex, setActiveFigIndex] = useState(0);
  const [selectedCalloutId, setSelectedCalloutId] = useState<number | null>(null);
  const [colorFilter, setColorFilter] = useState<AnnotationColor | 'all'>('all');

  const renderFigureCard = (fig: AnnotatedFigure, isInteractiveHighlight: boolean) => {
    const visibleCallouts =
      colorFilter === 'all' ? fig.callouts : fig.callouts.filter((c) => c.color === colorFilter);

    return (
      <article
        key={fig.figNumber}
        className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break"
      >
        {/* Figure Header Strip */}
        <div className="px-5 py-3.5 bg-[#F3EFE7] border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#0B1F3A] bg-white border border-[#D8D0C0] px-2.5 py-1 rounded">
              {fig.figNumber}
            </span>
            <div>
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#0B1F3A]">
                {fig.sectionName}
              </h3>
              <p className="font-mono text-[11px] text-[#52627A]">{fig.route}</p>
            </div>
          </div>
          <span className="text-xs text-[#475569] font-medium">
            {fig.callouts.length} Annotated Observations
          </span>
        </div>

        {/* Visual Frame + Overlay SVG */}
        <div className="p-4 sm:p-5 bg-[#FBF9F5] border-b border-[#E5DFD3]">
          <div className="relative w-full aspect-[16/9] min-h-[260px] border border-[#CBD5E1] rounded shadow-xs overflow-hidden bg-white">
            <WireframeCanvas figure={fig} />

            {/* SVG Annotations Layer */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                {(['red', 'orange', 'blue', 'green'] as AnnotationColor[]).map((c) => (
                  <marker
                    key={c}
                    id={`arrow-${fig.figNumber}-${c}`}
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L6,3 L0,6 Z" fill={ANNOTATION_LEGEND[c].hex} />
                  </marker>
                ))}
              </defs>

              {visibleCallouts.map((c) => {
                const stroke = ANNOTATION_LEGEND[c.color].hex;
                const isSelected = isInteractiveHighlight && selectedCalloutId === c.id;
                const boxX = c.targetX - (c.boxW || 24) / 2;
                const boxY = c.targetY - (c.boxH || 10) / 2;
                return (
                  <g key={c.id} opacity={isInteractiveHighlight && selectedCalloutId && !isSelected ? 0.45 : 1}>
                    <rect
                      x={Math.max(1, boxX)}
                      y={Math.max(1, boxY)}
                      width={c.boxW || 24}
                      height={c.boxH || 10}
                      rx="1"
                      fill="none"
                      stroke={stroke}
                      strokeWidth={isSelected ? '0.9' : '0.55'}
                      strokeDasharray="1.8 1.2"
                    />
                    <line
                      x1={c.x}
                      y1={c.y}
                      x2={c.targetX}
                      y2={c.targetY}
                      stroke={stroke}
                      strokeWidth={isSelected ? '0.8' : '0.5'}
                      markerEnd={`url(#arrow-${fig.figNumber}-${c.color})`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Numbered Interactive Pins */}
            {visibleCallouts.map((c) => {
              const meta = ANNOTATION_LEGEND[c.color];
              const isSelected = isInteractiveHighlight && selectedCalloutId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCalloutId(isSelected ? null : c.id)}
                  style={{
                    left: `${c.x}%`,
                    top: `${c.y}%`,
                    backgroundColor: meta.hex,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-md border-2 border-white transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] ${
                    isSelected ? 'scale-125 ring-2 ring-[#0B1F3A]' : 'hover:scale-110'
                  }`}
                  title={`${c.id}. ${c.label} (${CATEGORY_TEXT[c.color]})`}
                  aria-label={`Callout ${c.id}: ${c.label}`}
                >
                  {c.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Callout Details Grid */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleCallouts.map((c) => {
              const meta = ANNOTATION_LEGEND[c.color];
              const isSelected = isInteractiveHighlight && selectedCalloutId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCalloutId(isSelected ? null : c.id)}
                  style={{
                    backgroundColor: isSelected ? meta.bgHex : '#FFFFFF',
                    borderColor: isSelected ? meta.hex : '#E5DFD3',
                  }}
                  className="text-left p-3.5 border rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B1F3A]"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      style={{ backgroundColor: meta.hex }}
                      className="shrink-0 w-5 h-5 rounded-full text-white font-mono text-[11px] font-bold flex items-center justify-center mt-0.5"
                    >
                      {c.id}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold uppercase tracking-wider mb-1">
                        <span style={{ color: meta.hex }}>{CATEGORY_TEXT[c.color]}</span>
                      </div>
                      <div className="text-sm font-semibold text-[#0B1F3A] leading-snug">
                        {c.label}
                      </div>
                      <p className="text-xs text-[#475569] mt-1 leading-relaxed">{c.comment}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mandatory Structured Caption */}
          <div className="pt-3 border-t border-[#E5DFD3] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-semibold uppercase tracking-wider text-[#B91C1C] block mb-1">
                Identified Issue ({fig.figNumber})
              </span>
              <p className="text-[#334155] leading-relaxed">{fig.identifiedIssue}</p>
            </div>
            <div>
              <span className="font-semibold uppercase tracking-wider text-[#15803D] block mb-1">
                Proposed Solution
              </span>
              <p className="text-[#334155] leading-relaxed">{fig.proposedSolution}</p>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-6">
      {/* Legend & Color Filter Bar */}
      <div className="border border-[#E5DFD3] bg-[#F3EFE7] p-4 rounded-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A] mb-2">
            Standardized Annotation Key
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#334155]">
            {(['red', 'orange', 'blue', 'green'] as AnnotationColor[]).map((key) => (
              <div key={key} className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: ANNOTATION_LEGEND[key].hex }}
                  className="w-3.5 h-3.5 rounded-full inline-block shrink-0"
                />
                <span className="font-semibold text-[#0B1F3A]">{ANNOTATION_LEGEND[key].name}:</span>
                <span>{ANNOTATION_LEGEND[key].meaning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive filter (hidden when printing so full report prints) */}
        <div className="no-print flex flex-wrap items-center gap-1.5 bg-white p-1 border border-[#E5DFD3] rounded-md shrink-0">
          {(
            [
              { id: 'all', label: 'All Markers' },
              { id: 'red', label: 'Red' },
              { id: 'orange', label: 'Orange' },
              { id: 'blue', label: 'Blue' },
              { id: 'green', label: 'Green' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setColorFilter(btn.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                colorFilter === btn.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-[#475569] hover:text-[#0B1F3A] hover:bg-[#F3EFE7]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Figure Switcher for Web Reading */}
      <div className="no-print space-y-5">
        <div className="flex flex-wrap gap-2 border-b border-[#E5DFD3] pb-3">
          {ANNOTATED_FIGURES.map((fig, idx) => (
            <button
              key={fig.figNumber}
              type="button"
              onClick={() => {
                setActiveFigIndex(idx);
                setSelectedCalloutId(null);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                activeFigIndex === idx
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                  : 'bg-white text-[#334155] border-[#E5DFD3] hover:border-[#0B1F3A]'
              }`}
            >
              <span className="font-mono mr-1.5">{fig.figNumber}</span>
              {fig.sectionName}
            </button>
          ))}
        </div>

        {renderFigureCard(ANNOTATED_FIGURES[activeFigIndex], true)}
      </div>

      {/* Print-All Container: Hidden on Screen, All 6 Figures Rendered for A4 PDF */}
      <div className="hidden print:block space-y-6">
        {ANNOTATED_FIGURES.map((fig) => renderFigureCard(fig, false))}
      </div>
    </div>
  );
};
