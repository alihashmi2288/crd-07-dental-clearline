export type TreatmentCategory =
  | 'All'
  | 'Cosmetic'
  | 'Restorative'
  | 'Orthodontics'
  | 'Preventive'
  | 'Emergency';

export type Treatment = {
  id: string;
  name: string;
  category: Exclude<TreatmentCategory, 'All'>;
  summary: string;
  duration: string;
  feeNote: string;
  highlights: string[];
};

export type Doctor = {
  id: string;
  name: string;
  credentials: string;
  role: string;
  initials: string;
  accentTone: 'teal' | 'slate' | 'stone';
  education: string;
  experience: string;
  languages: string;
  bio: string;
  focus: string[];
};

export type TechnologyItem = {
  id: string;
  name: string;
  detail: string;
  benefit: string;
};

export type SmileCase = {
  id: string;
  title: string;
  category: string;
  timeline: string;
  visits: string;
  summary: string;
  beforeShade: string;
  afterShade: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlignment: string;
  afterAlignment: string;
  approach: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  patient: string;
  neighborhood: string;
  treatment: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'All',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
  'Preventive',
  'Emergency',
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'cosmetic-veneers',
    name: 'Cosmetic Veneers',
    category: 'Cosmetic',
    summary:
      'Ultra-thin hand-layered porcelain veneers shaped to your facial proportions with minimal enamel preparation.',
    duration: '2–3 visits',
    feeNote: 'From $1,650 / tooth',
    highlights: ['Digital trial smile preview', 'Shade-matched Boston ceramist', 'Conservative prep'],
  },
  {
    id: 'clear-aligners',
    name: 'Clear Aligners',
    category: 'Orthodontics',
    summary:
      'Discreet, digitally planned tooth movement with remote progress check-ins and fewer in-chair adjustments.',
    duration: '6–14 months',
    feeNote: 'From $3,800 complete',
    highlights: ['No putty impressions', 'Custom daytime or night plan', 'Final retainers included'],
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    category: 'Restorative',
    summary:
      '3D CBCT-guided titanium and zirconia implants engineered for natural bite stability and lifelong comfort.',
    duration: '3–5 months staged',
    feeNote: 'Consultation $185',
    highlights: ['Computer-guided placement', 'Gentle local sedation', 'Custom ceramic crown'],
  },
  {
    id: 'preventive-care',
    name: 'Preventive Care',
    category: 'Preventive',
    summary:
      'Unhurried 60-minute hygiene visits combining ultrasonic biofilm therapy, oral cancer screening, and calm coaching.',
    duration: '60 minutes',
    feeNote: 'From $240 (PPO accepted)',
    highlights: ['Warm water EMS Airflow', 'Low-dose digital imaging', 'Long-term enamel tracking'],
  },
  {
    id: 'whitening',
    name: 'Studio Whitening',
    category: 'Cosmetic',
    summary:
      'Desensitizing in-studio brightening paired with custom take-home trays for gradual, natural luminance.',
    duration: '75 minutes',
    feeNote: '$590 studio + trays',
    highlights: ['Enamel-safe pH balance', 'Minimal sensitivity protocol', 'Up to 5 shades brighter'],
  },
  {
    id: 'emergency-care',
    name: 'Emergency Care',
    category: 'Emergency',
    summary:
      'Dedicated same-day appointments for acute toothaches, chipped restorations, swelling, or athletic trauma.',
    duration: 'Same day',
    feeNote: '$195 focused exam',
    highlights: ['Reserved daily urgent slots', 'Immediate pain relief focus', 'Clear written next steps'],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-vance',
    name: 'Dr. Elena Vance',
    credentials: 'DMD, AAACD',
    role: 'Founder · Cosmetic & Restorative',
    initials: 'EV',
    accentTone: 'teal',
    education: 'Harvard School of Dental Medicine',
    experience: '15 years in practice',
    languages: 'English, French',
    bio: 'Known for restrained, lifelike porcelain restorations that never look artificial. Elena leads comprehensive aesthetic planning with an emphasis on preserving healthy tooth structure.',
    focus: ['Porcelain veneers', 'Full-mouth rehabilitation', 'Digital smile design'],
  },
  {
    id: 'dr-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'DMD, MS',
    role: 'Director · Implants & Prosthodontics',
    initials: 'MC',
    accentTone: 'slate',
    education: 'Boston University Henry M. Goldman School',
    experience: '12 years in practice',
    languages: 'English, Mandarin',
    bio: 'Board-certified prosthodontist specializing in 3D-guided single and full-arch implants. Patients appreciate his methodical explanations and calm chairside pace.',
    focus: ['Guided dental implants', 'Ceramic crowns & bridges', 'TMJ bite balancing'],
  },
  {
    id: 'dr-nair',
    name: 'Dr. Priya Nair',
    credentials: 'DMD, MSD',
    role: 'Lead · Orthodontics & Family Care',
    initials: 'PN',
    accentTone: 'stone',
    education: 'Tufts University School of Dental Medicine',
    experience: '10 years in practice',
    languages: 'English, Hindi, Malayalam',
    bio: 'Focuses on airway-conscious clear aligner therapy and calm preventive dentistry for adults and teens. Creates thoughtful treatment timelines built around busy Boston schedules.',
    focus: ['Clear aligner therapy', 'Teen & adult hygiene', 'Anxiety-sensitive care'],
  },
];

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: 'itero-scan',
    name: 'iTero 5D Intraoral Scan',
    detail: 'Radiation-free optical capture builds a micron-accurate 3D model of your smile in under two minutes.',
    benefit: 'Replaces messy putty trays',
  },
  {
    id: 'cbct-3d',
    name: 'Low-Dose 3D CBCT',
    detail: 'Ultra-low-emission cone-beam tomography maps bone density and nerve pathways prior to implant placement.',
    benefit: 'Up to 80% less exposure',
  },
  {
    id: 'ems-airflow',
    name: 'Warm-Water Biofilm Therapy',
    detail: 'Air-polishing cleans deeply around enamel, veneers, and implants without harsh metal scraping or cold spray.',
    benefit: 'Gentle for sensitive teeth',
  },
  {
    id: 'shade-spec',
    name: 'Digital Shade Spectrometry',
    detail: 'Objective color mapping captures translucency and natural enamel gradients for seamless ceramic matching.',
    benefit: 'Lifelike porcelain tone',
  },
];

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-veneers',
    title: 'Natural Edge Balance',
    category: 'Minimal-Prep Veneers',
    timeline: '3 weeks',
    visits: '2 visits',
    summary:
      'Subtle lengthening of four worn upper incisors to restore youthful proportion while preserving each patient’s natural warmth and translucency.',
    beforeShade: '#DED6C4',
    afterShade: '#F4F3EE',
    beforeLabel: 'Before · Worn edges & shade A3',
    afterLabel: 'After · Balanced contour & shade B1',
    beforeAlignment: 'Uneven incisal edges',
    afterAlignment: 'Symmetrical soft arc',
    approach: 'No heavy grinding; additive lithium disilicate porcelain layered by hand.',
  },
  {
    id: 'case-aligners',
    title: 'Arch Alignment & Widening',
    category: 'Clear Aligner Therapy',
    timeline: '9 months',
    visits: '4 check-ins',
    summary:
      'Corrected lower crowding and narrowed upper smile corridor with 20 sets of custom aligners and finishing enamel recontouring.',
    beforeShade: '#E2DCCE',
    afterShade: '#F2F2EE',
    beforeLabel: 'Before · Anterior crowding',
    afterLabel: 'After · Aligned, broader arch',
    beforeAlignment: 'Rotated lateral incisors',
    afterAlignment: 'Passive, balanced bite',
    approach: 'Zero tooth extractions; paired with subtle night-only whitening.',
  },
  {
    id: 'case-implant',
    title: 'Single Anterior Implant',
    category: 'Guided Implant & Crown',
    timeline: '4 months',
    visits: '3 visits',
    summary:
      'Replaced a fractured central incisor using a 3D-printed surgical guide and custom zirconia abutment calibrated to surrounding gum contours.',
    beforeShade: '#DBD3C1',
    afterShade: '#F3F2EE',
    beforeLabel: 'Before · Compromised restoration',
    afterLabel: 'After · Seamless ceramic crown',
    beforeAlignment: 'Mismatched margin & tone',
    afterAlignment: 'Natural gum-line harmony',
    approach: 'Immediate provisional tooth so the patient never left without a smile.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'I avoided dental offices for six years after a rushed experience elsewhere. At Clearline, nobody talks over you. Dr. Vance walked through every photo on screen and let me set the pace.',
    patient: 'Hannah R.',
    neighborhood: 'Back Bay',
    treatment: 'Preventive Care & Whitening',
  },
  {
    id: 't2',
    quote:
      'My clear aligner plan fit smoothly around constant travel. The studio is quiet, runs exactly on time, and the retainers felt effortless from day one.',
    patient: 'David K.',
    neighborhood: 'South End',
    treatment: 'Clear Aligners',
  },
  {
    id: 't3',
    quote:
      'I came in worried about a cracked front tooth and left the same afternoon with a calm plan and a temporary crown nobody could spot. Thoughtful from reception to follow-up.',
    patient: 'Claire M.',
    neighborhood: 'Beacon Hill',
    treatment: 'Guided Dental Implant',
  },
];

