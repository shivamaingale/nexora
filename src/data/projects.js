export const PROJECT_CATEGORIES = [
  'All',
  'Web Development',
  'Mobile Applications',
  'Software',
  'UI/UX Design',
];

export const PROJECTS = [
  {
    slug: 'finledger-treasury-platform',
    title: 'FinLedger Treasury Platform',
    industry: 'Financial Services',
    category: 'Software',
    year: '2026',
    client: 'Sample Enterprise Case Study',
    image: '/images/project-fintech.jpg',
    imageAlt: 'FinLedger financial treasury analytics dashboard displayed on a laptop',
    summary:
      'A multi-currency cash flow monitoring and automated reconciliation platform built for mid-market finance teams.',
    overview:
      'This illustrative portfolio project demonstrates how NEXORA architects secure internal financial software. FinLedger consolidates bank feeds, approval workflows, and variance reporting into one disciplined executive workspace.',
    challenge:
      'Finance teams relied on disconnected spreadsheet exports across regional accounts, causing slow month-end closes and limited visibility into real-time liquidity.',
    solution:
      'We modeled a modular backend API with role-based permissions, automated ingestion checks, and an accessible React analytics dashboard featuring clear exception queues and exportable audit logs.',
    deliverables: [
      'System architecture & data schema design',
      'REST APIs with audit logging and RBAC',
      'Executive cash-flow & variance dashboard',
      'Automated QA test suite & cloud deployment blueprint',
    ],
    outcomes: [
      { label: 'Workflow Focus', value: 'Single Source', note: 'Unified multi-account reporting' },
      { label: 'Close Efficiency', value: 'Illustrative', note: 'Designed to reduce manual CSV work' },
      { label: 'Access Control', value: 'Role-Based', note: 'Granular finance approval tiers' },
    ],
    stack: ['React', 'Node.js', 'MySQL', 'AWS', 'Tailwind CSS'],
  },
  {
    slug: 'meridian-logistics-suite',
    title: 'Meridian Logistics Suite',
    industry: 'Supply Chain & Logistics',
    category: 'Software',
    year: '2026',
    client: 'Sample Enterprise Case Study',
    image: '/images/project-logistics.jpg',
    imageAlt: 'Meridian logistics map and fleet operations interface on a studio monitor',
    summary:
      'Real-time dispatch visibility, route exception alerts, and warehouse coordination software for regional carriers.',
    overview:
      'Meridian is a sample portfolio concept showcasing operational software design for high-volume dispatch teams. The interface surfaces delayed shipments, vehicle capacity, and hub bottlenecks cleanly without visual clutter.',
    challenge:
      'Dispatchers juggled phone updates, separate carrier portals, and manual manifests, making it hard to spot cascading delivery delays early.',
    solution:
      'A unified web operations console pairs live status timelines with automated exception notifications, structured handover logs, and printable route summaries.',
    deliverables: [
      'Dispatch console UX research & wireframing',
      'Event-driven shipment status architecture',
      'Interactive route monitoring & alert dashboard',
      'Carrier integration adapter specifications',
    ],
    outcomes: [
      { label: 'Visibility', value: 'End-to-End', note: 'Consolidated warehouse-to-door tracking' },
      { label: 'Alerts', value: 'Proactive', note: 'Rule-based delay escalation' },
      { label: 'Interface', value: 'High-Clarity', note: 'Built for multi-monitor operations' },
    ],
    stack: ['React', 'Python', 'MongoDB', 'AWS', 'JavaScript'],
  },
  {
    slug: 'carepulse-telehealth-app',
    title: 'CarePulse Telehealth App',
    industry: 'Healthcare & Wellness',
    category: 'Mobile Applications',
    year: '2025',
    client: 'Sample Product Concept',
    image: '/images/project-health.jpg',
    imageAlt: 'CarePulse mobile healthcare application displayed on two smartphones',
    summary:
      'A cross-platform patient companion app for appointment scheduling, consultation prep, and secure care summaries.',
    overview:
      'CarePulse illustrates our mobile engineering approach for regulated, high-trust consumer experiences. Every screen prioritizes legible typography, generous touch targets, and calm, reassuring visual hierarchy.',
    challenge:
      'Patients often abandoned mobile booking flows due to dense medical forms, unclear wait times, and fragmented post-visit instructions.',
    solution:
      'We simplified booking into three guided steps, added clear reminder states and offline-accessible appointment summaries, and designed a structured clinician follow-up view.',
    deliverables: [
      'Patient journey mapping & accessibility review',
      'Cross-platform mobile UI component library',
      'Three-step appointment scheduling flow',
      'Secure backend sync & reminder specification',
    ],
    outcomes: [
      { label: 'Accessibility', value: 'WCAG AA', note: 'Generous type & touch targets' },
      { label: 'Booking Flow', value: '3 Steps', note: 'Streamlined patient onboarding' },
      { label: 'Platform', value: 'Cross-Platform', note: 'Shared Android & iOS codebase' },
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'MySQL', 'AWS'],
  },
  {
    slug: 'kestrel-headless-commerce',
    title: 'Kestrel Headless Commerce',
    industry: 'Retail & E-Commerce',
    category: 'Web Development',
    year: '2026',
    client: 'Sample Commerce Concept',
    image: '/images/project-commerce.jpg',
    imageAlt: 'Kestrel modern e-commerce web storefront on laptop and tablet',
    summary:
      'A responsive, performance-tuned digital storefront and editorial merchandising platform for a modern retail brand.',
    overview:
      'Kestrel showcases NEXORA’s web development discipline: crisp product merchandising, rapid client-side filtering, accessible checkout patterns, and structured content blocks built for fast editorial updates.',
    challenge:
      'Traditional monolithic themes slowed page loads on mobile networks and restricted how merchandising teams launched seasonal product stories.',
    solution:
      'We engineered a decoupled React storefront with optimized media loading, modular campaign sections, clean category navigation, and responsive layouts tested from phone to widescreen.',
    deliverables: [
      'Responsive storefront design & architecture',
      'Reusable merchandising & catalog components',
      'Fast category filtering & product quick-view',
      'SEO-friendly URLs & metadata architecture',
    ],
    outcomes: [
      { label: 'Layout', value: 'Mobile-First', note: 'Zero horizontal scroll across sizes' },
      { label: 'Architecture', value: 'Headless', note: 'Independent frontend & CMS updates' },
      { label: 'Performance', value: 'Optimized', note: 'Lightweight asset & bundle strategy' },
    ],
    stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'MongoDB'],
  },
  {
    slug: 'workgrid-operations-hub',
    title: 'WorkGrid Operations Hub',
    industry: 'B2B SaaS & Productivity',
    category: 'UI/UX Design',
    year: '2025',
    client: 'Sample Design System Case Study',
    image: '/images/project-saas.jpg',
    imageAlt: 'WorkGrid SaaS team operations workspace interface shown on a laptop',
    summary:
      'A complete UX overhaul and scalable design system for a distributed team planning and approvals workspace.',
    overview:
      'WorkGrid demonstrates our UI/UX design rigor across dense SaaS software. We streamlined multi-team calendars, project handoffs, and resource summaries into a cohesive visual language with documented design tokens.',
    challenge:
      'Rapid feature additions left users facing inconsistent modals, crowded toolbars, and steep onboarding time for new managers.',
    solution:
      'We conducted workflow audits, consolidated navigation into predictable patterns, defined spacing and contrast tokens, and delivered interactive prototypes validated prior to engineering implementation.',
    deliverables: [
      'UX heuristic audit & task-flow redesign',
      'Interactive high-fidelity prototypes',
      'Tokenized UI kit (colors, type, spacing)',
      'Component accessibility & state specifications',
    ],
    outcomes: [
      { label: 'Consistency', value: 'Tokenized', note: 'Shared color & typography system' },
      { label: 'Navigation', value: 'Simplified', note: 'Unified workspace structure' },
      { label: 'Handoff', value: 'Dev-Ready', note: 'Clear responsive & state specs' },
    ],
    stack: ['UI/UX Design', 'React', 'CSS3', 'HTML5', 'WCAG AA'],
  },
  {
    slug: 'verda-energy-analytics',
    title: 'Verda Grid Analytics',
    industry: 'Clean Energy & Utilities',
    category: 'Web Development',
    year: '2026',
    client: 'Sample Cloud & Web Case Study',
    image: '/images/project-energy.svg',
    imageAlt: 'Verda renewable energy cloud analytics dashboard on a studio monitor',
    summary:
      'A cloud-backed web portal tracking distributed solar generation, maintenance alerts, and carbon offset reporting.',
    overview:
      'Verda combines resilient cloud ingestion concepts with crisp web data visualization. Built as an illustrative portfolio case, it highlights how complex environmental telemetry becomes actionable for facility managers.',
    challenge:
      'Facility operators needed one straightforward portal to review output trends across dozens of sites without parsing raw CSV exports.',
    solution:
      'A structured web platform pairs time-series ingestion patterns with clean area comparisons, maintenance status lists, and downloadable stakeholder summaries.',
    deliverables: [
      'Cloud ingestion architecture blueprint',
      'Responsive web analytics application',
      'Alert threshold & reporting interface',
      'Role-scoped multi-site facility selector',
    ],
    outcomes: [
      { label: 'Architecture', value: 'Cloud-Ready', note: 'Scalable AWS ingestion design' },
      { label: 'Clarity', value: 'Executive', note: 'Distraction-free chart hierarchy' },
      { label: 'Scope', value: 'Multi-Site', note: 'Filterable regional portfolio view' },
    ],
    stack: ['React', 'Python', 'AWS', 'MySQL', 'Java'],
  },
];
