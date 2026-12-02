export type AnnotationColor = 'red' | 'orange' | 'blue' | 'green';

export type AuditCategory =
  | 'UI'
  | 'UX'
  | 'Content'
  | 'Accessibility'
  | 'Performance'
  | 'Navigation';

export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type VerificationStatus = 'Verified on Live Site' | 'Requires Live Browser Testing';

export interface CalloutItem {
  id: number;
  color: AnnotationColor;
  label: string;
  comment: string;
  /** Percentage coordinates inside the annotated screen frame */
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  boxW?: number;
  boxH?: number;
}

export interface AnnotatedFigure {
  figNumber: string;
  sectionName: string;
  route: string;
  identifiedIssue: string;
  proposedSolution: string;
  wireframeType: 'hero' | 'causes' | 'impact-events' | 'volunteer' | 'donate-resources' | 'contact-footer';
  callouts: CalloutItem[];
}

export interface AuditFinding {
  id: string;
  areaNumber: string;
  areaName: string;
  screenshotRef: string;
  route: string;
  issueObserved: string;
  category: AuditCategory;
  whyItMatters: string;
  suggestedImprovement: string;
  priority: PriorityLevel;
  visualRedesignRec: string;
  verification: VerificationStatus;
}

export interface MatrixRow {
  id: string;
  initiative: string;
  area: string;
  priority: PriorityLevel;
  impact: 'High' | 'Medium' | 'Low';
  effort: 'Low' | 'Medium' | 'High';
  phase: 'Phase 1' | 'Phase 2' | 'Phase 3';
}

export interface RoadmapItem {
  title: string;
  area: string;
  action: string;
  expectedBenefit: string;
}

export const WEBSITE_URL = 'https://inamigosfoundation.org.in/';

export const ANNOTATION_LEGEND: Record<
  AnnotationColor,
  { name: string; meaning: string; hex: string; bgHex: string; borderHex: string }
> = {
  red: {
    name: 'Red Marker',
    meaning: 'Usability problems & broken states',
    hex: '#B91C1C',
    bgHex: '#FEF2F2',
    borderHex: '#FCA5A5',
  },
  orange: {
    name: 'Orange Marker',
    meaning: 'Content & clarity issues',
    hex: '#C2410C',
    bgHex: '#FFF7ED',
    borderHex: '#FDBA74',
  },
  blue: {
    name: 'Blue Marker',
    meaning: 'Navigation improvements',
    hex: '#1D4ED8',
    bgHex: '#EFF6FF',
    borderHex: '#93C5FD',
  },
  green: {
    name: 'Green Marker',
    meaning: 'Recommended solutions',
    hex: '#15803D',
    bgHex: '#F0FDF4',
    borderHex: '#86EFAC',
  },
};

export const SITE_INVENTORY = {
  organization: 'InAmigos Foundation',
  founded: '23 September 2020 (Bilaspur, Chhattisgarh)',
  founder: 'Mr. Govind Shukla',
  techStack: 'Next.js App Router (Vercel) with Supabase backend storage (documented on /privacy)',
  credentials: [
    'Section 8 Registered Not-for-Profit',
    '80G & 12A Tax Exemption Certified',
    'CSR-1 Implementation Registered',
    'NITI Aayog (NGO Darpan) Registered',
    'ISO 9001:2015 Certified',
  ],
  topNavGroups: [
    { group: 'Home', count: 1, notes: 'Single route (/)' },
    {
      group: 'About Us',
      count: 6,
      notes: 'Our Story, Milestones, Vision & Mission, Values & Approach, Leadership Team, Governance',
    },
    {
      group: 'Our Work',
      count: 8,
      notes: 'All Causes, Sewa, BachpanShala, Jeev, Udaan, Prakriti, Vikas, plus live draft "New"',
    },
    {
      group: 'Get Involved',
      count: 6,
      notes: 'Volunteer, Events, nested Intern With Us (Ambassador, Honorary Faculty), Corporate & CSR',
    },
    {
      group: 'Resource Centre',
      count: 9,
      notes: 'Gallery, Annual Reports, Financial Reports, Certificates, Blog, Stories, Testimonials, Media, Privacy',
    },
    { group: 'Contact Us', count: 2, notes: 'Get in Touch, FAQ + separate "Support a cause" header CTA' },
  ],
  verifiedCauses: [
    {
      code: '01',
      name: 'Project Sewa',
      focus: 'Food & clothing distribution to underprivileged communities',
    },
    {
      code: '02',
      name: 'Project BachpanShala',
      focus: 'Quality education, healthcare and safe learning spaces for children',
    },
    {
      code: '03',
      name: 'Project Jeev',
      focus: 'Animal welfare — rescue, protection, feeding and shelter for strays',
    },
    {
      code: '04',
      name: 'Project Udaan',
      focus: 'Women’s empowerment via skill development and financial independence',
    },
    {
      code: '05',
      name: 'Project Prakriti',
      focus: 'Environmental conservation, tree plantation and sustainability',
    },
    {
      code: '06',
      name: 'Project Vikas',
      focus: 'Youth internships and employability skill development',
    },
  ],
};

