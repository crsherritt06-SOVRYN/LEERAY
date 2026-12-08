import { 
  ShieldCheck, Clock, Award, 
  Zap, Search, Calendar, 
  Sparkles, ShieldPlus, MapPin, Star, User
} from 'lucide-react';
import { 
  PestAntIcon,
  TermiteIcon, 
  MouseIcon, 
  SpiderIcon, 
  MosquitoIcon,
  RoachIcon
} from '@/components/ui/PestIcons';

export const REVIEWS = [
  { text: "Best pest control service I've ever used. Professional and thorough!", author: 'Sarah J.' },
  { text: 'They arrived same-day and completely eliminated our ant problem. Incredible!', author: 'Marcus T.' },
  { text: 'Honest pricing, no hidden fees. I recommend TexBest Pest to everyone I know.', author: 'Lisa R.' },
  { text: 'Our roach problem was gone after one visit. Truly amazing work.', author: 'David K.' },
  { text: 'The most professional team in the area. 10/10 would hire again.', author: 'Maria C.' },
  { text: "Friendly, fast, and effective. My family feels safe again. Thank you!", author: 'James W.' },
  { text: "Went above and beyond. Inspected areas I didn't even think about.", author: 'Angela P.' },
  { text: 'Used them for quarterly service — best decision we made for our home.', author: 'Robert M.' },
];

export const PRICING = [
  {
    title: 'One-Time',
    price: '$149',
    description: 'Perfect for immediate pest emergencies',
    icon: Zap,
    features: [
      'Full interior & exterior inspection',
      'Targeted treatment for identified pests',
      'Same-day or next-day service',
      '30-day follow-up guarantee',
      'Detailed treatment report',
    ],
    highlighted: false,
    cta: 'Book One-Time Visit',
  },
  {
    title: 'Quarterly Protection',
    price: '$89',
    description: 'Per visit — billed quarterly',
    icon: Calendar,
    features: [
      'Everything in One-Time',
      '4 scheduled visits per year',
      'Free re-treatment between visits',
      'Seasonal pest prevention',
      'Priority scheduling',
      'Dedicated service technician',
    ],
    highlighted: true,
    cta: 'Start Protection Plan',
  },
  {
    title: 'Premium Shield',
    price: '$129',
    description: 'Per visit — comprehensive annual plan',
    icon: ShieldPlus,
    features: [
      'Everything in Quarterly',
      'Monthly wellness checks',
      'Termite monitoring included',
      'Rodent prevention program',
      'Mosquito & tick treatments',
      '24-hour emergency response',
      'Transferable to new homeowner',
    ],
    highlighted: false,
    cta: 'Get Premium Coverage',
  },
];

export const SERVICE_AREAS = [
  'McKinney',
  'Plano',
  'Frisco',
  'Allen',
  'Wylie',
  'Prosper',
  'Celina',
  'Murphy',
];

export const TRUST_FEATURES = [
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: Clock, label: 'Same-Day Service' },
  { icon: Award, label: '10+ Years Experience' },
];

export const COMMON_PESTS = [
  {
    name: 'Ants',
    description: 'From pavement ants to carpenter ants, we stop the trails.',
    strategy: 'Barrier treatment & colony baiting.',
    icon: PestAntIcon,
  },
  {
    name: 'Roaches',
    description: 'Total elimination of German and American cockroach infestations.',
    strategy: 'Growth regulators & crack/crevice sealing.',
    icon: RoachIcon,
  },
  {
    name: 'Termites',
    description: 'Structural protection using advanced subterranean bait systems.',
    strategy: 'Sentricon monitoring & liquid barriers.',
    icon: TermiteIcon,
  },
  {
    name: 'Rodents',
    description: 'Exclusion and removal of mice and rats from your attic and walls.',
    strategy: 'Entry point sealing & humane trapping.',
    icon: MouseIcon,
  },
  {
    name: 'Spiders',
    description: 'De-webbing and barrier treatments for all common house spiders.',
    strategy: 'Web removal & perimeter defense spray.',
    icon: SpiderIcon,
  },
  {
    name: 'Mosquitoes',
    description: 'Seasonal backyard protection for you and your family.',
    strategy: 'Larvicides & ultra-low volume fogging.',
    icon: MosquitoIcon,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: '360° Inspection',
    desc: 'Deep forensic analysis of entry points and nesting zones.',
    icon: Search
  },
  {
    step: '02',
    title: 'Precision Treatment',
    desc: 'Targeted, pet-safe application of industrial-grade solutions.',
    icon: Sparkles
  },
  {
    step: '03',
    title: 'Iron-Clad Barrier',
    desc: 'Perimeter defense and scheduled quarterly maintenance.',
    icon: ShieldCheck
  }
];

export const TRUST_REASONS = [
  {
    title: 'Collin County Expertise',
    description: 'We know the specific pest challenges of North Texas — from fire ants to local rodent seasonal patterns.',
    icon: MapPin
  },
  {
    title: 'Local Rapid Response',
    description: 'With technicians based in McKinney and Frisco, we guarantee a response within 60 minutes.',
    icon: Clock
  },
  {
    title: 'Neighborhood Trusted',
    description: 'Over 300 families in the Allen Texas area trust TexBest Pest to secure their home from critters.',
    icon: Star
  },
  {
    title: 'Community Commitment',
    description: 'We are a locally owned business dedicated to keeping our Texas communities safe and pest-free.',
    icon: User
  }
];
