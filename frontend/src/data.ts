import {
  HeartPulse,
  ShieldPlus,
  UsersRound,
  Baby,
  Plane,
  Activity,
  type LucideIcon,
} from 'lucide-react';export type PlanCategory = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  startingPrice: number;
  features: string[];
  color: 'saffron' | 'teal' | 'ink' | 'rose' | 'gold';
  popular?: boolean;
};

export const planCategories: PlanCategory[] = [
  {
    id: 'individual',
    name: 'Individual Health',
    tagline: 'Cover for one, built around you',
    description:
      'Comprehensive hospitalisation cover for a single adult with cashless treatment at 11,000+ network hospitals across India.',
    icon: HeartPulse,
    startingPrice: 499,
    features: ['Sum insured up to ₹1 Crore', 'Cashless at 11,000+ hospitals', 'Pre & post hospitalisation', 'Day-care procedures', 'Annual health check-up'],
    color: 'saffron',
    popular: true,
  },
  {
    id: 'family',
    name: 'Family Floater',
    tagline: 'One policy, the whole family',
    description:
      'A single sum insured shared across family members. Add parents, spouse and children under one affordable plan.',
    icon: UsersRound,
    startingPrice: 899,
    features: ['Shared sum insured for family', 'Cover parents up to 65 yrs', 'Maternity & newborn cover', 'Restore benefit auto-refills', 'Free child check-ups'],
    color: 'teal',
  },
  {
    id: 'senior',
    name: 'Senior Citizen',
    tagline: 'Dignified care for elders',
    description:
      'Designed for adults over 60 with no medical tests up to age 65. Covers chronic conditions, cataracts and home healthcare.',
    icon: ShieldPlus,
    startingPrice: 1249,
    features: ['No medical test till 65', 'Pre-existing covered from Day 1*', 'Cataract & joint replacement', 'Home healthcare visits', 'Dedicated care manager'],
    color: 'ink',
  },
  {
    id: 'critical',
    name: 'Critical Illness',
    tagline: 'Lump-sum when it matters',
    description:
      'A fixed lump-sum payout on diagnosis of 20+ critical illnesses like cancer, heart attack and kidney failure.',
    icon: Activity,
    startingPrice: 349,
    features: ['Lump-sum on diagnosis', '20+ illnesses covered', 'Survival period 30 days', 'Covers stage-wise diagnosis', 'Premium waiver benefit'],
    color: 'rose',
  },
  {
    id: 'maternity',
    name: 'Maternity & Baby',
    tagline: 'Care for new beginnings',
    description:
      `Covers maternity expenses, newborn vaccinations and the first year of your baby's health — all bundled into one plan.`,
    icon: Baby,
    startingPrice: 749,
    features: ['Maternity delivery cover', 'Newborn baby cover Day 1', 'Vaccinations for 1 year', 'Fertility treatment support', 'Pre & post natal check-ups'],
    color: 'gold',
  },
  {
    id: 'travel',
    name: 'Travel Insurance',
    tagline: 'Worry-free journeys',
    description:
      'Schengen-compliant travel cover for medical emergencies, trip cancellations and lost baggage anywhere in the world.',
    icon: Plane,
    startingPrice: 89,
    features: ['Schengen visa approved', 'Medical emergencies abroad', 'Trip cancellation & delay', 'Lost baggage cover', '24x7 global assistance'],
    color: 'teal',
  },
];

export type FaqItem = {
  q: string;
  a: string;
};

export const faqs: FaqItem[] = [
  {
    q: 'What is cashless hospitalisation and how does it work?',
    a: `Cashless treatment means you don't pay out of pocket at a network hospital. Just show your Sahyog e-card at admission — we settle the bill directly with the hospital, subject to your policy terms and sum insured. We have 11,000+ network hospitals across India, so there's almost always one nearby.`,
  },
  {
    q: 'Are pre-existing diseases covered?',
    a: `Yes. For most plans, pre-existing conditions are covered after a waiting period of 24 to 36 months. Our Senior Citizen plan covers select pre-existing conditions from Day 1 — look for the star mark while comparing plans. Always declare your full medical history at the time of purchase to ensure smooth claims.`,
  },
  {
    q: 'How is my premium calculated?',
    a: `Premiums depend on your age, the sum insured you choose, the plan type, the city you live in, and any optional add-ons (like personal accident or OPD cover). Older applicants and higher sum insured amounts will have higher premiums. Our quote tool shows you the exact price before you buy — no surprises.`,
  },
  {
    q: 'Can I add family members to my plan later?',
    a: 'Absolutely. You can add a spouse after marriage, a newborn within 90 days of birth, or parents at any renewal. Just log in to your member portal, select "Add Member", and the updated premium will be calculated pro-rata for the remaining policy period.',
  },
  {
    q: 'What is the claim settlement ratio of Sahyog?',
    a: `Our cashless claim settlement ratio is 96.8% for FY 2024-25, settled on average within 3 hours of submission. For reimbursement claims, the average turnaround is 7 working days. We publish our audited claim data every quarter on our transparency page.`,
  },
  {
    q: 'What happens if I miss my renewal date?',
    a: `You get a 30-day grace period from your renewal date during which your cover continues. If you renew within the grace period, there's no break in cover and no fresh waiting periods. After 30 days, the policy lapses and you'll need to buy fresh — which may reset waiting periods for pre-existing conditions.`,
  },
  {
    q: 'Is there a tax benefit on health insurance premium?',
    a: 'Yes. Premiums paid for self, spouse and children qualify for deduction under Section 80D up to ₹25,000 per year (₹50,000 if you or your spouse is a senior citizen). An additional ₹50,000 is available for premiums paid for parents. Keep your premium receipt and policy schedule for filing.',
  },
  {
    q: 'How do I cancel my policy and get a refund?',
    a: `You can cancel anytime within the first 15 days for a full refund (free-look period). After that, premiums are refunded on a short-rate basis for the unused policy period. Just raise a cancellation request from the member portal or call us on 1800-200-4567.`,
  },
];

export type Partner = {
  name: string;
  hospitals: string;
};

export const partners: Partner[] = [
  { name: 'Apollo Hospitals', hospitals: '70+ hospitals' },
  { name: 'Fortis Healthcare', hospitals: '36+ hospitals' },
  { name: 'Manipal Health', hospitals: '27+ hospitals' },
  { name: 'Max Healthcare', hospitals: '17+ hospitals' },
  { name: 'Narayana Health', hospitals: '24+ hospitals' },
  { name: 'Medanta', hospitals: '14+ hospitals' },
];

export const stats = [
  { label: 'Cashless hospitals', value: '11,000+', sub: 'across 800+ cities' },
  { label: 'Claims settled', value: '4.2 Cr', sub: 'since 2019' },
  { label: 'Avg. claim time', value: '3 hrs', sub: 'for cashless' },
  { label: 'Members protected', value: '85 L+', sub: 'across India' },
];