export const ANNOTATED_FIGURES: AnnotatedFigure[] = [
  {
    figNumber: 'Fig. 1',
    sectionName: 'Homepage Hero & Top Navigation',
    route: 'https://inamigosfoundation.org.in/ (Above-the-Fold)',
    identifiedIssue:
      'Header packs 30+ links across nested dropdowns while the 5-slide hero opens directly on a single project ("Project Bachpanshala") with only one project CTA, delaying mission comprehension and volunteer discovery.',
    proposedSolution:
      'Consolidate primary navigation into 5 clear groups, introduce an organization-wide hero statement with dual actions ("Donate Now" + "Become a Volunteer"), and surface verified registration credentials immediately below.',
    wireframeType: 'hero',
    callouts: [
      {
        id: 1,
        color: 'blue',
        label: 'Overloaded Mega-Navigation',
        comment:
          '6 top-level triggers house 30+ sub-links including nested dropdowns ("Intern With Us") and a live "New" draft cause.',
        x: 54,
        y: 12,
        targetX: 52,
        targetY: 7,
        boxW: 40,
        boxH: 8,
      },
      {
        id: 2,
        color: 'orange',
        label: 'Single-Programme Hero Framing',
        comment:
          'Slide 1 / 5 leads with "Project Bachpanshala" rather than an umbrella identity for all pan-India initiatives.',
        x: 22,
        y: 44,
        targetX: 25,
        targetY: 50,
        boxW: 42,
        boxH: 28,
      },
      {
        id: 3,
        color: 'red',
        label: 'Missing Dual Conversion Path',
        comment:
          'Hero provides only "Explore Bachpanshala"; first-time visitors cannot immediately act to Volunteer or Donate.',
        x: 24,
        y: 78,
        targetX: 20,
        targetY: 72,
        boxW: 24,
        boxH: 9,
      },
      {
        id: 4,
        color: 'green',
        label: 'Recommended Hero Structure',
        comment:
          'Replace auto-carousel with an editorial mission headline, 2 clear CTAs, and an inline Section 8 / 80G trust strip.',
        x: 78,
        y: 80,
        targetX: 73,
        targetY: 74,
        boxW: 36,
        boxH: 14,
      },
    ],
  },
  {
    figNumber: 'Fig. 2',
    sectionName: 'Programmes Directory & Live Test Route',
    route: 'https://inamigosfoundation.org.in/causes & /causes/new',
    identifiedIssue:
      'Homepage intro states "7 programmes, one purpose" while the "Our Work" grid lists only 01–06. The 7th programme exposed in navigation and /causes/new contains unedited test placeholder text ("Testintggg").',
    proposedSolution:
      'Immediately unpublish /causes/new from production menus, align copy to the 6 verified causes, and replace Unsplash stock imagery in programme cards with authentic InAmigos field photography.',
    wireframeType: 'causes',
    callouts: [
      {
        id: 1,
        color: 'orange',
        label: 'Programme Count Mismatch (7 vs 6)',
        comment:
          'Intro strip promises "7 programmes, one purpose" while homepage Our Work displays cards 01 through 06 only.',
        x: 22,
        y: 22,
        targetX: 24,
        targetY: 16,
        boxW: 34,
        boxH: 10,
      },
      {
        id: 2,
        color: 'red',
        label: 'Unpublished Draft / Placeholder Copy Live',
        comment:
          '/causes/new titled "New — Serving Humanity" displays body copy "Testintggg" and is linked directly in global navigation.',
        x: 74,
        y: 38,
        targetX: 73,
        targetY: 46,
        boxW: 36,
        boxH: 26,
      },
      {
        id: 3,
        color: 'orange',
        label: 'Generic Stock Photography Reliance',
        comment:
          'Cause cards & Our Gallery pull external images.unsplash.com stock photos instead of verifiable Bilaspur/pan-India field work.',
        x: 24,
        y: 64,
        targetX: 24,
        targetY: 56,
        boxW: 38,
        boxH: 22,
      },
      {
        id: 4,
        color: 'green',
        label: 'Verified 6-Cause Editorial Grid',
        comment:
          'Display all 6 active projects consistently with documentary photos, beneficiary context, and direct Donate/Volunteer links.',
        x: 74,
        y: 84,
        targetX: 52,
        targetY: 82,
        boxW: 40,
        boxH: 12,
      },
    ],
  },
  {
    figNumber: 'Fig. 3',
    sectionName: 'Impact Metrics & Events Listing',
    route: 'https://inamigosfoundation.org.in/#events & /events',
    identifiedIssue:
      'Impact counters initialize as "0" inside opacity:0 SSR wrappers, figures conflict with Project Vikas blog claims (200 volunteers vs 30,000+ interns), and all featured events are past 2025 entries linking to the same /events route.',
    proposedSolution:
      'Render static initial figures accessible without JS triggers, publish clear scope/timeframe definitions for each metric, separate Upcoming vs Past events, and assign unique detail URLs.',
    wireframeType: 'impact-events',
    callouts: [
      {
        id: 1,
        color: 'red',
        label: 'Hidden SSR Counters (0 / opacity:0)',
        comment:
          'Our Collective Reach renders "0" inside opacity:0 containers until scroll JS runs, blocking reduced-motion or slow clients.',
        x: 24,
        y: 22,
        targetX: 28,
        targetY: 18,
        boxW: 42,
        boxH: 14,
      },
      {
        id: 2,
        color: 'orange',
        label: 'Unreconciled Scale Claims',
        comment:
          'Homepage states "200 Active Volunteers" while Project Vikas blog below cites "100,000+ interns engaged, 30,000+ onboarded".',
        x: 74,
        y: 22,
        targetX: 72,
        targetY: 18,
        boxW: 38,
        boxH: 14,
      },
      {
        id: 3,
        color: 'orange',
        label: 'Stale 2025 Event Cadence',
        comment:
          'All 3 homepage cards display "PAST EVENT" from Feb–Mar 2025, signaling inactivity to prospective partners.',
        x: 24,
        y: 62,
        targetX: 24,
        targetY: 56,
        boxW: 32,
        boxH: 26,
      },
      {
        id: 4,
        color: 'blue',
        label: 'Non-Unique Event Card Links',
        comment:
          'Every "View event information" link routes to /events rather than individual event detail pages or RSVP flows.',
        x: 72,
        y: 74,
        targetX: 72,
        targetY: 69,
        boxW: 32,
        boxH: 14,
      },
    ],
  },
  {
    figNumber: 'Fig. 4',
    sectionName: 'Volunteer Registration & Team Directory',
    route: 'https://inamigosfoundation.org.in/volunteer',
    identifiedIssue:
      'Page <title> falls back to default brand string, form mixes general volunteers with HR/social roles without clarifying time commitment or internship routing, and a 20+ name plain-text team list dominates below.',
    proposedSolution:
      'Split Volunteering vs Internships cleanly upfront, implement a 2-step guided application with explicit input types/autocomplete, and summarize leadership visually rather than listing raw HR rosters.',
    wireframeType: 'volunteer',
    callouts: [
      {
        id: 1,
        color: 'orange',
        label: 'Role & Commitment Ambiguity',
        comment:
          'Dropdown mixes Field Volunteering, Social Media, and Corporate Volunteering without stating hours, duration, or onboarding SLA.',
        x: 26,
        y: 34,
        targetX: 28,
        targetY: 40,
        boxW: 36,
        boxH: 18,
      },
      {
        id: 2,
        color: 'red',
        label: 'Missing Input Semantics & Title Fallback',
        comment:
          'Inputs for name, phone, and city omit explicit type="tel" / autocomplete attributes, and <title> omits "Volunteer".',
        x: 26,
        y: 60,
        targetX: 28,
        targetY: 54,
        boxW: 36,
        boxH: 18,
      },
      {
        id: 3,
        color: 'blue',
        label: 'Buried Internship & Campus Pathways',
        comment:
          'Student internships (/internships) sit inside a nested sub-menu under Get Involved instead of beside Volunteer options.',
        x: 72,
        y: 34,
        targetX: 70,
        targetY: 28,
        boxW: 34,
        boxH: 14,
      },
      {
        id: 4,
        color: 'green',
        label: 'Recommended 2-Step Onboarding Card',
        comment:
          'Track selector first (On-Ground / Remote / Internship), followed by 4 accessible fields and clear 48-hour HR response SLA.',
        x: 72,
        y: 72,
        targetX: 72,
        targetY: 64,
        boxW: 36,
        boxH: 22,
      },
    ],
  },
  {
    figNumber: 'Fig. 5',
    sectionName: 'Donation Flow & Governance Resource Vault',
    route: 'https://inamigosfoundation.org.in/donate & /resources/certificates',
    identifiedIssue:
      'Donation cause dropdown includes the broken "New — Serving Humanity" entry, Monthly giving displays a disabled placeholder notice, 80G tax clarity is absent near the CTA, and /resources/certificates reads "No certificates are currently available".',
    proposedSolution:
      'Remove draft fund options, show real rupee impact equivalents beside preset amounts, clarify 80G receipt delivery prior to payment, and host direct downloadable registration & annual report PDFs.',
    wireframeType: 'donate-resources',
    callouts: [
      {
        id: 1,
        color: 'red',
        label: 'Draft "New" Fund in Live Payment Selector',
        comment:
          'Donors opening the designation dropdown see "New — Serving Humanity", risking confusion during financial checkout.',
        x: 26,
        y: 28,
        targetX: 26,
        targetY: 23,
        boxW: 38,
        boxH: 14,
      },
      {
        id: 2,
        color: 'orange',
        label: 'Disabled Monthly Tab & Missing 80G Note',
        comment:
          'Monthly toggle shows "available soon" dead end, and ₹500–₹10,000 buttons lack impact examples or 80G receipt assurance.',
        x: 26,
        y: 56,
        targetX: 26,
        targetY: 48,
        boxW: 38,
        boxH: 20,
      },
      {
        id: 3,
        color: 'red',
        label: 'Empty Registration Certificates Page',
        comment:
          '/resources/certificates states "No certificates are currently available" despite 5 registrations advertised in footer.',
        x: 74,
        y: 38,
        targetX: 74,
        targetY: 34,
        boxW: 36,
        boxH: 24,
      },
      {
        id: 4,
        color: 'green',
        label: 'Direct Governance & 80G Assurance',
        comment:
          'Provide 1-click PDF previews for 80G/12A/CSR-1 certificates and display real impact equivalents per donation tier.',
        x: 74,
        y: 76,
        targetX: 74,
        targetY: 70,
        boxW: 36,
        boxH: 16,
      },
    ],
  },
  {
    figNumber: 'Fig. 6',
    sectionName: 'Contact Channels & Global Footer Architecture',
    route: 'https://inamigosfoundation.org.in/contact & Global Footer',
    identifiedIssue:
      'Three separate email addresses appear across the website (support@ on Contact, inamigosfoundation@gmail.com in Footer, Hr@ on Events), while the footer omits Privacy Policy, Governance, and FAQ links.',
    proposedSolution:
      'Standardize all public touchpoints on verified @inamigosfoundation.org.in addresses, add purpose-based contact routing, and include direct Governance, Privacy, and Report links in the footer.',
    wireframeType: 'contact-footer',
    callouts: [
      {
        id: 1,
        color: 'orange',
        label: 'Unrouted General Contact Form',
        comment:
          'Single generic message box treats CSR sponsors, media, and volunteers identically with no topic routing or SLA.',
        x: 24,
        y: 30,
        targetX: 25,
        targetY: 25,
        boxW: 38,
        boxH: 20,
      },
      {
        id: 2,
        color: 'red',
        label: 'Conflicting Email Domains (Gmail in Footer)',
        comment:
          'Contact page uses support@inamigosfoundation.org.in, Events uses Hr@, and Footer falls back to inamigosfoundation@gmail.com.',
        x: 26,
        y: 72,
        targetX: 24,
        targetY: 66,
        boxW: 36,
        boxH: 14,
      },
      {
        id: 3,
        color: 'blue',
        label: 'Missing Compliance Links in Footer',
        comment:
          'Footer splits "Useful Links" & "Pages" inconsistently and omits Privacy Policy, Governance, Annual Reports, and FAQ.',
        x: 72,
        y: 70,
        targetX: 72,
        targetY: 64,
        boxW: 38,
        boxH: 22,
      },
      {
        id: 4,
        color: 'green',
        label: 'Unified Institutional Contact Hub',
        comment:
          'Route inquiries by purpose to official @inamigosfoundation.org.in addresses and surface full governance links in footer.',
        x: 74,
        y: 28,
        targetX: 74,
        targetY: 24,
        boxW: 36,
        boxH: 16,
      },
    ],
  },
];

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'AUD-01',
    areaNumber: '01',
    areaName: 'Homepage & Hero Section',
    screenshotRef: 'Fig. 1',
    route: '/',
    issueObserved:
      'Hero opens on slide 1 of a 5-slide carousel highlighting a single project ("Project Bachpanshala") with one CTA ("Explore Bachpanshala") rather than presenting the foundation’s unified identity and core actions.',
    category: 'UX',
    whyItMatters:
      'First-time visitors, CSR evaluators, and donors typically form trust within 5 seconds. Leading with one sub-programme obscures InAmigos Foundation’s multi-cause scope and hides Volunteer/Donate entry points.',
    suggestedImprovement:
      'Replace the auto-advancing project carousel with a clear organizational mission headline, sub-headline covering pan-India impact, and two balanced CTAs: "Support a Cause" and "Become a Volunteer".',
    priority: 'High',
    visualRedesignRec:
      'Split editorial hero pairing authentic documentary learning imagery with a deep navy/off-white statement block and inline Section 8 / 80G / CSR-1 credential ribbon.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-02',
    areaNumber: '02',
    areaName: 'Navigation & Information Architecture',
    screenshotRef: 'Fig. 1 & Fig. 2',
    route: 'Global Header',
    issueObserved:
      'Desktop and mobile navigation duplicate 30+ sub-links across 6 triggers, including nested dropdowns ("Intern With Us") and a live link to "/causes/new" ("New").',
    category: 'Navigation',
    whyItMatters:
      'Excessive menu depth increases cognitive load (Hick’s Law), complicates keyboard navigation, and forces mobile users through multi-level accordions to find internships or reports.',
    suggestedImprovement:
      'Streamline top-level navigation to 5 concise categories (About, Programmes, Get Involved, Impact & Reports, Contact) plus 1 primary Donate CTA, and remove draft routes.',
    priority: 'High',
    visualRedesignRec:
      'Single-row header with flat 4–6 link panels per dropdown, clear visual separation between Field Volunteering and Internships, and zero nested sub-menus.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-03',
    areaNumber: '03',
    areaName: 'About Us Section',
    screenshotRef: 'Fig. 1 & Fig. 2',
    route: '/about · /our-story · /milestones',
    issueObserved:
      'Mission, Founding Story (23 Sept 2020, Bilaspur), Milestones, and Governance are fragmented across 6 separate sub-pages with overlapping copy ("Founded on September 23, 2020, by Mr. Govind Shukla...") and a "7 programmes" claim.',
    category: 'Content',
    whyItMatters:
      'Stakeholders reviewing NGO credibility jump repeatedly across pages only to read near-identical paragraphs while encountering a programme count mismatch.',
    suggestedImprovement:
      'Consolidate "/about" and "/our-story" into a cohesive institutional overview with an embedded timeline, leadership summary, and unified "6 Core Programmes" taxonomy.',
    priority: 'Medium',
    visualRedesignRec:
      'Editorial narrative column paired with a structured Founder & Governance profile band and verified registration facts.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-04',
    areaNumber: '04',
    areaName: 'Programmes & Initiatives',
    screenshotRef: 'Fig. 2',
    route: '/causes & /causes/new',
    issueObserved:
      'Production navigation and /causes expose a 7th route "/causes/new" titled "New — Serving Humanity" containing unedited placeholder copy ("Testintggg") and "20,000+ Meal and Shelter Support New", while homepage Our Work displays 01–06 and uses Unsplash stock photos.',
    category: 'Content',
    whyItMatters:
      'Visible test copy ("Testintggg") and stock photography on a live NGO domain directly damage institutional professionalism and donor confidence.',
    suggestedImprovement:
      'Immediately unpublish or redirect /causes/new, synchronize cause count copy to 6 active programmes, and gradually replace Unsplash photos with verified field photography.',
    priority: 'Critical',
    visualRedesignRec:
      '6-card balanced Bento/Grid showcasing Sewa, BachpanShala, Jeev, Udaan, Prakriti, and Vikas with authentic imagery, beneficiary focus, and direct Donate/Volunteer actions.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-05',
    areaNumber: '05',
    areaName: 'Impact Statistics & Credibility',
    screenshotRef: 'Fig. 3',
    route: '/ (Our Collective Reach) & /blog',
    issueObserved:
      'Impact metrics initialize in HTML as "0" inside opacity:0 scroll-reveal elements ("Active Volunteers: 200", "Lives Impacted: 50,000+"), while the adjacent Project Vikas blog cites "100,000+ interns engaged, 30,000+ onboarded" without explanatory definitions.',
    category: 'Performance',
    whyItMatters:
      'Zeroed SSR numbers and invisible opacity:0 blocks penalize visitors on slow networks or reduced-motion settings; unreconciled volunteer vs intern numbers invite skepticism during CSR due diligence.',
    suggestedImprovement:
      'Render final numbers directly in SSR DOM (animate progressively only when motion is allowed), and present separate clearly labeled cards for Active Field Volunteers vs Cumulative Vikas Interns (with timeframe years).',
    priority: 'Critical',
    visualRedesignRec:
      'High-contrast tabular Impact Dashboard pairing real metrics with units, reporting period (2020–2026), and a "How We Measure" footnote.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-06',
    areaNumber: '06',
    areaName: 'Events & Activities',
    screenshotRef: 'Fig. 3',
    route: '/#events & /events',
    issueObserved:
      'All three featured homepage events are marked "PAST EVENT" from February–March 2025, every "View event information" button links to the generic /events index rather than specific event pages, and /events introduces a third contact email (Hr@inamigosfoundation.org.in).',
    category: 'UX',
    whyItMatters:
      'Displaying exclusively year-old past events with non-specific links makes community momentum appear stalled and frustrates users clicking to read a specific event.',
    suggestedImprovement:
      'Add an "Upcoming / Recent Drives" toggle, create dedicated anchor/detail views per event, archive older campaigns cleanly, and unify event contact under the official volunteer/events inbox.',
    priority: 'Medium',
    visualRedesignRec:
      'Structured Event Cards with clear Date badge, Location/Online tag, concise summary, and direct RSVP or Post-Event Impact Summary links.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-07',
    areaNumber: '07',
    areaName: 'Volunteer Registration Journey',
    screenshotRef: 'Fig. 4',
    route: '/volunteer & /internships',
    issueObserved:
      'The /volunteer page falls back to the generic home <title>, combines diverse roles in one dropdown without clarifying hours or remote options, omits explicit phone/autocomplete attributes, separates /internships into a nested nav item, and appends a lengthy plain-text 20+ person HR roster.',
    category: 'UX',
    whyItMatters:
      'Applicants cannot quickly distinguish unpaid local volunteering from structured Project Vikas internships or know what happens after clicking Submit.',
    suggestedImprovement:
      'Introduce a 2-step Track Selector (On-Ground Volunteer / Remote Volunteer / Internship), set clear expectations (hours, certificate, 48h HR response), add semantic HTML input types, and condense the HR roster into a clean leadership overview.',
    priority: 'High',
    visualRedesignRec:
      'Progressive 2-step Volunteer Intake panel with track cards on Step 1, 4 frictionless fields on Step 2, and a visible onboarding timeline.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-08',
    areaNumber: '08',
    areaName: 'Donation & Engagement CTAs',
    screenshotRef: 'Fig. 5',
    route: '/donate',
    issueObserved:
      'The cause designation dropdown exposes the placeholder "New — Serving Humanity" cause, the "Monthly" tab is a non-functional "available soon" notice, and preset ₹500–₹10,000 buttons lack impact context or 80G tax receipt guidance.',
    category: 'UI',
    whyItMatters:
      'Financial conversion demands maximum clarity and confidence. Seeing a broken option ("New") or dead-end "Monthly" button right above payment submission creates hesitation.',
    suggestedImprovement:
      'Remove "New" immediately, hide or gracefully badge upcoming Monthly giving outside the primary toggle, display concrete rupee impact examples (e.g., ₹1,000 = learning kits for 4 children), and highlight instant 80G receipt issuance.',
    priority: 'Critical',
    visualRedesignRec:
      'Focused two-column Donation Card pairing Fund & Amount selection with live impact equivalence and a trust/80G verification panel.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-09',
    areaNumber: '09',
    areaName: 'Contact Section',
    screenshotRef: 'Fig. 6',
    route: '/contact & Homepage Contact',
    issueObserved:
      'Contact page uses support@inamigosfoundation.org.in while the global footer lists inamigosfoundation@gmail.com and /events lists Hr@inamigosfoundation.org.in. The form lacks enquiry categorization or response-time expectations.',
    category: 'Content',
    whyItMatters:
      'Corporate CSR teams and institutional donors view Gmail addresses in footers and inconsistent contact emails as governance red flags.',
    suggestedImprovement:
      'Standardize all public channels on @inamigosfoundation.org.in, add a Purpose selector (CSR, Volunteering, Donations, Media), and display office hours alongside the Bilaspur HQ address.',
    priority: 'High',
    visualRedesignRec:
      'Clean two-column Contact Hub with department-specific email cards, expected reply SLA (24–48 hrs), and categorized inquiry form.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-10',
    areaNumber: '10',
    areaName: 'Footer & Governance Information',
    screenshotRef: 'Fig. 5 & Fig. 6',
    route: 'Global Footer & /resources/*',
    issueObserved:
      '/resources/certificates displays "No certificates are currently available", Annual and Financial Reports require manual request forms instead of direct PDF downloads, and the global footer omits Privacy Policy, Governance, and FAQ links.',
    category: 'Accessibility',
    whyItMatters:
      'Institutional transparency is the cornerstone of NGO credibility. Gated reports and an empty Certificates page undermine the 5 credentials listed in the footer.',
    suggestedImprovement:
      'Upload verified Section 8, 80G, 12A, CSR-1, and ISO certificates for direct view/download, offer open PDF Annual Reports, and include Privacy Policy, Governance, and FAQ in the footer.',
    priority: 'High',
    visualRedesignRec:
      'Structured 4-column Institutional Footer (Mission & Official Contact, Programmes, Quick Links, Governance & Policies) paired with a 1-click Document Vault.',
    verification: 'Verified on Live Site',
  },
  {
    id: 'AUD-11',
    areaNumber: '10B',
    areaName: 'Runtime Accessibility & Core Web Vitals',
    screenshotRef: 'Requires Browser Audit',
    route: 'Site-wide (Desktop & Mobile)',
    issueObserved:
      'While a "Skip to content" link is present in DOM, computed color contrast ratios, focus-visible outlines, keyboard trapping in nested dropdowns, image payload weights (w=3840 Unsplash requests), and LCP/CLS scores require live browser measurement.',
    category: 'Accessibility',
    whyItMatters:
      'Static HTML inspection alone cannot confirm WCAG 2.1 AA contrast compliance or screen-reader navigation across interactive client components.',
    suggestedImprovement:
      'Run automated Lighthouse & axe-core audits across /, /volunteer, and /donate, cap hero/card image transforms at realistic display widths (1200–1600px), and test full keyboard-only traversal.',
    priority: 'Medium',
    visualRedesignRec:
      'Audit checklist integrated into Phase 2 QA gates before deploying redesigned components.',
    verification: 'Requires Live Browser Testing',
  },
];