export const CLINIC_HOURS = [
  { days: 'Monday – Thursday', hours: '8:00 AM – 6:30 PM' },
  { days: 'Friday', hours: '8:00 AM – 4:00 PM' },
  { days: 'Saturday', hours: '9:00 AM – 2:00 PM' },
  { days: 'Sunday', hours: 'Reserved urgent on-call' },
];

export const UPCOMING_SLOTS = [
  { id: 's1', day: 'Tomorrow', time: '9:30 AM', label: 'New Patient Exam' },
  { id: 's2', day: 'Thu', time: '1:15 PM', label: 'Cosmetic Consult' },
  { id: 's3', day: 'Fri', time: '10:00 AM', label: 'Hygiene & Scan' },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-insurance',
    question: 'Do you accept dental insurance?',
    answer:
      'We work with all major PPO plans (including Delta Dental, Blue Cross Blue Shield of MA, Cigna, MetLife, and Aetna) as an out-of-network preferred provider and file every claim electronically on your behalf. Before any treatment begins, you receive a plain-language written estimate showing expected reimbursement.',
  },
  {
    id: 'faq-anxiety',
    question: 'How do you care for anxious or sensitive patients?',
    answer:
      'Appointments are booked generously so you never feel rushed. We offer warm-water biofilm cleanings instead of cold scraping, noise-canceling headphones, gentle topical numbing before local anesthesia, and quiet hand-signal pauses whenever you want a break.',
  },
  {
    id: 'faq-veneers',
    question: 'Will porcelain veneers look natural or overly bright?',
    answer:
      'Our cosmetic philosophy favors believable enamel translucency, soft micro-texture, and balanced proportions. You preview a physical trial smile directly on your teeth before any final porcelain is crafted by our Boston master ceramist.',
  },
  {
    id: 'faq-aligners',
    question: 'How long does clear aligner treatment typically take?',
    answer:
      'Mild alignment refinements finish in 6 to 8 months, while more comprehensive bite adjustments average 10 to 14 months. Most visits take under 20 minutes every 8 weeks, supported by digital check-ins.',
  },
  {
    id: 'faq-emergency',
    question: 'Do you hold same-day emergency appointments?',
    answer:
      'Yes. We reserve daily urgent blocks Monday through Saturday for acute pain, broken fillings, knocked-out teeth, or swelling. Call (617) 555-0194 before 10:00 AM for priority same-day placement.',
  },
  {
    id: 'faq-parking',
    question: 'Where should I park or take the T?',
    answer:
      'Clearline Dental is located at 248 Newbury Street, Suite 300, two blocks from Copley Station (Green Line) and Hynes Convention Center. Validated garage parking is available at the Prudential Center and Back Bay Garage.',
  },
];
