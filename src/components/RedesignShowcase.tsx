import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';

const IMAGES = {
  hero: '/src/assets/images/iaf_hero_learning_1796203167025.jpg',
  seva: '/src/assets/images/iaf_seva_community_1796203168130.jpg',
  udaan: '/src/assets/images/iaf_udaan_skills_1796203167660.jpg',
  prakriti: '/src/assets/images/iaf_prakriti_plantation_1796203167980.jpg',
};

const PROGRAMMES = [
  {
    code: '01',
    name: 'Project Sewa',
    category: 'Relief & Nutrition',
    desc: 'Structured food and seasonal clothing drives supporting vulnerable families across urban and rural pockets.',
    img: IMAGES.seva,
    imgAlt: 'InAmigos Foundation volunteers distributing meal kits and folded clothes in a community courtyard',
  },
  {
    code: '02',
    name: 'Project BachpanShala',
    category: 'Child Education',
    desc: 'Community learning sessions, school supplies, and mentorship keeping underserved children in school.',
    img: IMAGES.hero,
    imgAlt: 'Children smiling and studying with notebooks in a sunlit community learning session',
  },
  {
    code: '03',
    name: 'Project Udaan',
    category: 'Women’s Empowerment',
    desc: 'Vocational tailoring, financial literacy, and micro-enterprise training enabling lasting economic independence.',
    img: IMAGES.udaan,
    imgAlt: 'Women participating in a community tailoring and skill development workshop',
  },
  {
    code: '04',
    name: 'Project Prakriti',
    category: 'Environment',
    desc: 'Native sapling plantations, neighbourhood cleanliness drives, and climate-literacy campaigns.',
    img: IMAGES.prakriti,
    imgAlt: 'Youth volunteers planting native green saplings during a community plantation drive',
  },
  {
    code: '05',
    name: 'Project Jeev',
    category: 'Animal Welfare',
    desc: 'Daily community feeding, street rescue coordination, and basic veterinary care for stray animals.',
    img: null,
    imgAlt: 'Project Jeev community animal care emblem',
  },
  {
    code: '06',
    name: 'Project Vikas',
    category: 'Youth Employability',
    desc: 'Structured internships and applied mentorship preparing students across India for social impact careers.',
    img: null,
    imgAlt: 'Project Vikas youth skill development emblem',
  },
];

const EVENTS_DATA = [
  {
    id: 'ev1',
    status: 'Upcoming',
    date: '18 Dec 2026',
    format: 'On-Ground · Bilaspur, CG',
    title: 'Winter Warmth & Nutrition Drive 2026',
    programme: 'Project Sewa',
    summary: 'Coordinated blanket and dry-ration distribution across 6 neighbourhood clusters with volunteer orientation at 08:30 AM.',
  },
  {
    id: 'ev2',
    status: 'Upcoming',
    date: '09 Jan 2027',
    format: 'Online Workshop',
    title: 'Project Vikas: Winter Internship Orientation',
    programme: 'Project Vikas',
    summary: 'Live induction covering research, outreach, and content assignments with verified certification criteria.',
  },
  {
    id: 'ev3',
    status: 'Past Archive',
    date: '22 Mar 2025',
    format: 'Online · Recorded Summary',
    title: 'World Water Day 2025 Awareness Session',
    programme: 'Project Prakriti',
    summary: 'Interactive community session covering rainwater harvesting and neighbourhood water conservation.',
  },
  {
    id: 'ev4',
    status: 'Past Archive',
    date: '11 Feb 2025',
    format: 'Rohtak, Haryana',
    title: 'International Day of Women & Girls in Science',
    programme: 'Project Udaan',
    summary: 'Community STEM mentorship seminar encouraging schoolgirls to explore science and technical careers.',
  },
];

const CONTACT_ROUTES = [
  {
    id: 'volunteer',
    label: 'Volunteering & Internships',
    email: 'volunteer@inamigosfoundation.org.in',
    sla: 'Reply within 48 business hours',
    note: 'For field chapters, campus ambassadors, and Project Vikas cohorts.',
  },
  {
    id: 'csr',
    label: 'Corporate & CSR Partnerships',
    email: 'partnerships@inamigosfoundation.org.in',
    sla: 'Reply within 24 business hours',
    note: 'Includes CSR-1 documentation, 80G/12A filings, and tailored project proposals.',
  },
  {
    id: 'donations',
    label: 'Donations & 80G Receipts',
    email: 'support@inamigosfoundation.org.in',
    sla: 'Reply within 24 business hours',
    note: 'For tax-exemption receipts, bank transfers, and designated cause queries.',
  },
  {
    id: 'media',
    label: 'Media & General Enquiries',
    email: 'info@inamigosfoundation.org.in',
    sla: 'Reply within 2–3 business days',
    note: 'Press coverage, institutional collaborations, and Bilaspur headquarters visits.',
  },
];

