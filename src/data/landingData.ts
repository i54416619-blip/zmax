export interface PortfolioBuild {
  id: string;
  index: string;
  year: string;
  sector: string;
  title: string;
  deliverable: string;
  turnaround: string;
  outcome: string;
  url: string;
  palette: [string, string, string];
  summary: string;
  highlights: string[];
}

export interface PricingTier {
  id: string;
  index: string;
  name: string;
  price: string;
  cadence: string;
  popular?: boolean;
  summary: string;
  features: string[];
  ctaLabel: string;
  planValue: string;
}

export interface ProcessStep {
  index: string;
  phase: string;
  title: string;
  description: string;
}

export const PLAN_OPTIONS = [
  {
    value: 'Starter Landing Page — ₹999',
    label: '01 / Starter Landing Page — ₹999',
  },
  {
    value: 'Business Pro Website — ₹2,999',
    label: '02 / Business Pro Website — ₹2,999 (Most Requested)',
  },
  {
    value: 'Custom / SaaS Web App',
    label: '03 / Custom / SaaS Web App — Custom Quote',
  },
] as const;

export const STUDIO_WHATSAPP_NUMBER =
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210').replace(/[^\d]/g, '');

export function buildWhatsAppLeadUrl({
  name,
  phone,
  websiteType,
  notes,
}: {
  name: string;
  phone: string;
  websiteType: string;
  notes?: string;
}): string {
  const lines = [
    '*New Project Brief — zmax*',
    '',
    `*Name:* ${name}`,
    `*WhatsApp / Phone:* ${phone}`,
    `*Selected Tier:* ${websiteType}`,
  ];
  if (notes && notes.trim()) {
    lines.push(`*Brief Notes:* ${notes.trim()}`);
  }
  lines.push('', 'Routed via zmax.studio');

  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const TICKER_ITEMS = [
  '48-HOUR TURNAROUND',
  'CUSTOM REACT & NEXT.JS',
  'DIRECT WHATSAPP ROUTING',
  '99+ LIGHTHOUSE PERFORMANCE',
  'STARTER PACKAGES FROM ₹999',
  'ZERO TEMPLATE BLOAT',
] as const;

export const RECENT_BUILDS: PortfolioBuild[] = [
  {
    id: 'apex-dental',
    index: '01',
    year: '2026',
    sector: 'Healthcare · Local',
    title: 'Apex Dental Care',
    deliverable: 'Editorial Booking Flagship',
    turnaround: '48 Hours',
    outcome: '+64% WhatsApp Bookings',
    url: 'apexdental.in',
    palette: ['#141413', '#F3EFE6', '#FF3B00'],
    summary:
      'Replaced a slow brochure site with a tactile, mobile-first appointment experience featuring treatment transparency and one-tap WhatsApp triage.',
    highlights: [
      'Sub-second mobile load over 4G',
      'Direct WhatsApp slot pre-fill',
      'Local schema & Google Maps integration',
    ],
  },
  {
    id: 'pulseflow',
    index: '02',
    year: '2026',
    sector: 'B2B FinTech · SaaS',
    title: 'PulseFlow Analytics',
    deliverable: 'Product Launch & Demo Engine',
    turnaround: '72 Hours',
    outcome: '3.2x Demo Conversion',
    url: 'pulseflow.io',
    palette: ['#0E1015', '#E8E4DC', '#3B82F6'],
    summary:
      'High-contrast editorial SaaS flagship engineered around interactive revenue reconciliation previews and frictionless founder-led demo routing.',
    highlights: [
      'Interactive pricing & ROI matrix',
      'CRM-ready lead capture pipeline',
      'Custom typographic motion system',
    ],
  },
  {
    id: 'kanso-roasters',
    index: '03',
    year: '2026',
    sector: 'D2C · Specialty Coffee',
    title: 'Kanso Coffee Roasters',
    deliverable: 'Editorial Storefront & Catalog',
    turnaround: '96 Hours',
    outcome: '₹4.8L First-Month Orders',
    url: 'kansoroasters.com',
    palette: ['#191512', '#F5EFE6', '#D97706'],
    summary:
      'Magazine-inspired D2C coffee catalog with grind/weight variant switching, instant UPI checkout, and automated WhatsApp order dispatches.',
    highlights: [
      'Zero-reload variant & cart drawer',
      'WhatsApp order confirmation flow',
      'Editorial origin storytelling',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    index: '01',
    name: 'Starter',
    price: '₹999',
    cadence: 'ONE-TIME',
    summary: 'For founders & local businesses needing a sharp, high-converting single-page launch.',
    features: [
      'Bespoke single-page responsive build',
      'Mobile-first viewport engineering',
      'Direct WhatsApp lead routing',
      '48-hour guaranteed delivery',
    ],
    ctaLabel: 'Select Starter — ₹999',
    planValue: 'Starter Landing Page — ₹999',
  },
  {
    id: 'business-pro',
    index: '02',
    name: 'Business Pro',
    price: '₹2,999',
    cadence: 'ONE-TIME',
    popular: true,
    summary: 'For growing brands ready for multi-page architecture, SEO depth, and custom motion.',
    features: [
      'Multi-page Next.js architecture',
      'Custom editorial UI & micro-interactions',
      'Technical SEO & OpenGraph setup',
      'Structured lead capture & domain launch',
    ],
    ctaLabel: 'Select Business Pro — ₹2,999',
    planValue: 'Business Pro Website — ₹2,999',
  },
  {
    id: 'custom-saas',
    index: '03',
    name: 'Custom / SaaS',
    price: 'Custom',
    cadence: 'SCOPED',
    summary: 'For SaaS teams & D2C brands requiring full web apps, catalogs, or API integrations.',
    features: [
      'Full-stack React / Next.js web apps',
      'Booking engines & product catalogs',
      'Custom scroll & editorial choreography',
      'CRM, Razorpay / Stripe & WhatsApp APIs',
    ],
    ctaLabel: 'Request Custom Scope',
    planValue: 'Custom / SaaS Web App',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    phase: 'INTAKE · 05 MIN',
    title: 'Share Your Brief',
    description:
      'Send your business name, offer, and WhatsApp number below. No hour-long discovery calls.',
  },
  {
    index: '02',
    phase: 'CRAFT · 48 HRS',
    title: 'Design & Engineer',
    description:
      'We compose your custom layout, typography, and responsive code—no recycled templates.',
  },
  {
    index: '03',
    phase: 'LAUNCH · DAY 02',
    title: 'Review & Go Live',
    description:
      'Inspect the staging link on your phone, request final polish, and launch with live WhatsApp leads.',
  },
];