export const PRIORITY_MATRIX: MatrixRow[] = [
  {
    id: 'P1',
    initiative: 'Remove/unpublish live "/causes/new" ("Testintggg") from nav, /causes & /donate',
    area: 'Programmes & Donation',
    priority: 'Critical',
    impact: 'High',
    effort: 'Low',
    phase: 'Phase 1',
  },
  {
    id: 'P2',
    initiative: 'Render Impact Metrics directly in SSR without opacity:0 / zero-flash & reconcile figures',
    area: 'Impact & Performance',
    priority: 'Critical',
    impact: 'High',
    effort: 'Low',
    phase: 'Phase 1',
  },
  {
    id: 'P3',
    initiative: 'Standardize all emails to @inamigosfoundation.org.in (replace footer Gmail)',
    area: 'Contact & Trust',
    priority: 'High',
    impact: 'High',
    effort: 'Low',
    phase: 'Phase 1',
  },
  {
    id: 'P4',
    initiative: 'Publish actual registration PDFs on /resources/certificates & add footer Governance/Privacy links',
    area: 'Governance & Footer',
    priority: 'High',
    impact: 'High',
    effort: 'Low',
    phase: 'Phase 2',
  },
  {
    id: 'P5',
    initiative: 'Redesign Hero with mission clarity, dual CTAs (Donate + Volunteer) & credential bar',
    area: 'Homepage & Hero',
    priority: 'High',
    impact: 'High',
    effort: 'Medium',
    phase: 'Phase 2',
  },
  {
    id: 'P6',
    initiative: 'Simplify 30+ link nested navigation into 5 flat top-level categories',
    area: 'Navigation & IA',
    priority: 'High',
    impact: 'High',
    effort: 'Medium',
    phase: 'Phase 2',
  },
  {
    id: 'P7',
    initiative: 'Build 2-step Volunteer vs Internship onboarding flow with accessible input attributes',
    area: 'Volunteer Journey',
    priority: 'High',
    impact: 'High',
    effort: 'Medium',
    phase: 'Phase 2',
  },
  {
    id: 'P8',
    initiative: 'Enhance /donate with rupee impact equivalents, 80G assurance & remove disabled Monthly dead-end',
    area: 'Donation Funnel',
    priority: 'Critical',
    impact: 'High',
    effort: 'Medium',
    phase: 'Phase 2',
  },
  {
    id: 'P9',
    initiative: 'Replace Unsplash stock images with authentic InAmigos field photography & optimize sizing',
    area: 'Media & Authenticity',
    priority: 'Medium',
    impact: 'Medium',
    effort: 'Medium',
    phase: 'Phase 2',
  },
  {
    id: 'P10',
    initiative: 'Upgrade Events hub with Upcoming/Past filters, unique event URLs & calendar exports',
    area: 'Events & Activities',
    priority: 'Medium',
    impact: 'Medium',
    effort: 'Medium',
    phase: 'Phase 3',
  },
  {
    id: 'P11',
    initiative: 'Launch interactive Impact Dashboard with annual audit breakdown & live Lighthouse/WCAG CI checks',
    area: 'Impact & Accessibility',
    priority: 'Medium',
    impact: 'High',
    effort: 'High',
    phase: 'Phase 3',
  },
  {
    id: 'P12',
    initiative: 'Consolidate About / Our Story / Milestones into unified narrative & concise team spotlight',
    area: 'About Us',
    priority: 'Low',
    impact: 'Medium',
    effort: 'Low',
    phase: 'Phase 3',
  },
];

