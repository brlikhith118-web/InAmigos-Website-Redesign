import React, { useState } from 'react';

interface ComparisonPair {
  id: string;
  area: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  userBenefit: string;
}

const COMPARISONS: ComparisonPair[] = [
  {
    id: 'hero-nav',
    area: '01 · Homepage Hero & Global Navigation',
    beforeTitle: 'Current Live Site (inamigosfoundation.org.in)',
    beforePoints: [
      '6 dropdown triggers expand to 30+ links, including nested "Intern With Us" sub-menus and draft "/causes/new".',
      'Hero opens on slide 1 / 5 ("Project Bachpanshala") with a single project CTA ("Explore Bachpanshala").',
      'Trust registrations (Section 8, 80G, CSR-1) are buried at the bottom of the footer.',
    ],
    afterTitle: 'Proposed Redesign (IAF Digital Experience Lab)',
    afterPoints: [
      '5 clean top-level links (About, Programmes, Get Involved, Impact & Reports, Contact) + 1 Donate CTA.',
      'Organization-wide mission hero with two balanced CTAs: "Donate With 80G Benefit" and "Become a Volunteer".',
      'Verified Section 8 / 80G / 12A / CSR-1 / ISO 9001:2015 credential strip placed immediately below hero.',
    ],
    userBenefit: 'New visitors understand the full pan-India mission and primary actions within 5 seconds.',
  },
  {
    id: 'programmes-impact',
    area: '02 · Programmes & Impact Credibility',
    beforeTitle: 'Current Live Site (inamigosfoundation.org.in)',
    beforePoints: [
      'Homepage intro reads "7 programmes, one purpose" while the Our Work grid displays 01–06 only.',
      'Live "/causes/new" route displays "Testintggg" placeholder copy and appears inside /donate dropdown.',
      'Impact strip renders "0" in SSR HTML inside opacity:0 wrappers; 200 volunteers conflicts with 30,000+ Vikas interns.',
    ],
    afterTitle: 'Proposed Redesign (IAF Digital Experience Lab)',
    afterPoints: [
      'Draft "/causes/new" removed; consistent 6-programme taxonomy across Hero, Nav, Causes, and Donate.',
      'Authentic field documentary photography replaces generic Unsplash stock assets.',
      'Impact Dashboard renders immediate SSR values separating Active Volunteers (200+) from Cumulative Interns (30,000+).',
    ],
    userBenefit: 'Eliminates placeholder defects and equips CSR sponsors with reconciled, audit-ready impact metrics.',
  },
  {
    id: 'volunteer-donate',
    area: '03 · Volunteer & Donation Journeys',
    beforeTitle: 'Current Live Site (inamigosfoundation.org.in)',
    beforePoints: [
      '/volunteer falls back to generic <title>, mixes all roles in one form, and hides /internships in a nested menu.',
      'Long plain-text list of 11+ HR executives occupies vertical scroll below the volunteer form.',
      '/donate features disabled "Monthly (available soon)" tab, exposes "New", and omits 80G tax guidance.',
    ],
    afterTitle: 'Proposed Redesign (IAF Digital Experience Lab)',
    afterPoints: [
      '2-step intake lets users pick On-Ground, Remote, Internship, or CSR first with clear hours & certificate expectations.',
      'Proper type="tel" and autocomplete attributes speed mobile form completion.',
      '/donate removes draft funds, pairs ₹500–₹10,000 presets with real impact equivalents, and highlights 80G receipts.',
    ],
    userBenefit: 'Reduces applicant drop-off and strengthens financial confidence at checkout.',
  },
  {
    id: 'contact-governance',
    area: '04 · Contact Routing & Governance Transparency',
    beforeTitle: 'Current Live Site (inamigosfoundation.org.in)',
    beforePoints: [
      'Three conflicting email addresses: support@ (/contact), inamigosfoundation@gmail.com (Footer), Hr@ (/events).',
      '/resources/certificates states "No certificates are currently available"; Annual Reports require manual requests.',
      'Global footer omits Privacy Policy, Governance, and FAQ links.',
    ],
    afterTitle: 'Proposed Redesign (IAF Digital Experience Lab)',
    afterPoints: [
      '100% @inamigosfoundation.org.in purpose-routed emails (volunteer@, partnerships@, support@, info@).',
      'Direct downloadable PDF previews for 80G, 12A, CSR-1, Section 8, and Annual Reports.',
      'Structured 4-column institutional footer surfacing Privacy Policy, Governance, and FAQ from every page.',
    ],
    userBenefit: 'Matches the professional governance standard expected of a Section 8, ISO 9001:2015 non-profit.',
  },
];

export const BeforeAfterSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'split' | 'before' | 'after'>('split');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DFD3] pb-3">
        <p className="text-sm text-[#475569]">
          Direct architectural comparison across the four highest-impact visitor journeys.
        </p>
        <div className="no-print flex items-center gap-1 p-1 bg-[#F3EFE7] border border-[#E5DFD3] rounded">
          {(
            [
              { id: 'split', label: 'Side-by-Side' },
              { id: 'before', label: 'Current State Only' },
              { id: 'after', label: 'Redesign Only' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded cursor-pointer whitespace-nowrap ${
                viewMode === mode.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-[#475569] hover:text-[#0B1F3A]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {COMPARISONS.map((item) => (
          <div
            key={item.id}
            className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break"
          >
            <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">{item.area}</h3>
              <span className="text-xs font-medium text-[#0D7A7A]">{item.userBenefit}</span>
            </div>

            <div
              className={`grid gap-px bg-[#E5DFD3] ${
                viewMode === 'split' ? 'grid-cols-1 md:grid-cols-2 print:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {(viewMode === 'split' || viewMode === 'before') && (
                <div className="p-5 bg-[#FFFDFC] space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                    Before · {item.beforeTitle}
                  </div>
                  <ul className="space-y-2 text-xs text-[#334155] leading-relaxed">
                    {item.beforePoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[#B91C1C] font-bold mt-0.5">−</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(viewMode === 'split' || viewMode === 'after') && (
                <div className="p-5 bg-[#F8FCFB] space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                    After · {item.afterTitle}
                  </div>
                  <ul className="space-y-2 text-xs text-[#0B1F3A] leading-relaxed">
                    {item.afterPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[#15803D] font-bold mt-0.5">+</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