export const RedesignShowcase: React.FC = () => {
  const [progFilter, setProgFilter] = useState<'all' | 'community' | 'youth'>('all');
  const [impactPeriod, setImpactPeriod] = useState<'cumulative' | 'annual'>('cumulative');
  const [volStep, setVolStep] = useState<1 | 2 | 3>(1);
  const [volTrack, setVolTrack] = useState('On-Ground Volunteer');
  const [volName, setVolName] = useState('');
  const [volCity, setVolCity] = useState('');
  const [eventFilter, setEventFilter] = useState<'All' | 'Upcoming' | 'Past Archive'>('All');
  const [rsvpEventId, setRsvpEventId] = useState<string | null>(null);
  const [contactPurpose, setContactPurpose] = useState(CONTACT_ROUTES[0].id);
  const [contactSent, setContactSent] = useState(false);

  const filteredProgrammes =
    progFilter === 'all'
      ? PROGRAMMES
      : progFilter === 'community'
      ? PROGRAMMES.slice(0, 4)
      : PROGRAMMES.slice(4);

  const filteredEvents =
    eventFilter === 'All' ? EVENTS_DATA : EVENTS_DATA.filter((e) => e.status === eventFilter);

  const activeContact = CONTACT_ROUTES.find((c) => c.id === contactPurpose) || CONTACT_ROUTES[0];

  return (
    <div className="space-y-10">
      {/* CONCEPT 01: HOMEPAGE HERO */}
      <div className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break">
        <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#0D7A7A]">Concept 01</span>
            <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
              Redesigned Homepage Hero &amp; Verified Credential Strip
            </h3>
          </div>
          <span className="text-xs text-[#475569]">Clear organizational identity + dual action</span>
        </div>

        <div className="p-4 sm:p-6 bg-[#FBF9F5]">
          <div className="border border-[#CBD5E1] rounded overflow-hidden bg-white shadow-xs">
            {/* Mock Simplified Header */}
            <div className="px-5 py-3 border-b border-[#E5DFD3] flex items-center justify-between gap-6 bg-white">
              <div className="font-serif font-bold text-base text-[#0B1F3A] whitespace-nowrap">
                InAmigos Foundation
              </div>
              <div className="hidden md:flex items-center gap-6 text-xs font-medium text-[#334155]">
                <span>About</span>
                <span>Programmes</span>
                <span>Get Involved</span>
                <span>Impact &amp; Reports</span>
                <span>Contact</span>
              </div>
              <span className="px-3.5 py-1.5 bg-[#0D7A7A] text-white text-xs font-semibold rounded whitespace-nowrap">
                Support a Cause
              </span>
            </div>

            {/* Split Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#0B1F3A] text-white">
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                <div className="text-xs uppercase tracking-widest text-[#5EEAD4] font-medium">
                  Bilaspur Roots · Pan-India Action Since 2020
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  Uniting minds to build resilient communities across India.
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed max-w-lg">
                  Through six transparent grassroots programmes spanning child education, nutrition,
                  women’s livelihoods, animal care, and sustainability, InAmigos Foundation turns
                  collective goodwill into measurable local action.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D7A7A] text-white text-xs font-semibold rounded">
                    <HeartHandshake className="w-4 h-4" />
                    Donate With 80G Benefit
                  </span>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/35 text-white text-xs font-semibold rounded">
                    Become a Volunteer
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[240px] bg-[#132F54]">
                <img
                  src={IMAGES.hero}
                  alt="Children learning together at an open-air community education session"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-[11px] text-slate-100">
                    Project BachpanShala · Community learning &amp; mentorship session
                  </span>
                </div>
              </div>
            </div>

            {/* Credential Strip */}
            <div className="px-5 py-3 bg-[#F3EFE7] border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11px] font-medium text-[#0B1F3A]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0D7A7A]" /> Section 8 Registered Non-Profit
              </span>
              <span>80G &amp; 12A Tax Exempt</span>
              <span>CSR-1 Eligible Partner</span>
              <span>NITI Aayog Registered</span>
              <span>ISO 9001:2015 Certified</span>
            </div>
          </div>
        </div>
      </div>

      {/* CONCEPT 02: PROGRAMME CARDS */}
      <div className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break">
        <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#0D7A7A]">Concept 02</span>
            <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
              Verified 6-Programme Showcase (Replacing Draft &ldquo;New&rdquo; &amp; Stock Imagery)
            </h3>
          </div>
          <div className="no-print flex items-center gap-1 bg-white p-1 border border-[#E5DFD3] rounded">
            {(
              [
                { id: 'all', label: 'All 6 Programmes' },
                { id: 'community', label: 'Community Relief' },
                { id: 'youth', label: 'Care & Youth' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProgFilter(tab.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer whitespace-nowrap ${
                  progFilter === tab.id ? 'bg-[#0B1F3A] text-white' : 'text-[#475569] hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-[#FBF9F5]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProgrammes.map((prog) => (
              <div
                key={prog.code}
                className="border border-[#E5DFD3] bg-white rounded overflow-hidden flex flex-col"
              >
                {prog.img ? (
                  <div className="aspect-[4/3] bg-[#E5DFD3] overflow-hidden">
                    <img
                      src={prog.img}
                      alt={prog.imgAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-[#0B1F3A] p-5 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-xs text-[#5EEAD4] font-mono">
                      <span>Programme {prog.code}</span>
                      <span>Verified Cause</span>
                    </div>
                    <div className="font-serif text-xl font-semibold">{prog.name}</div>
                    <div className="text-xs text-slate-300">
                      Documentary field photo slot queued for Phase 2 authentic media upload
                    </div>
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="text-[11px] text-[#0D7A7A] font-medium">
                      <span className="font-mono">{prog.code}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{prog.category}</span>
                    </div>
                    <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1">
                      {prog.name}
                    </h4>
                    <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{prog.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-[#F3EFE7] flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#0B1F3A]">View Programme →</span>
                    <span className="text-[#0D7A7A]">Support</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONCEPT 03: TRANSPARENT IMPACT DASHBOARD */}
      <div className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break">
        <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#0D7A7A]">Concept 03</span>
            <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
              Transparent &amp; Reconciled Impact Dashboard (Zero SSR Flash)
            </h3>
          </div>
          <div className="no-print flex items-center gap-1 bg-white p-1 border border-[#E5DFD3] rounded">
            <button
              type="button"
              onClick={() => setImpactPeriod('cumulative')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                impactPeriod === 'cumulative' ? 'bg-[#0B1F3A] text-white' : 'text-[#475569]'
              }`}
            >
              Cumulative (2020–2026)
            </button>
            <button
              type="button"
              onClick={() => setImpactPeriod('annual')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                impactPeriod === 'annual' ? 'bg-[#0B1F3A] text-white' : 'text-[#475569]'
              }`}
            >
              Active Cohort Context
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-[#0B1F3A] text-white space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(impactPeriod === 'cumulative'
              ? [
                  {
                    value: '50,000+',
                    label: 'Lives Impacted',
                    context: 'Cumulative across 6 causes (2020–2026)',
                  },
                  {
                    value: '30,000+',
                    label: 'Project Vikas Interns Onboarded',
                    context: '4-year national internship track (per Vikas report)',
                  },
                  {
                    value: '28',
                    label: 'States & UTs Reached',
                    context: 'Pan-India field & virtual chapters',
                  },
                  {
                    value: '200+',
                    label: 'Active Core Field Volunteers',
                    context: 'On-ground chapter & drive coordinators',
                  },
                ]
              : [
                  {
                    value: '6',
                    label: 'Verified Core Programmes',
                    context: 'Sewa, BachpanShala, Jeev, Udaan, Prakriti, Vikas',
                  },
                  {
                    value: '1,000+',
                    label: 'Internship Roles Offered',
                    context: 'Research, outreach, design & social work',
                  },
                  {
                    value: '100,000+',
                    label: 'Youth Applicants Engaged',
                    context: 'Total Project Vikas outreach since 2021',
                  },
                  {
                    value: '5',
                    label: 'Active National Registrations',
                    context: 'Sec 8, 80G/12A, CSR-1, NITI Aayog, ISO 9001',
                  },
                ]
            ).map((stat) => (
              <div
                key={stat.label}
                className="border border-white/15 bg-[#132F54]/70 p-4 rounded space-y-1"
              >
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#5EEAD4]">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-white">{stat.label}</div>
                <div className="text-[11px] text-slate-300 leading-snug">{stat.context}</div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <span>
              Methodology Note: Separating active field coordinators (200+) from cumulative Project Vikas
              student interns (30,000+) eliminates figure contradictions found on the current site.
            </span>
            <span className="text-[#5EEAD4] font-medium">Direct Annual Report PDFs →</span>
          </div>
        </div>
      </div>

      {/* CONCEPT 04 & CONCEPT 06 SIDE BY SIDE OR STACKED */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CONCEPT 04: VOLUNTEER JOURNEY */}
        <div className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden flex flex-col print-avoid-break">
          <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3]">
            <div className="font-mono text-xs font-semibold text-[#0D7A7A]">Concept 04</div>
            <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
              Guided 2-Step Volunteer &amp; Internship Intake
            </h3>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between bg-[#FBF9F5]">
            <div>
              {/* Step Indicator */}
              <div className="flex items-center justify-between text-xs font-medium text-[#475569] mb-4 pb-2 border-b border-[#E5DFD3]">
                <span className={volStep === 1 ? 'text-[#0B1F3A] font-semibold' : ''}>
                  1. Select Participation Track
                </span>
                <span aria-hidden="true">→</span>
                <span className={volStep === 2 ? 'text-[#0B1F3A] font-semibold' : ''}>
                  2. Quick Details &amp; Submit
                </span>
              </div>

              {volStep === 1 && (
                <div className="space-y-3">
                  <p className="text-xs text-[#475569]">
                    Choose how you would like to contribute. Clear hours and certificates are shown upfront:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      {
                        title: 'On-Ground Volunteer',
                        meta: '4 hrs/week · Local City Drives · Certificate',
                      },
                      {
                        title: 'Virtual Volunteer',
                        meta: 'Flexible Remote · Content & Awareness',
                      },
                      {
                        title: 'Project Vikas Internship',
                        meta: '4–8 Weeks · Structured Social Assignment',
                      },
                      {
                        title: 'Corporate / CSR Team',
                        meta: 'Employee Engagement · Custom Group Drive',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => setVolTrack(opt.title)}
                        className={`p-3 text-left rounded border transition-colors cursor-pointer ${
                          volTrack === opt.title
                            ? 'border-[#0D7A7A] bg-[#0D7A7A]/10'
                            : 'border-[#E5DFD3] bg-white hover:border-[#0B1F3A]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#0B1F3A]">{opt.title}</div>
                        <div className="text-[11px] text-[#475569] mt-0.5">{opt.meta}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {volStep === 2 && (
                <div className="space-y-3">
                  <div className="text-xs text-[#0D7A7A] font-semibold">
                    Selected Track: {volTrack}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="block text-xs">
                      <span className="text-[#334155] font-medium block mb-1">Full Name</span>
                      <input
                        type="text"
                        autoComplete="name"
                        value={volName}
                        onChange={(e) => setVolName(e.target.value)}
                        placeholder="e.g., Ananya Verma"
                        className="w-full px-3 py-2 bg-white border border-[#CBD5E1] rounded text-xs"
                      />
                    </label>
                    <label className="block text-xs">
                      <span className="text-[#334155] font-medium block mb-1">Phone (WhatsApp)</span>
                      <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3 py-2 bg-white border border-[#CBD5E1] rounded text-xs"
                      />
                    </label>
                    <label className="block text-xs">
                      <span className="text-[#334155] font-medium block mb-1">Email Address</span>
                      <input
                        type="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        className="w-full px-3 py-2 bg-white border border-[#CBD5E1] rounded text-xs"
                      />
                    </label>
                    <label className="block text-xs">
                      <span className="text-[#334155] font-medium block mb-1">City / State</span>
                      <input
                        type="text"
                        autoComplete="address-level2"
                        value={volCity}
                        onChange={(e) => setVolCity(e.target.value)}
                        placeholder="e.g., Bilaspur, CG"
                        className="w-full px-3 py-2 bg-white border border-[#CBD5E1] rounded text-xs"
                      />
                    </label>
                  </div>
                </div>
              )}

              {volStep === 3 && (
                <div className="p-4 bg-[#F0FDF4] border border-[#86EFAC] rounded text-xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#15803D]">
                    <CheckCircle2 className="w-4 h-4" />
                    Preview Submitted ({volTrack})
                  </div>
                  <p className="text-[#334155]">
                    Thank you{volName ? `, ${volName}` : ''}. Our Volunteer Coordination Desk responds
                    within 48 hours with orientation slots{volCity ? ` for ${volCity}` : ''}.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-[#E5DFD3] flex items-center justify-between">
              <span className="text-[11px] text-[#475569] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#0D7A7A]" /> 48-hour HR orientation response SLA
              </span>
              <div className="no-print flex items-center gap-2">
                {volStep === 2 && (
                  <button
                    type="button"
                    onClick={() => setVolStep(1)}
                    className="px-3 py-1.5 text-xs border border-[#CBD5E1] rounded text-[#334155] cursor-pointer"
                  >
                    Back
                  </button>
                )}
                {volStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => setVolStep(volStep === 1 ? 2 : 3)}
                    className="px-4 py-1.5 text-xs font-semibold bg-[#0B1F3A] text-white rounded cursor-pointer"
                  >
                    {volStep === 1 ? 'Continue →' : 'Submit Prototype'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVolStep(1)}
                    className="px-3 py-1.5 text-xs font-semibold text-[#0D7A7A] underline cursor-pointer"
                  >
                    Reset Demo
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CONCEPT 06: PURPOSE-ROUTED CONTACT */}
        <div className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden flex flex-col print-avoid-break">
          <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3]">
            <div className="font-mono text-xs font-semibold text-[#0D7A7A]">Concept 06</div>
            <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
              Unified Institutional Contact Hub (Zero Gmail Fallback)
            </h3>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between bg-[#FBF9F5] space-y-4">
            <div className="space-y-2.5">
              <div className="text-xs font-medium text-[#334155]">Select Enquiry Purpose:</div>
              <div className="grid grid-cols-2 gap-2">
                {CONTACT_ROUTES.map((route) => (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => {
                      setContactPurpose(route.id);
                      setContactSent(false);
                    }}
                    className={`px-3 py-2 text-left text-xs rounded border transition-colors cursor-pointer ${
                      contactPurpose === route.id
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-[#334155] border-[#E5DFD3] hover:border-[#0B1F3A]'
                    }`}
                  >
                    {route.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-white border border-[#E5DFD3] rounded space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0B1F3A]">{activeContact.label}</span>
                <span className="text-[#0D7A7A] font-medium">{activeContact.sla}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[#0B1F3A]">
                <Mail className="w-3.5 h-3.5 text-[#0D7A7A]" />
                <span>{activeContact.email}</span>
              </div>
              <p className="text-[#475569]">{activeContact.note}</p>
            </div>

            <div className="pt-3 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#475569]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#0B1F3A] font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#0D7A7A]" />
                  Ward No. 5, Sipat Ujwal Nagar, Bilaspur, CG — 495555
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#0D7A7A]" />
                  +91 626 730 9902 · Mon–Sat, 10:00–18:00 IST
                </div>
              </div>
              <button
                type="button"
                onClick={() => setContactSent(!contactSent)}
                className="no-print px-3.5 py-1.5 bg-[#0D7A7A] text-white text-xs font-semibold rounded cursor-pointer"
              >
                {contactSent ? 'Routed ✓' : 'Test Purpose Routing'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CONCEPT 05: EVENTS SECTION */}
      <div className="border border-[#E5DFD3] bg-white rounded-md overflow-hidden print-avoid-break">
        <div className="px-5 py-3 bg-[#F3EFE7] border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#0D7A7A]">Concept 05</span>
            <h3 className="font-serif text-base font-semibold text-[#0B1F3A]">
              Filterable Events &amp; Community Drives (Upcoming + Past Archive)
            </h3>
          </div>
          <div className="no-print flex items-center gap-1 bg-white p-1 border border-[#E5DFD3] rounded">
            {(['All', 'Upcoming', 'Past Archive'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setEventFilter(f)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                  eventFilter === f ? 'bg-[#0B1F3A] text-white' : 'text-[#475569]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-[#FBF9F5] grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEvents.map((ev) => (
            <div
              key={ev.id}
              className="border border-[#E5DFD3] bg-white p-4 rounded flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium">
                  <span className={ev.status === 'Upcoming' ? 'text-[#0D7A7A] font-semibold' : 'text-[#64748B]'}>
                    {ev.status} · {ev.programme}
                  </span>
                  <span className="font-mono text-[#475569] flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {ev.date}
                  </span>
                </div>
                <h4 className="font-serif text-base font-semibold text-[#0B1F3A] mt-1.5">
                  {ev.title}
                </h4>
                <div className="text-[11px] text-[#52627A] mt-0.5">{ev.format}</div>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">{ev.summary}</p>
              </div>
              <div className="pt-2 border-t border-[#F3EFE7] flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-[#64748B]">/events/{ev.id}</span>
                <button
                  type="button"
                  onClick={() => setRsvpEventId(rsvpEventId === ev.id ? null : ev.id)}
                  className="font-semibold text-[#0D7A7A] hover:underline cursor-pointer"
                >
                  {ev.status === 'Upcoming'
                    ? rsvpEventId === ev.id
                      ? 'Seat Held (Demo) ✓'
                      : 'Register / RSVP →'
                    : rsvpEventId === ev.id
                    ? 'Viewing Summary ✓'
                    : 'Read Impact Recap →'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