export const ROADMAP_PHASES: {
  phase: string;
  timeline: string;
  theme: string;
  items: RoadmapItem[];
}[] = [
  {
    phase: 'Phase 1: Quick Wins',
    timeline: 'Days 1 – 14',
    theme: 'Eliminate production defects, fix email & metric inconsistencies, and remove accessibility blockers.',
    items: [
      {
        title: 'Unpublish /causes/new Draft Route',
        area: 'Programmes & Donate',
        action: 'Remove "New / Testintggg" from navigation, /causes, and /donate selector; align homepage copy to "6 core programmes".',
        expectedBenefit: 'Immediately removes embarrassing placeholder text from donor and CSR evaluation journeys.',
      },
      {
        title: 'Unify Institutional Email Addresses',
        area: 'Footer & Contact',
        action: 'Replace footer inamigosfoundation@gmail.com and /events Hr@ mismatch with consistent @inamigosfoundation.org.in routing.',
        expectedBenefit: 'Builds immediate organizational credibility for Section 8 / CSR-1 partners.',
      },
      {
        title: 'Fix SSR Zero Counters & Reduced Motion',
        area: 'Homepage Impact',
        action: 'Render real figures in initial HTML instead of "0" inside opacity:0 containers; honor prefers-reduced-motion.',
        expectedBenefit: 'Ensures all visitors—including slow mobile networks and screen-reader users—see impact proof immediately.',
      },
      {
        title: 'Fix /volunteer Page Title & Input Semantics',
        area: 'Volunteer Form',
        action: 'Set descriptive <title> ("Volunteer With Us · InAmigos Foundation") and add type="tel" and autocomplete attributes.',
        expectedBenefit: 'Improves browser autofill speed on mobile and clarity in search/tab switching.',
      },
    ],
  },
  {
    phase: 'Phase 2: Design & Usability Improvements',
    timeline: 'Weeks 3 – 6',
    theme: 'Restructure navigation, hero conversion paths, volunteer/donor journeys, and governance transparency.',
    items: [
      {
        title: 'Hero Redesign with Dual CTAs & Trust Ribbon',
        area: 'Homepage Hero',
        action: 'Replace project-only carousel with unified mission positioning, "Support a Cause" + "Become a Volunteer" actions, and credential strip.',
        expectedBenefit: 'Clarifies InAmigos Foundation’s pan-India mission within 5 seconds and doubles clear conversion pathways.',
      },
      {
        title: '5-Group Flat Navigation & Governance Footer',
        area: 'Information Architecture',
        action: 'Trim 30+ nested dropdown links into 5 clear groups; add Privacy Policy, Governance, and Reports links to footer.',
        expectedBenefit: 'Reduces menu overwhelm on desktop and mobile while making compliance policies 1-click reachable.',
      },
      {
        title: 'Direct PDF Certificates & Open Reports',
        area: 'Resource Centre',
        action: 'Populate /resources/certificates with verified Section 8, 80G, 12A, and CSR-1 PDFs; provide open annual report downloads.',
        expectedBenefit: 'Removes manual request friction for corporate CSR due diligence teams.',
      },
      {
        title: '2-Step Volunteer & Internship Guided Flow',
        area: 'Get Involved',
        action: 'Let applicants choose On-Ground, Remote, or Internship first, preview commitment/certificates, then submit concise details.',
        expectedBenefit: 'Reduces form drop-off and filters applicants cleanly for the HR team.',
      },
    ],
  },
  {
    phase: 'Phase 3: Advanced Improvements',
    timeline: 'Months 2 – 4',
    theme: 'Deepen transparency, field storytelling, event discovery, and automated QA governance.',
    items: [
      {
        title: 'Audited Interactive Impact Dashboard',
        area: 'Credibility & CSR',
        action: 'Separate active volunteers (200+), cumulative Vikas interns (30,000+), and beneficiaries (50,000+) with yearly breakdowns.',
        expectedBenefit: 'Resolves metric ambiguity and equips institutional partners with verifiable impact context.',
      },
      {
        title: 'Authentic Field Photography & Media Optimization',
        area: 'Visual Identity & Speed',
        action: 'Replace Unsplash stock imagery across Our Work and Gallery with tagged Bilaspur/pan-India field photography sized appropriately.',
        expectedBenefit: 'Strengthens emotional authenticity while cutting unnecessary 3840px image payloads.',
      },
      {
        title: 'Upcoming/Past Events Hub & Recurring Giving',
        area: 'Events & Donate',
        action: 'Launch dedicated event detail pages with RSVP/ICS export, and activate recurring UPI/card monthly giving when payment gateway is ready.',
        expectedBenefit: 'Re-establishes active community momentum and enables predictable recurring donor support.',
      },
      {
        title: 'Live Lighthouse & WCAG 2.1 AA Testing Gate',
        area: 'Accessibility & QA',
        action: 'Execute automated axe-core, keyboard navigation, and mobile 4G Core Web Vitals testing across every template.',
        expectedBenefit: 'Provides verifiable accessibility compliance and consistently fast mobile performance.',
      },
    ],
  },
];

export const EXPECTED_BENEFITS = [
  {
    pillar: 'First-Impression Clarity',
    baseline: 'Visitors currently land on a single-project carousel ("Project Bachpanshala") inside a 30+ link dropdown menu.',
    projectedOutcome:
      'Unified organizational framing + dual CTAs clarify all 6 causes and primary actions immediately upon arrival (to be validated via post-launch scroll & bounce tracking).',
  },
  {
    pillar: 'Donor & CSR Institutional Trust',
    baseline: 'Live "Testintggg" route, empty Certificates page, gated reports, and Gmail footer create avoidable friction.',
    projectedOutcome:
      'Removing draft copy, publishing direct 80G/12A/CSR-1 PDFs, and unifying @inamigosfoundation.org.in emails establish audit-ready credibility.',
  },
  {
    pillar: 'Volunteer & Intern Conversion',
    baseline: 'Single 6-field form conflates general volunteering and internships with unclear expectations and hidden internship routes.',
    projectedOutcome:
      'Role-first 2-step intake sets clear expectations upfront, helping applicants self-select accurately and reducing HR screening effort.',
  },
  {
    pillar: 'Accessibility & Mobile Usability',
    baseline: 'Zeroed SSR numbers inside opacity:0 blocks, nested mobile drawers, and unverified runtime contrast.',
    projectedOutcome:
      'Static SSR content availability, flat mobile menus, 44px touch targets, and formal WCAG 2.1 AA testing widen inclusive community participation.',
  },
];
