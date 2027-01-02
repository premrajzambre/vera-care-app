import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Phone, ShoppingCart, Upload, MapPin, Clock, ShieldCheck, Star,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X, Menu, CheckCircle2, HeartPulse,
  Activity, Stethoscope, Building2, FileText, ArrowRight, MessageCircle,
  Users, Calendar, Award, Filter, Check, Info, FlaskConical, BadgeCheck,
  ExternalLink, Plus, Trash2, Scale, Home, Microscope, Wind, Ear,
  Sparkles, AlertCircle, Tag, RotateCcw, Mail
} from 'lucide-react';

import veraCareLogo from './assets/vera-care-logo.jpg';
import veraCareIcon from './assets/vera-care-icon.jpg';
import veraCareCollection from './assets/vera-care-collection.jpg';

const Instagram = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ============================================================================
// 1. CLINIC CONSTANTS, GOOGLE MAPS & EMPANELED TPA / AGGREGATORS
// ============================================================================
const CLINIC = {
  name: 'Vera Care Diagnostics',
  tagline: 'Accurate Diagnostics. Compassionate Care.',
  address: 'Office No. 306, 97 Sonigara Bizz, Mhaske Vasti, Aundh–Ravet BRTS Road, Kiwale, Ravet, Pimpri-Chinchwad, Pune 412101',
  phoneDisplay: '+91 91569 51325',
  phoneTel: 'tel:+919156951325',
  phoneRaw: '919156951325',
  email: 'veracarediagnostics@gmail.com',
  hoursWeekday: 'Mon–Sat: 8:00 AM – 9:00 PM',
  hoursSunday: 'Sun: 8:00 AM – 2:00 PM',
  rating: '5.0',
  reviewCount: '33+',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vera+Care+Diagnostics+97+Sonigara+Bizz+Aundh+Ravet+BRTS+Rd+Ravet+Pune+412101&query_place_id=ChIJG7c-l1-xwjsRvm1bsDjyrwE',
  instagram: 'https://www.instagram.com/veracarediagnostics/',
  linkedin: 'https://www.linkedin.com/company/vera-care-diagnostics/',
  areas: ['Ravet', 'Kiwale', 'Punawale', 'Nigdi', 'Pradhikaran', 'Akurdi', 'Wakad', 'Tathawade', 'Dehu Road', 'PCMC'],
  service_areas: [
    'Ravet', 'Dehu Road', 'Kiwale', 'Punawale', 'Tathawade', 'Wakad',
    'Chinchwad', 'Nigdi', 'Akurdi', 'Bhakti Shakti', 'Yamunanagar, Nigdi',
    'Thergaon', 'Walhekarwadi', 'Chintamani Nagar', 'Bijali Nagar',
    'Akurdi Railway Station', 'Mamurdi', 'Hinjewadi', 'Bhumkar Chowk',
    'Mukai Chowk', 'Triveni Nagar, Nigdi', 'Talawade', 'Chikhali',
    'Rupee Nagar', 'Sainath Nagar, Nigdi', 'Newale Wasti, Chikhali',
    'Tamhanewasti, Chikhali', 'Mhetre Wasti, Chikhali', 'More Wasti, Chikhali',
    'Krushna Nagar, Chinchwad (411019)', 'Thermax Chowk',
    'Sambhajinagar, Chinchwad (411019)', 'Shahunagar, Chinchwad (411019)',
    'Akurdi Gaothan', 'Nigdi Pradhikaran', 'Premlok Park',
    'Kaspate Wasti, Wakad', 'Kalewadi', 'Pimple Gurav', 'Sangvi',
    'New Sangvi', 'Old Sangvi', 'Pimple Saudagar', 'Gahunje', 'Sane Chowk'
  ]
};

const TPA_PARTNERS = [
  { name: 'Health India TPA', tag: 'Insurance TPA', code: 'HI', domain: 'healthindiatpa.com', logo: '/tpa/healthindia_logo.png' },
  { name: 'Visit Health (LIC)', tag: 'LIC & Cashless OPD', code: 'VH', domain: 'getvisitapp.com' },
  { name: 'Health Route', tag: 'Pre-Policy and Routine Insurance Checkup', code: 'HR', domain: 'healthroute.in' },
  { name: 'MDIndia TPA', tag: 'Insurance TPA', code: 'MD', domain: 'https://www.mdindiaonline.com', logo: '/tpa/mdindia_logo.png' },
  { name: 'Volo Health', tag: 'Pre-Policy and Corporate Wellness', code: 'VL', domain: 'volohealthtpa.com' },
  { name: 'Infinicare', tag: 'Diagnostic Aggregator', code: 'IC', domain: 'https://infinicare.ai/' }, // App-only; add logo: '/tpa/infinicare.png' if you save their PNG in public/tpa/
  { name: 'MediBuddy', tag: 'Pre-Policy, Corporate Wellness and OPD', code: 'MB', domain: 'medibuddy.in' },
  { name: 'LabStack', tag: 'Lab Aggregator', code: 'LS', domain: 'labstack.in' },
  { name: 'Health Sphere 360', tag: 'Insurance & B2B', code: 'HS', domain: 'healthsphere360.com' },
  { name: 'Ericson TPA', tag: 'LIC & Health TPA', code: 'ET', domain: 'ericsontpa.com', logo: '/tpa/eriscon_logo.png' },
  { name: 'Go Wel Next', tag: 'Pre-Policy and Corporate Wellness', code: 'GW', domain: 'https://welnext.com', logo: '/tpa/welnext_logo.png' },
  { name: 'Anmol Medicare', tag: 'Pre-Policy and Corporate Wellness', code: 'AM', domain: 'anmol-medicare.com' },
  { name: 'Cardiotrack', tag: 'Pre-policy and Corporate Wellness', code: 'CT', domain: 'https://www.cardiotrack.io' },
  { name: 'Health Assure', tag: 'Pre-policy and Corporate Wellness', code: 'HA', domain: 'https://www.healthassure.in' }
];

const b2b_clients = []

const TpaLogoBadge = ({ partner }) => {
  const sources = [];
  if (partner.logo) sources.push(partner.logo);
  if (partner.domain) {
    sources.push(`https://www.google.com/s2/favicons?domain=${partner.domain}&sz=128`);
    sources.push(`https://icons.duckduckgo.com/ip3/${partner.domain}.ico`);
  }

  const [step, setStep] = useState(0);
  const src = sources[step];

  if (!src) {
    return (
      <div className="w-11 h-11 rounded-lg bg-[#FFF4F2] border border-[#FF6F61]/30 text-[#FF6F61] font-extrabold text-xs flex items-center justify-center shrink-0">
        {partner.code}
      </div>
    );
  }

  return (
    <div className="w-11 h-11 rounded-lg bg-white border border-[#E5E7EB] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
      <img
        src={src}
        alt={`${partner.name} logo`}
        loading="lazy"
        onError={() => setStep((s) => s + 1)}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth <= 16) setStep((s) => s + 1);
        }}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

const waLink = (text) => `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(text)}`;

const sanitizePhone = (val) => {
  let digits = val.replace(/\D/g, '');
  // Handle autofill/paste like +91 9156951325 or 09156951325
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
};

const isValidIndianPhone = (val) => /^[6-9]\d{9}$/.test(val);

// Multi-Member Family Discount Helper (Healthians / PharmEasy style)
const MEMBER_TIERS = [
  { count: 1, discountPct: 0, label: '1' },
  { count: 2, discountPct: 10, label: '2 (-10%)' },
  { count: 3, discountPct: 15, label: '3 (-15%)' },
  { count: 4, discountPct: 20, label: '4 (-20%)' }
];

const getFamilyPricing = (unitPrice, members) => {
  const tier = MEMBER_TIERS.find((t) => t.count === members) || MEMBER_TIERS[0];
  const baseTotal = unitPrice * members;
  const familyDiscount = Math.round(baseTotal * (tier.discountPct / 100));
  const finalTotal = baseTotal - familyDiscount;
  return { baseTotal, familyDiscount, finalTotal, discountPct: tier.discountPct };
};

// ============================================================================
// 2. CUSTOM BRAND LOGO COMPONENT (CORAL #FF6F61 + CLINICAL TEAL #0F766E)
// ============================================================================
// const BrandLogo = ({ dark = false }) => (
//   <div className="flex items-center gap-2.5 text-left select-none">
//     <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#134E4A] flex items-center justify-center shadow-sm relative overflow-hidden shrink-0">
//       <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path
//           d="M16 3L5 7.5V15.5C5 22.4 9.7 28.4 16 30C22.3 28.4 27 22.4 27 15.5V7.5L16 3Z"
//           stroke="#FFFFFF"
//           strokeWidth="2"
//           strokeOpacity="0.9"
//           fill="#0F766E"
//         />
//         <path
//           d="M8.5 16.5H12L14.2 11.5L17.4 21.5L19.8 16.5H23.5"
//           stroke="#FF6F61"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     </div>
//     <div>
//       <span className={`block font-extrabold text-base sm:text-lg leading-none tracking-tight ${dark ? 'text-white' : 'text-[#212121]'}`}>
//         VERA CARE
//       </span>
//       <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FF6F61] mt-0.5">
//         Diagnostics • Ravet
//       </span>
//     </div>
//   </div>
// );

const BrandLogo = ({ dark = false }) => (
  <div
    className="inline-flex items-center gap-2.5 text-left select-none"
    style={{ fontFamily: "'Poppins', sans-serif" }}
  >
    {/* Shield + DNA + Leaf Emblem matched to 3-line height */}
    <div
      className={`w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] shrink-0 flex items-center justify-center ${
        dark ? 'bg-white rounded-xl p-1 shadow-xs' : ''
      }`}
    >
      <img
        src={veraCareIcon}
        alt="Vera Care Diagnostics Logo"
        className={`w-full h-full object-contain ${dark ? '' : 'mix-blend-multiply'}`}
      />
    </div>

    {/* 3-Line Wordmark: Line 1 sets width; Lines 2 & 3 match 100% */}
    <div className="inline-flex flex-col items-stretch w-fit">
      {/* Line 1: Poppins Bold (700) — controls the container width */}
      <div className="text-[25px] sm:text-[28px] font-bold tracking-tight leading-none whitespace-nowrap">
        <span className={dark ? 'text-white' : 'text-[#0B4F6C]'}>Vera </span>
        <span className={dark ? 'text-[#38BDF8]' : 'text-[#007EA7]'}>Care</span>
      </div>

      {/* Line 2: Poppins Medium (500) — stretches flush from V to e */}
      <div
        aria-label="DIAGNOSTICS"
        className={`flex justify-between w-full text-[11px] sm:text-[12px] font-medium leading-none mt-1.5 ${
          dark ? 'text-teal-300' : 'text-[#0A5C78]'
        }`}
      >
        {'DIAGNOSTICS'.split('').map((ch, idx) => (
          <span key={idx}>{ch}</span>
        ))}
      </div>

      {/* Line 3: Poppins Light (300) — green bars fill remaining width flush with V and e */}
      <div className="flex items-center gap-1.5 w-full mt-1.5">
        <span className="h-[1.5px] min-w-[8px] flex-1 bg-[#8DC63F] rounded-full" />
        <span
          className={`text-[8px] sm:text-[9px] font-light tracking-normal leading-none whitespace-nowrap ${
            dark ? 'text-slate-300' : 'text-[#334E58]'
          }`}
        >
          Clarity for Your Vitality
        </span>
        <span className="h-[1.5px] min-w-[8px] flex-1 bg-[#8DC63F] rounded-full" />
      </div>
    </div>
  </div>
);

// ============================================================================
// 3. ALL 28 REAL VERA CARE PACKAGES
// ============================================================================
const PACKAGES = [
  {
    id: 'basic-health-screening',
    kind: 'package',
    order: 1,
    featured: true,
    name: 'Basic Health Screening',
    category: 'General Wellness',
    tier: 'Basic',
    price: 1545,
    testCountLabel: '8 Tests (~49 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood + In-House ECG',
    collectionMode: 'Hybrid (includes ECG)',
    requiresCenter: true,
    badge: 'Includes ECG',
    aliases: ['basic checkup', 'full body ecg', 'annual'],
    tests: [
      { title: '12-Lead Digital ECG (In-House)', params: ['Resting 12-Lead Cardiac Rhythm Tracing'] },
      { title: 'Complete Hemogram (22 Params)', params: ['Hemoglobin', 'RBC', 'WBC', 'Platelets', 'MCV/MCH/MCHC', 'Differential Count'] },
      { title: 'Thyroid Profile (3 Params)', params: ['Total T3', 'Total T4', 'TSH'] },
      { title: 'HbA1c with Average Blood Glucose', params: ['HbA1c (%)', '3-Month Average Glucose'] },
      { title: 'Liver Function Test (10 Params)', params: ['Bilirubin Total/Direct/Indirect', 'SGOT', 'SGPT', 'ALP', 'Proteins'] },
      { title: 'Lipid Profile (6 Params)', params: ['Total Cholesterol', 'Triglycerides', 'HDL', 'LDL', 'VLDL'] },
      { title: 'Kidney Function Test (4 Params)', params: ['Blood Urea', 'Serum Creatinine', 'Uric Acid', 'BUN'] }
    ]
  },
  {
    id: 'complete-health-package',
    kind: 'package',
    order: 2,
    featured: true,
    name: 'Complete Health Package',
    category: 'General Wellness',
    tier: 'Advanced',
    price: 2999,
    testCountLabel: '18 Tests (~86 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood & Urine',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Most Popular',
    aliases: ['full body checkup', 'vitamins full body', 'annual'],
    tests: [
      { title: 'Complete Hemogram, ESR & CRP', params: ['CBC (22 Params)', 'ESR', 'C-Reactive Protein (CRP)'] },
      { title: 'Diabetes Panel', params: ['Fasting Blood Sugar', 'HbA1c with Avg Glucose'] },
      { title: 'Kidney (RFT), Electrolytes & eGFR', params: ['Creatinine', 'Urea', 'Uric Acid', 'Na, K, Cl', 'eGFR'] },
      { title: 'Lipid & Liver (LFT with GGT)', params: ['Complete Lipid Profile', 'LFT (10 Params)', 'Gamma GT (GGT)'] },
      { title: 'Thyroid, Vitamins, Iron & Calcium', params: ['T3, T4, TSH', 'Iron Profile (4)', 'Calcium', 'Vitamin B12', 'Vitamin D 25-OH'] },
      { title: 'Urine Routine & Microscopy (17 Params)', params: ['pH', 'Glucose', 'Protein', 'Pus Cells', 'RBCs'] }
    ]
  },
  {
    id: 'senior-citizen-male',
    kind: 'package',
    order: 3,
    featured: true,
    name: 'Senior Citizen Male Profile',
    category: 'Senior Wellness',
    tier: 'Senior (Male)',
    price: 3499,
    testCountLabel: '23 Tests (~91 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: 'Same-Day / 12–24 Hrs',
    sample: 'Blood, Urine + In-House ECG',
    collectionMode: 'Hybrid (includes ECG)',
    requiresCenter: true,
    badge: 'ECG + PSA',
    aliases: ['parents checkup', 'elderly male', 'father', 'psa'],
    tests: [
      { title: 'All Complete Health Package Items (~86 Params)', params: ['CBC, ESR, CRP, HbA1c, RFT + Electrolytes + eGFR, Lipid, LFT + GGT, Thyroid, Iron, Calcium, Vit B12, Vit D, Urine Routine'] },
      { title: 'In-House 12-Lead Digital ECG', params: ['Resting 12-Lead ECG at Ravet Center'] },
      { title: 'Senior Male Additions', params: ['Fasting & PP Blood Sugar', 'Phosphorus', 'RA Factor', 'PSA (Prostate Specific Antigen)'] }
    ]
  },
  {
    id: 'senior-citizen-female',
    kind: 'package',
    order: 4,
    featured: false,
    name: 'Senior Citizen Female Profile',
    category: 'Senior Wellness',
    tier: 'Senior (Female)',
    price: 3680,
    testCountLabel: '24 Tests (~92 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: 'Same-Day / 12–24 Hrs',
    sample: 'Blood, Urine + In-House ECG',
    collectionMode: 'Hybrid (includes ECG)',
    requiresCenter: true,
    badge: 'ECG + CA-125',
    aliases: ['parents checkup', 'elderly female', 'mother', 'ca 125'],
    tests: [
      { title: 'All Complete Health Package Items (~86 Params)', params: ['CBC, ESR, CRP, HbA1c, RFT + Electrolytes + eGFR, Lipid, LFT + GGT, Thyroid, Iron, Calcium, Vit B12, Vit D, Urine Routine'] },
      { title: 'In-House 12-Lead Digital ECG', params: ['Resting 12-Lead ECG at Ravet Center'] },
      { title: 'Senior Female Additions', params: ['Fasting & PP Blood Sugar', 'Phosphorus', 'RA Factor', 'CA-125', 'CEA'] }
    ]
  },
  {
    id: 'basic-vitamin-profile',
    kind: 'package',
    order: 5,
    featured: false,
    name: 'Basic Vitamin Profile',
    category: 'Vitamins & Nutrition',
    tier: 'Basic',
    price: 1450,
    testCountLabel: '2 Core Vitamins',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['vitamin d', 'vitamin b12', 'fatigue'],
    tests: [{ title: 'Essential Vitamins', params: ['Vitamin B12', 'Vitamin D Total (25-OH)'] }]
  },
  {
    id: 'children-essential-vitamin',
    kind: 'package',
    order: 6,
    featured: false,
    name: 'Children Essential Vitamin Profile With Blood Group',
    category: 'Vitamins & Nutrition',
    tier: 'Pediatric',
    price: 2325,
    testCountLabel: '7 Tests (~31 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Kids Care',
    aliases: ['kids', 'child', 'blood group'],
    tests: [
      { title: 'Blood & Iron Panel', params: ['Complete Hemogram (22)', 'Blood Group (ABO & Rh)', 'Iron Profile (4)', 'Serum Ferritin'] },
      { title: 'Vitamins & Bone', params: ['Vitamin B12', 'Vitamin D 25-OH', 'Serum Calcium'] }
    ]
  },
  {
    id: 'thyroid-profile-basic',
    kind: 'package',
    order: 7,
    featured: false,
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Thyroid Care',
    tier: 'Basic',
    price: 499,
    testCountLabel: '3 Tests',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day (6–8 Hrs)',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['tft', 'tsh', 'thyroid'],
    tests: [{ title: 'Total Thyroid Panel', params: ['Total T3', 'Total T4', 'TSH'] }]
  },
  {
    id: 'free-thyroid-with-thyroid',
    kind: 'package',
    order: 8,
    featured: false,
    name: 'Free Thyroid Profile with Thyroid Profile',
    category: 'Thyroid Care',
    tier: 'Advanced',
    price: 949,
    testCountLabel: '5 Tests',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day (8–10 Hrs)',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['ft3', 'ft4', 'free thyroid'],
    tests: [{ title: 'Complete Total & Free Thyroid', params: ['Free T3', 'Free T4', 'Total T3', 'Total T4', 'TSH'] }]
  },
  {
    id: 'regular-diabetes-profile',
    kind: 'package',
    order: 9,
    featured: false,
    name: 'Regular Diabetes Profile',
    category: 'Diabetes & Metabolic',
    tier: 'Basic',
    price: 499,
    testCountLabel: '4 Tests (~21 Params)',
    fasting: true,
    fastingText: '8–10 hrs Fasting',
    tat: 'Same-Day (6–8 Hrs)',
    sample: 'Blood & Urine',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['sugar', 'diabetes', 'hba1c'],
    tests: [
      { title: 'Blood Sugar & Urine', params: ['Fasting Blood Sugar', 'Postprandial (PP) Sugar', 'HbA1c with Avg Glucose', 'Urine Routine (17 Params)'] }
    ]
  },
  {
    id: 'advanced-diabetes-profile',
    kind: 'package',
    order: 10,
    featured: false,
    name: 'Advanced Diabetes Profile',
    category: 'Diabetes & Metabolic',
    tier: 'Advanced',
    price: 2970,
    testCountLabel: '10 Tests (~52 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood & Urine',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['diabetes', 'insulin', 'microalbumin', 'sugar'],
    tests: [
      { title: 'Diabetes & Insulin', params: ['HbA1c', 'Fasting & PP Sugar', 'Insulin'] },
      { title: 'Organ Protection', params: ['CBC', 'Lipid Profile', 'LFT', 'RFT with eGFR', 'Urine Microalbumin', 'Thyroid Profile'] }
    ]
  },
  {
    id: 'cardiac-profile-basic',
    kind: 'package',
    order: 11,
    featured: true,
    name: 'Cardiac Profile Basic',
    category: 'Cardiac Care',
    tier: 'Basic',
    price: 1450,
    testCountLabel: '4 Tests (~11 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: 'Same-Day (8–10 Hrs)',
    sample: 'Blood + In-House ECG',
    collectionMode: 'Hybrid (includes ECG)',
    requiresCenter: true,
    badge: 'Includes ECG',
    aliases: ['heart', 'cardiac', 'ecg', 'cholesterol'],
    tests: [
      { title: 'In-House Cardiac Tracing', params: ['12-Lead Digital ECG'] },
      { title: 'Cardiac Blood Panel', params: ['Lipid Profile', 'hs-CRP', 'Electrolytes (Na, K, Cl)'] }
    ]
  },
  {
    id: 'cardiac-risk-markers',
    kind: 'package',
    order: 12,
    featured: false,
    name: 'Cardiac Risk Markers',
    category: 'Cardiac Care',
    tier: 'Advanced',
    price: 2845,
    testCountLabel: '8 Tests (~13 Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: '12–24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['heart', 'homocysteine', 'apo b', 'lipoprotein'],
    tests: [{ title: 'Advanced Cardiac Markers', params: ['hs-CRP', 'Lipoprotein (a)', 'Apo A1', 'Apo B', 'Apo B/A1 Ratio', 'Methionine', 'Homocysteine', 'Lipid Profile'] }]
  },
  {
    id: 'basic-arthritis-profile',
    kind: 'package',
    order: 13,
    featured: false,
    name: 'Basic Arthritis Profile',
    category: 'Bone & Joint',
    tier: 'Basic',
    price: 1255,
    testCountLabel: '6 Tests (~27 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day (8–10 Hrs)',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['joint pain', 'uric acid', 'ra factor', 'arthritis'],
    tests: [{ title: 'Joint & Inflammation Screen', params: ['Calcium', 'CRP', 'Uric Acid', 'RA Factor', 'ESR', 'Complete Hemogram'] }]
  },
  {
    id: 'advanced-arthritis-profile',
    kind: 'package',
    order: 14,
    featured: false,
    name: 'Advanced Arthritis Profile',
    category: 'Bone & Joint',
    tier: 'Advanced',
    price: 2850,
    testCountLabel: '10 Tests (~34 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: '12–24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['autoimmune', 'ana', 'aso', 'arthritis'],
    tests: [{ title: 'Autoimmune & Bone Panel', params: ['CBC', 'ESR', 'CRP', 'hs-CRP', 'RA Factor', 'ANA', 'ASO Titre', 'Calcium', 'Vitamin D 25-OH', 'RFT'] }]
  },
  {
    id: 'basic-fever-profile',
    kind: 'package',
    order: 15,
    featured: false,
    name: 'Basic Fever Profile',
    category: 'Fever Care',
    tier: 'Basic',
    price: 799,
    testCountLabel: '8 Tests (~45 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day Report',
    sample: 'Blood & Urine',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Same-Day',
    aliases: ['fever', 'malaria', 'widal', 'typhoid'],
    tests: [{ title: 'Core Fever Workup', params: ['CBC', 'ESR', 'Widal', 'Malarial Parasite', 'Urine Routine', 'SGPT', 'SGOT', 'CRP'] }]
  },
  {
    id: 'advanced-fever-profile',
    kind: 'package',
    order: 16,
    featured: false,
    name: 'Advanced Fever Profile',
    category: 'Fever Care',
    tier: 'Advanced',
    price: 2599,
    testCountLabel: '12 Tests (~49 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day Report',
    sample: 'Blood & Urine',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Same-Day',
    aliases: ['dengue', 'malaria', 'typhidot', 'fever'],
    tests: [
      { title: 'Dengue, Malaria & Typhoid', params: ['Dengue NS1/IgG/IgM Rapid', 'Malaria Pf/Pv Antigen', 'TyphiDot IgM', 'Widal'] },
      { title: 'Blood, Liver & Urine', params: ['CBC (Platelets)', 'ESR', 'SGOT', 'SGPT', 'CRP', 'Urine Routine'] }
    ]
  },
  {
    id: 'basic-male-hormone',
    kind: 'package',
    order: 17,
    featured: false,
    name: 'Basic Male Hormone Test',
    category: "Men's Hormones",
    tier: 'Basic',
    price: 1499,
    testCountLabel: '5 Tests',
    fasting: false,
    fastingText: 'Morning Sample',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['testosterone', 'male hormone'],
    tests: [{ title: 'Male Endocrine Panel', params: ['Testosterone Total', 'FSH', 'LH', 'Prolactin', 'Thyroid Profile'] }]
  },
  {
    id: 'women-basic-hormone-iron',
    kind: 'package',
    order: 18,
    featured: false,
    name: 'Women Basic Hormone With Iron Profile',
    category: "Women's Hormones",
    tier: 'Basic',
    price: 1837,
    testCountLabel: '7 Tests (~33 Params)',
    fasting: true,
    fastingText: '8–10 hrs Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['women hormone', 'iron', 'periods'],
    tests: [{ title: 'Hormones, Thyroid & Iron', params: ['LH', 'FSH', 'Prolactin', 'Thyroid Profile', 'CBC', 'Iron Profile', 'ESR'] }]
  },
  {
    id: 'pcod-screening-package',
    kind: 'package',
    order: 19,
    featured: true,
    name: 'PCOD Screening Package',
    category: "Women's Hormones",
    tier: 'PCOD',
    price: 2690,
    testCountLabel: '11 Tests (~37 Params)',
    fasting: true,
    fastingText: '8–10 hrs Fasting',
    tat: 'Same-Day / 12 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: "Women's Health",
    aliases: ['pcos', 'pcod', 'irregular periods'],
    tests: [
      { title: 'PCOD Endocrine Panel', params: ['FSH', 'LH', 'Prolactin', 'Estrogen', 'Progesterone', 'Insulin', 'Thyroid Profile'] },
      { title: 'Blood & Vitamins', params: ['CBC', 'Iron Profile', 'Ferritin', 'Vitamin B12'] }
    ]
  },
  {
    id: 'female-fertility-hormone',
    kind: 'package',
    order: 20,
    featured: false,
    name: 'Female Fertility Hormone Profile',
    category: "Women's Hormones",
    tier: 'Fertility',
    price: 3399,
    testCountLabel: '8 Tests (~9 Params)',
    fasting: false,
    fastingText: 'Morning Sample',
    tat: '12–24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['amh', 'fertility', 'estradiol'],
    tests: [{ title: 'Fertility & Ovarian Reserve', params: ['AMH', 'Estradiol (E2)', 'Cortisol', 'Thyroid Profile', 'LH', 'FSH', 'Prolactin', 'Progesterone'] }]
  },
  {
    id: 'pre-marital-health-package',
    kind: 'package',
    order: 21,
    featured: false,
    name: 'Pre-Marital Health Package',
    category: 'Life-Stage Screening',
    tier: 'Specialized',
    price: 2939,
    testCountLabel: '7 Tests (~30 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: '24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Confidential',
    aliases: ['marriage', 'thalassemia', 'hiv'],
    tests: [{ title: 'Pre-Marital Screen', params: ['CBC', 'Blood Group', 'Hb Electrophoresis (HPLC)', 'HIV Rapid', 'HBsAg', 'HCV', 'VDRL'] }]
  },
  {
    id: 'tumour-panel-male',
    kind: 'package',
    order: 22,
    featured: false,
    name: 'Tumour Panel (Male)',
    category: 'Oncology Screening',
    tier: 'Male',
    price: 3550,
    testCountLabel: '7 Markers',
    fasting: false,
    fastingText: 'No Fasting',
    tat: '24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['cancer', 'psa', 'cea', 'afp'],
    tests: [{ title: 'Male Oncology Markers', params: ['AFP', 'Beta HCG Total', 'CA 19.9', 'CEA', 'Free PSA', 'Total PSA', 'Free/Total PSA Ratio'] }]
  },
  {
    id: 'tumour-panel-female',
    kind: 'package',
    order: 23,
    featured: false,
    name: 'Tumour Panel (Female)',
    category: 'Oncology Screening',
    tier: 'Female',
    price: 3890,
    testCountLabel: '6 Markers',
    fasting: false,
    fastingText: 'No Fasting',
    tat: '24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['cancer', 'ca 125', 'ca 15.3', 'cea'],
    tests: [{ title: 'Female Oncology Markers', params: ['AFP', 'Beta HCG', 'CA 19.9', 'CA-125', 'CA 15.3', 'CEA'] }]
  },
  {
    id: 'weekend-diabetes-profile',
    kind: 'package',
    order: 24,
    featured: false,
    name: 'Weekend Diabetes Profile',
    category: 'Diabetes & Metabolic',
    tier: 'Weekend Special',
    price: 339,
    testCountLabel: '3 Tests',
    fasting: true,
    fastingText: '8–10 hrs Fasting',
    tat: 'Same-Day (6 Hrs)',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Weekend Special',
    aliases: ['sugar', 'diabetes', 'hba1c'],
    tests: [{ title: 'Essential Sugar Trio', params: ['Fasting Blood Sugar', 'Postprandial (PP) Sugar', 'HbA1c with Avg Glucose'] }]
  },
  {
    id: 'pcod-screening-plus',
    kind: 'package',
    order: 25,
    featured: false,
    name: 'PCOD Screening Package Plus',
    category: "Women's Hormones",
    tier: 'PCOD Plus',
    price: 4490,
    testCountLabel: '13 Tests (~40 Params)',
    fasting: true,
    fastingText: '8–10 hrs Fasting',
    tat: '12–24 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['pcos plus', 'amh', 'hba1c'],
    tests: [
      { title: 'All PCOD Screening Tests (11)', params: ['CBC, Iron, Ferritin, Vit B12, Thyroid, FSH, LH, Prolactin, Estrogen, Progesterone, Insulin'] },
      { title: 'Plus Additions', params: ['AMH (Anti-Mullerian Hormone)', 'HbA1c with Avg Glucose'] }
    ]
  },
  {
    id: 'monsoon-fever-panel-advanced',
    kind: 'package',
    order: 26,
    featured: true,
    name: 'Monsoon Fever Panel Advanced (Rapid)',
    category: 'Fever Care',
    tier: 'Monsoon Rapid',
    price: 2899,
    testCountLabel: '15 Tests (~36 Params)',
    fasting: false,
    fastingText: 'No Fasting',
    tat: 'Same-Day Report',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: 'Rapid Monsoon',
    aliases: ['dengue', 'chikungunya', 'malaria', 'typhoid', 'fever'],
    tests: [
      { title: 'Vector-Borne Rapid Screen', params: ['Dengue NS1/IgG/IgM', 'Malaria Pf/Pv', 'Typhoid IgG/IgM', 'Chikungunya IgG/IgM'] },
      { title: 'Blood & Liver', params: ['CBC', 'CRP', 'ESR', 'SGOT', 'SGPT', 'SGOT/SGPT Ratio'] }
    ]
  },
  {
    id: 'complete-vitamins-profile',
    kind: 'package',
    order: 27,
    featured: false,
    name: 'Complete Vitamins Profile',
    category: 'Vitamins & Nutrition',
    tier: 'Comprehensive',
    price: 5990,
    testCountLabel: '14 Complete Vitamins',
    fasting: false,
    fastingText: 'No Fasting',
    tat: '24–48 Hrs',
    sample: 'Blood',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    aliases: ['all vitamins', 'vitamin a e k', 'biotin'],
    tests: [
      { title: 'Fat-Soluble Vitamins', params: ['Vitamin A', 'Vitamin E', 'Vitamin K', 'Vitamin D Total / D2 / D3'] },
      { title: 'B-Complex Vitamins', params: ['B1', 'B2', 'B3', 'B5', 'B6', 'B7 (Biotin)', 'B9 (Folic Acid)', 'B12'] }
    ]
  },
  {
    id: 'complete-health-toxic-tumour-cardiac',
    kind: 'package',
    order: 28,
    featured: false,
    name: 'Complete Health Check With Toxic Elements, Tumour & Cardiac Markers',
    category: 'General Wellness',
    tier: 'Executive',
    price: 4499,
    testCountLabel: '20 Tests (~110+ Params)',
    fasting: true,
    fastingText: '10–12 hrs Fasting',
    tat: '24–48 Hrs',
    sample: 'Blood & Urine',
    collectionMode: 'Free Home Collection',
    requiresCenter: false,
    badge: '110+ Params',
    aliases: ['executive', 'heavy metals', 'toxic elements', 'cea'],
    tests: [
      { title: 'Complete Organ & Vitamin Panels', params: ['CBC, HbA1c, Sugar, Lipid, LFT, RFT, Electrolytes, Calcium, Iron, Thyroid, Vit B12, Vit D, Urine Routine'] },
      { title: 'Cardiac, Tumour & Toxic Elements', params: ['hs-CRP, Apo A1, Apo B, Lipoprotein (a), CEA Tumour Marker, 22 Heavy Metals & Toxic Elements'] }
    ]
  }
];

// ============================================================================
// 4. ALL 45 REGULARLY NEEDED PATHOLOGY TESTS A–Z (INDICATIVE PUNE RATES)
// ============================================================================
const INDIVIDUAL_TESTS = [
  // Hematology
  { id: 't-cbc', kind: 'test', name: 'Complete Blood Count (CBC)', aliases: ['Hemogram', 'Hb', 'Platelets'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 299 },
  { id: 't-hemogram-esr', kind: 'test', name: 'Complete Hemogram with ESR', aliases: ['CBC ESR'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 399 },
  { id: 't-esr', kind: 'test', name: 'ESR (Erythrocyte Sedimentation Rate)', aliases: ['Sed Rate'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 120 },
  { id: 't-blood-group', kind: 'test', name: 'Blood Group & Rh Typing', aliases: ['ABO Rh'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 150 },
  { id: 't-pbs', kind: 'test', name: 'Peripheral Blood Smear (PBS)', aliases: ['Blood Smear'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 250 },
  { id: 't-ptinr', kind: 'test', name: 'PT / INR (Prothrombin Time)', aliases: ['Coagulation', 'Clotting'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 350 },
  { id: 't-retic', kind: 'test', name: 'Reticulocyte Count', aliases: ['Retic Count'], category: 'Hematology', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 280 },
  // Diabetes
  { id: 't-fbs', kind: 'test', name: 'Fasting Blood Sugar (FBS)', aliases: ['Sugar Fasting', 'Glucose Fasting'], category: 'Diabetes', sample: 'Blood', fasting: true, fastingText: '8–10 hrs Fasting', tat: '4 Hrs', price: 90 },
  { id: 't-ppbs', kind: 'test', name: 'Post Prandial Blood Sugar (PPBS)', aliases: ['Sugar PP', 'Post Meal Sugar'], category: 'Diabetes', sample: 'Blood', fasting: false, fastingText: '2 Hrs Post Meal', tat: '4 Hrs', price: 90 },
  { id: 't-rbs', kind: 'test', name: 'Random Blood Sugar (RBS)', aliases: ['Random Sugar'], category: 'Diabetes', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 90 },
  { id: 't-hba1c', kind: 'test', name: 'HbA1c with Average Blood Glucose', aliases: ['3 Month Sugar', 'Diabetes'], category: 'Diabetes', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 449 },
  { id: 't-insulin', kind: 'test', name: 'Fasting Insulin', aliases: ['Insulin Resistance'], category: 'Diabetes', sample: 'Blood', fasting: true, fastingText: '8–10 hrs Fasting', tat: '8 Hrs', price: 650 },
  // Thyroid
  { id: 't-thyroid', kind: 'test', name: 'Thyroid Profile Total (T3, T4, TSH)', aliases: ['TFT', 'Thyroid'], category: 'Thyroid', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6–8 Hrs', price: 499 },
  { id: 't-free-thyroid', kind: 'test', name: 'Free Thyroid Profile (FT3, FT4, TSH)', aliases: ['Free T3 T4'], category: 'Thyroid', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 750 },
  { id: 't-tsh', kind: 'test', name: 'TSH Ultrasensitive', aliases: ['Thyroid TSH'], category: 'Thyroid', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 250 },
  { id: 't-antitpo', kind: 'test', name: 'Anti-TPO Antibodies', aliases: ['Thyroid Antibodies'], category: 'Thyroid', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '12 Hrs', price: 950 },
  // Liver & Kidney
  { id: 't-lft', kind: 'test', name: 'Liver Function Test (LFT)', aliases: ['SGOT', 'SGPT', 'Bilirubin'], category: 'Liver & Kidney', sample: 'Blood', fasting: true, fastingText: '8–10 hrs Fasting', tat: '6–8 Hrs', price: 599 },
  { id: 't-kft', kind: 'test', name: 'Kidney Function Test (KFT / RFT)', aliases: ['Renal', 'Creatinine Panel'], category: 'Liver & Kidney', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6–8 Hrs', price: 599 },
  { id: 't-creatinine', kind: 'test', name: 'Serum Creatinine', aliases: ['Kidney Creatinine'], category: 'Liver & Kidney', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 180 },
  { id: 't-uric', kind: 'test', name: 'Serum Uric Acid', aliases: ['Gout', 'Joint Pain'], category: 'Liver & Kidney', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 180 },
  { id: 't-electro', kind: 'test', name: 'Serum Electrolytes (Na, K, Cl)', aliases: ['Sodium Potassium'], category: 'Liver & Kidney', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 399 },
  { id: 't-urine', kind: 'test', name: 'Urine Routine & Microscopy', aliases: ['Urine R/M', 'UTI'], category: 'Liver & Kidney', sample: 'Urine', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 150 },
  { id: 't-urine-culture', kind: 'test', name: 'Urine Culture & Sensitivity', aliases: ['UTI Culture'], category: 'Liver & Kidney', sample: 'Urine', fasting: false, fastingText: 'No Fasting', tat: '48 Hrs', price: 550 },
  { id: 't-microalb', kind: 'test', name: 'Urine Microalbumin', aliases: ['Diabetic Kidney'], category: 'Liver & Kidney', sample: 'Urine', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 450 },
  // Lipid & Cardiac
  { id: 't-lipid', kind: 'test', name: 'Lipid Profile (Cholesterol Panel)', aliases: ['Cholesterol', 'Heart', 'Triglycerides'], category: 'Lipid & Cardiac', sample: 'Blood', fasting: true, fastingText: '10–12 hrs Fasting', tat: '6–8 Hrs', price: 549 },
  { id: 't-hscrp', kind: 'test', name: 'hs-CRP (High Sensitivity CRP)', aliases: ['Cardiac CRP', 'Heart'], category: 'Lipid & Cardiac', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 550 },
  { id: 't-homocysteine', kind: 'test', name: 'Serum Homocysteine', aliases: ['Cardiac Risk'], category: 'Lipid & Cardiac', sample: 'Blood', fasting: true, fastingText: '8–10 hrs Fasting', tat: '12 Hrs', price: 999 },
  { id: 't-lpa', kind: 'test', name: 'Lipoprotein (a)', aliases: ['Lp(a)', 'Heart Risk'], category: 'Lipid & Cardiac', sample: 'Blood', fasting: true, fastingText: '10–12 hrs Fasting', tat: '12 Hrs', price: 850 },
  // Vitamins & Minerals
  { id: 't-vitd', kind: 'test', name: 'Vitamin D (25-OH Total)', aliases: ['Vit D3', 'Bone Vitamin'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8–12 Hrs', price: 999 },
  { id: 't-vitb12', kind: 'test', name: 'Vitamin B12', aliases: ['Vit B12', 'Nerve Vitamin'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8–12 Hrs', price: 699 },
  { id: 't-iron', kind: 'test', name: 'Iron Profile (Iron, TIBC, UIBC)', aliases: ['Anaemia Iron'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: true, fastingText: '8–10 hrs Fasting', tat: '8 Hrs', price: 650 },
  { id: 't-ferritin', kind: 'test', name: 'Serum Ferritin', aliases: ['Iron Stores', 'Hair Fall'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 599 },
  { id: 't-calcium', kind: 'test', name: 'Serum Calcium', aliases: ['Bone Calcium'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 180 },
  { id: 't-folic', kind: 'test', name: 'Folic Acid (Vitamin B9)', aliases: ['Folate'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 650 },
  { id: 't-magnesium', kind: 'test', name: 'Serum Magnesium', aliases: ['Muscle Cramps'], category: 'Vitamins & Minerals', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 350 },
  // Fever & Infection
  { id: 't-dengue-ns1', kind: 'test', name: 'Dengue NS1 Antigen Rapid', aliases: ['Dengue Early', 'Fever'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4–6 Hrs', price: 550 },
  { id: 't-dengue-ab', kind: 'test', name: 'Dengue IgG & IgM Rapid', aliases: ['Dengue Antibody'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4–6 Hrs', price: 650 },
  { id: 't-malaria', kind: 'test', name: 'Malaria Antigen (Pf & Pv)', aliases: ['MP Antigen', 'Fever'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 350 },
  { id: 't-widal', kind: 'test', name: 'Widal Test (Typhoid)', aliases: ['Typhoid'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 200 },
  { id: 't-typhidot', kind: 'test', name: 'Typhidot IgM', aliases: ['Typhoid Rapid'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '4–6 Hrs', price: 450 },
  { id: 't-crp', kind: 'test', name: 'C-Reactive Protein (CRP Quantitative)', aliases: ['Inflammation'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 350 },
  { id: 't-hbsag', kind: 'test', name: 'HBsAg (Hepatitis B)', aliases: ['Hepatitis B'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 300 },
  { id: 't-hiv', kind: 'test', name: 'HIV 1 & 2 Screening', aliases: ['HIV Rapid'], category: 'Fever & Infection', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 450 },
  // Hormones & Specialty
  { id: 't-testosterone', kind: 'test', name: 'Total Testosterone', aliases: ['Male Hormone'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'Morning Sample', tat: '8 Hrs', price: 550 },
  { id: 't-prolactin', kind: 'test', name: 'Prolactin (PRL)', aliases: ['Hormone'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'Morning Sample', tat: '8 Hrs', price: 450 },
  { id: 't-fsh', kind: 'test', name: 'FSH (Follicle Stimulating Hormone)', aliases: ['Fertility', 'PCOD'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 450 },
  { id: 't-lh', kind: 'test', name: 'LH (Luteinizing Hormone)', aliases: ['Fertility', 'PCOD'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 450 },
  { id: 't-amh', kind: 'test', name: 'AMH (Anti-Mullerian Hormone)', aliases: ['Ovarian Reserve'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '24 Hrs', price: 1799 },
  { id: 't-bhcg', kind: 'test', name: 'Beta HCG (Pregnancy Test)', aliases: ['Pregnancy Blood'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 550 },
  { id: 't-ra', kind: 'test', name: 'RA Factor (Rheumatoid)', aliases: ['Arthritis'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '6 Hrs', price: 350 },
  { id: 't-psa', kind: 'test', name: 'PSA Total (Prostate)', aliases: ['Prostate'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '8 Hrs', price: 650 },
  { id: 't-ca125', kind: 'test', name: 'CA-125 (Ovarian Marker)', aliases: ['Tumour Marker'], category: 'Hormones & Specialty', sample: 'Blood', fasting: false, fastingText: 'No Fasting', tat: '12 Hrs', price: 950 },
  { id: 't-stool', kind: 'test', name: 'Stool Routine Examination', aliases: ['Stool R/M'], category: 'Hormones & Specialty', sample: 'Stool', fasting: false, fastingText: 'No Fasting', tat: '4 Hrs', price: 150 }
];

// ============================================================================
// 5. IN-HOUSE CARDIAC, PULMONARY & AUDIOLOGY + PARTNERED IMAGING
// ============================================================================
const SCANS = [
  { id: 'scan-ecg', kind: 'scan', inHouse: true, name: '12-Lead Digital ECG', category: 'In-House Cardiology', price: 350, duration: '10 Mins', tat: 'Instant / Same-Day', sample: '12-Lead Tracing', fasting: false, fastingText: 'No Fasting', collectionMode: 'Center Visit Only', requiresCenter: true, desc: 'Resting digital electrocardiogram with cardiologist interpretation at our Ravet center.', prep: 'Wear loose clothing. Avoid applying lotion or oil on the chest area.' },
  { id: 'scan-tmt', kind: 'scan', inHouse: true, name: 'Treadmill Stress Test (TMT)', category: 'In-House Cardiology', price: 1500, duration: '35 Mins', tat: 'Same-Day Report', sample: 'Exercise Stress ECG', fasting: false, fastingText: 'Light Meal 2–3 Hrs Prior', collectionMode: 'Center Visit Only', requiresCenter: true, desc: 'Supervised cardiac exercise stress test evaluating coronary blood flow under exertion.', prep: 'Wear comfortable walking shoes & loose clothes. Avoid heavy meals, tea, coffee or smoking 2–3 hrs prior.' },
  { id: 'scan-pft', kind: 'scan', inHouse: true, name: 'Pulmonary Function Test (PFT)', category: 'In-House Pulmonary', price: 650, duration: '20 Mins', tat: 'Same-Day Report', sample: 'Spirometry', fasting: false, fastingText: 'Avoid Heavy Meal 2 Hrs Prior', collectionMode: 'Center Visit Only', requiresCenter: true, desc: 'Computerized spirometry assessing lung capacity & airflow for asthma, COPD & industrial fitness.', prep: 'Avoid smoking for 4–6 hrs before PFT. Consult your doctor about pausing inhalers.' },
  { id: 'scan-audio', kind: 'scan', inHouse: true, name: 'Pure Tone Audiometry', category: 'In-House Audiology', price: 500, duration: '20 Mins', tat: 'Same-Day Report', sample: 'Hearing Test', fasting: false, fastingText: 'No Fasting', collectionMode: 'Center Visit Only', requiresCenter: true, desc: 'Precision clinical & occupational hearing threshold assessment across frequencies.', prep: 'Avoid loud noise exposure (earphones/machinery) for 12–16 hours prior.' },
  { id: 'scan-2decho', kind: 'scan', inHouse: false, name: '2D Echocardiography (2D Echo)', category: 'Partnered Imaging', price: 1500, duration: '25 Mins', tat: 'Same-Day Report', sample: 'Cardiac Ultrasound', fasting: false, fastingText: 'No Fasting', collectionMode: 'Accredited Partner', requiresCenter: true, desc: 'Ultrasound imaging of heart chambers, valves, and pumping efficiency (LVEF).', prep: 'No fasting required. Carry previous ECG or cardiology notes.' },
  { id: 'scan-usg', kind: 'scan', inHouse: false, name: 'Ultrasonography (USG)', category: 'Partnered Imaging', price: 900, duration: '20 Mins', tat: 'Same-Day Report', sample: 'Ultrasound', fasting: true, fastingText: '6–8 Hrs Fasting + Full Bladder', collectionMode: 'Accredited Partner', requiresCenter: true, desc: 'Abdomen, Pelvis, KUB & Obstetric ultrasound coordinated with accredited radiology partners.', prep: 'Fast 6–8 hrs for upper abdomen; drink 3–4 glasses of water 1 hr prior for full bladder.' },
  { id: 'scan-xray', kind: 'scan', inHouse: false, name: 'Digital X-Ray', category: 'Partnered Imaging', price: 350, duration: '10 Mins', tat: 'Same-Day Report', sample: 'Digital Radiography', fasting: false, fastingText: 'No Fasting', collectionMode: 'Accredited Partner', requiresCenter: true, desc: 'Low-radiation digital chest, spine & joint radiography with radiologist reporting.', prep: 'Remove metallic jewelry around the scan area. Inform technician if pregnant.' }
];

const PACKAGE_CATEGORIES = [
  'All', 'General Wellness', 'Senior Wellness', 'Vitamins & Nutrition', 'Thyroid Care',
  'Diabetes & Metabolic', 'Cardiac Care', 'Bone & Joint', 'Fever Care',
  "Men's Hormones", "Women's Hormones", 'Life-Stage Screening', 'Oncology Screening'
];

// At line 932 — replace with 6–8 real reviews copied from your Google Business Profile:
const REVIEWS = [
  {
    name: 'Chaku Raut',
    text: 'Excellent experience at Vera Care Diagnostics! The staff is very polite and professional, the lab is clean and hygienic, and I received my report on time. Accurate results and very good service. Highly recommended! ⭐⭐⭐⭐⭐'
  },
  {
    name: 'Suman Biswas',
    text: 'Did full body check up for my dad and the experience was good, all the tests were done smoothly and they visited my house to take the blood sample which was actually very convenient for us. Experience was good, would recommend.'
  },
  {
    name: 'Sanket Thorave',
    text: 'On 04 October 2026 i had booked appointment for my Wife\'s health check-up early in the morning at 11 Am.Vera Care Diagnostic team reached on time at my residential address. Very professional service was given by the team. The reports were delivered on time also the charges were nominal and affordable. I would recommend everyone reading this review to consultant Vera Care Diagnostic for their Annual health checkup.'
  },
  {
    name: 'Akshay Chaudhari',
    text: 'Vera care Diagnostics is top-notch! The test process was completely seamless, and they have all facilities available in one place, including USG and stress testing. Perfect choice for individual tests or corporate wellness packages. Would definitely recommend!'
  },
  {
    name: 'Pallavi Bhandari',
    text: 'Best facility and the technician were very well trained, informative gave all pre and post guidance properly. Communication was good. Location is easy to reach.'
  },
  {
    name: 'Balkrushan Patil',
    text: 'I recently had a full body checkup at Vera Care Diagnostics in Ravet, and it was a life-saving decision. Thanks to their accurate and timely reporting, I discovered some health issues early before they could turn into something more serious.The entire staff is incredibly friendly, professional, and well-mannered. On top of the fantastic experience, they offered me a 35% discount, which made the comprehensive health checkup very affordable. I am highly grateful to the team for their excellent service and strongly recommend them to anyone looking for reliable diagnostic services in the area!'
  },
  {
    name: 'Geeta Joshi',
    text: 'Very good service. Very co operative staff. Specially for elderly people. Accurate reports. Best for early home visit. Highly recommended.'
  },
  {
    name: 'Santhosh Kumar',
    text: 'Excellent Service by Vera Care diagnostic Mrs. Bhairavi Madem. She explained very neet how it\'s work, Very Good Excellent, Suggest to visit for TMT'
  }
];

const ReviewsCarousel = ({ reviews, mapsUrl, rating, reviewCount }) => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const total = reviews.length;
  const extended = [...reviews, ...reviews];

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const nextSlide = () => {
    setAnimate(true);
    setIndex((prev) => (prev >= total ? total : prev + 1));
  };

  const prevSlide = () => {
    if (index === 0) {
      setAnimate(false);
      setIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
          setIndex(total - 1);
        });
      });
    } else {
      setAnimate(true);
      setIndex((prev) => prev - 1);
    }
  };

  // Auto-scroll every 4 seconds; resets after manual arrow click and pauses on hover
  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex((prev) => (prev >= total ? total : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, total, index]);

  const handleTransitionEnd = () => {
    if (index >= total) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const activeDot = index % total;

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Header + Manual Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#212121]">
            {/* Verified Ravet &amp; PCMC Reviews ({rating}★ on Google) */}
            Why Thousands of People Trust on Vera Care Diagnostics ({rating}★ on Google)
          </h3>
          <p className="text-xs text-[#666666]">
            Trusted by families across Pimpri-Chinchwad &amp; Pune
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#1AAB2A] hover:underline inline-flex items-center gap-1 mr-2"
          >
            Read All Reviews on Google <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous review"
            className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF6F61] hover:text-[#FF6F61] flex items-center justify-center shadow-xs transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next review"
            className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF6F61] hover:text-[#FF6F61] flex items-center justify-center shadow-xs transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3-Card Sliding Track */}
      <div className="overflow-hidden -mx-2.5">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex ${animate ? 'transition-transform duration-500 ease-out' : ''}`}
          style={{ transform: `translateX(-${index * (100 / visibleCount)}%)` }}
        >
          {extended.map((r, idx) => (
            <div
              key={`${r.name}-${idx}`}
              className="shrink-0 px-2.5"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <div className="h-full bg-white p-5 rounded-xl border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-amber-400 text-sm">★★★★★</span>
                    <span className="text-[10px] font-bold text-[#666666] bg-[#F1F4F6] px-2 py-0.5 rounded-full">
                      Google Review
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#212121] leading-relaxed">&ldquo;{r.text}&rdquo;</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-xs flex items-center justify-between">
                  <span className="font-bold text-[#212121]">{r.name}</span>
                  <span className="text-[#666666]">{r.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Dots */}
      <div className="flex justify-center gap-1.5 pt-1">
        {reviews.map((r, idx) => (
          <button
            key={r.name + idx}
            type="button"
            onClick={() => {
              setAnimate(true);
              setIndex(idx);
            }}
            aria-label={`Show review ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              activeDot === idx ? 'w-6 bg-[#FF6F61]' : 'w-2 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

const TpaCarousel = ({ partners }) => {
  const [visibleCount, setVisibleCount] = useState(4);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const total = partners.length;
  const extended = [...partners, ...partners];

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 768) setVisibleCount(2);
      else if (window.innerWidth < 1024) setVisibleCount(3);
      else setVisibleCount(4);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const nextSlide = () => {
    setAnimate(true);
    setIndex((prev) => (prev >= total ? total : prev + 1));
  };

  const prevSlide = () => {
    if (index === 0) {
      setAnimate(false);
      setIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
          setIndex(total - 1);
        });
      });
    } else {
      setAnimate(true);
      setIndex((prev) => prev - 1);
    }
  };

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex((prev) => (prev >= total ? total : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, total, index]);

  const handleTransitionEnd = () => {
    if (index >= total) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const activeDot = index % total;

  return (
    <section
      className="bg-white border-y border-[#E5E7EB] py-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF6F61]">
              Trusted Insurance &amp; Digital Health Network
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-[#212121] mt-0.5">
              Empaneled TPAs, Insurance Networks &amp; Online Aggregators
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous TPA partner"
              className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF6F61] hover:text-[#FF6F61] flex items-center justify-center shadow-xs transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next TPA partner"
              className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] hover:border-[#FF6F61] hover:text-[#FF6F61] flex items-center justify-center shadow-xs transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden -mx-2">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex ${animate ? 'transition-transform duration-500 ease-out' : ''}`}
            style={{ transform: `translateX(-${index * (100 / visibleCount)}%)` }}
          >
            {extended.map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="shrink-0 px-2"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#F1F4F6] border border-[#E5E7EB] h-full">
                  <TpaLogoBadge partner={partner} />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#212121] truncate">{partner.name}</p>
                    <p className="text-[11px] text-[#666666] truncate">{partner.tag}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-1.5">
          {partners.map((p, idx) => (
            <button
              key={p.name + idx}
              type="button"
              onClick={() => {
                setAnimate(true);
                setIndex(idx);
              }}
              aria-label={`Show ${p.name}`}
              className={`h-2 rounded-full transition-all ${
                activeDot === idx ? 'w-6 bg-[#FF6F61]' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// HEALTHSCORE 
const HealthScoreAssessment = ({ cart, addToCart, setCartOpen, renderPackageCard }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [age, setAge] = useState('25–35');
  const [gender, setGender] = useState('Male');
  const [weightStatus, setWeightStatus] = useState('Healthy Weight');
  const [existing, setExisting] = useState(['None']);
  const [habits, setHabits] = useState([]);
  const [symptoms, setSymptoms] = useState([]);
  const [history, setHistory] = useState([]);
  const [lastCheckup, setLastCheckup] = useState('6–12 months ago');

  // Dynamic follow-up answers (only asked when triggered)
  const [followUp, setFollowUp] = useState({
    feverDays: '1–3 Days',
    chestExertion: 'Only at rest / stress',
    breathingYears: 'Occasional / < 5 yrs',
    liverAcidityFreq: 'Occasionally (1–2x/week)',
    pcodGoal: 'Hormonal symptoms (acne / weight)',
    diabetesCheck: 'Over 6 months ago / Never'
  });

  const [showResult, setShowResult] = useState(false);

  const toggleMulti = (list, setList, val, noneLabel = 'None') => {
    if (val === noneLabel) {
      setList([noneLabel]);
      return;
    }
    const cleaned = list.filter((x) => x !== noneLabel);
    setList(cleaned.includes(val) ? cleaned.filter((x) => x !== val) : [...cleaned, val]);
  };

  // Conditional follow-up triggers based on Steps 1–3
  const triggers = {
    fever: symptoms.includes('Recent Fever'),
    cardiac:
      symptoms.includes('Chest Discomfort/Breathlessness') ||
      existing.includes('High BP / High Cholesterol') ||
      (habits.includes('Smoking') && (age === '36–50' || age === '50+')),
    breathing: habits.includes('Smoking') || existing.includes('Asthma / Breathing Issue'),
    liverAcidity:
      symptoms.includes('Chronic Acidity / Bloating') ||
      existing.includes('Fatty Liver') ||
      habits.includes('Regular Alcohol') ||
      habits.includes('Junk/Oily Food'),
    pcod: gender === 'Female' && symptoms.includes('Irregular Periods/PCOD concerns'),
    diabetes:
      existing.includes('Diabetes / Pre-Diabetes') ||
      symptoms.includes('Frequent Thirst/Urination')
  };

  const hasFollowUps = Object.values(triggers).some(Boolean);
  const activeSteps = [
    'profile',
    'habits',
    'symptoms',
    ...(hasFollowUps ? ['followup'] : []),
    'history',
    'checkup'
  ];

  const safeStepIdx = Math.min(stepIndex, activeSteps.length - 1);
  const currentStepKey = activeSteps[safeStepIdx];

  const resultData = useMemo(() => {
    const cleanExisting = existing.filter((x) => x !== 'None');
    const cleanHabits = habits.filter((x) => x !== 'None / Healthy Routine');
    const cleanSymptoms = symptoms.filter((x) => x !== 'None');
    const cleanHistory = history.filter((x) => x !== 'None');

    // 4 Organ / System Sub-Scores (0–100)
    let heartLung = 96;
    let metabolicLiver = 96;
    let hormoneVitality = 96;
    let preventiveCare = 92;

    // Age & Weight adjustments
    if (age === '36–50') {
      heartLung -= 6;
      metabolicLiver -= 5;
      preventiveCare -= 4;
    } else if (age === '50+') {
      heartLung -= 12;
      metabolicLiver -= 10;
      hormoneVitality -= 8;
      preventiveCare -= 8;
    }

    if (weightStatus === 'Overweight') {
      metabolicLiver -= 9;
      heartLung -= 5;
    } else if (weightStatus === 'Obese / High Belly Fat') {
      metabolicLiver -= 16;
      heartLung -= 10;
      hormoneVitality -= 5;
    }

    // Existing Conditions
    if (cleanExisting.includes('Diabetes / Pre-Diabetes')) {
      metabolicLiver -= 14;
      heartLung -= 6;
    }
    if (cleanExisting.includes('High BP / High Cholesterol')) {
      heartLung -= 14;
      metabolicLiver -= 10;
    }
    if (cleanExisting.includes('Fatty Liver')) {
      metabolicLiver -= 16;
    }
    if (cleanExisting.includes('Thyroid Disorder')) {
      hormoneVitality -= 12;
      metabolicLiver -= 4;
    }
    if (cleanExisting.includes('Asthma / Breathing Issue')) {
      heartLung -= 12;
    }

    // Weighted Habits
    if (cleanHabits.includes('Smoking')) heartLung -= 18;
    if (cleanHabits.includes('Regular Alcohol')) metabolicLiver -= 14;
    if (cleanHabits.includes('Zero Exercise')) {
      metabolicLiver -= 9;
      heartLung -= 7;
    }
    if (cleanHabits.includes('Junk/Oily Food')) metabolicLiver -= 10;
    if (cleanHabits.includes('Poor Sleep (<6 hrs)')) {
      hormoneVitality -= 10;
      heartLung -= 4;
    }
    if (cleanHabits.includes('High Stress')) {
      heartLung -= 8;
      hormoneVitality -= 6;
    }
    if (cleanHabits.includes('Long Screen/Desk Hours')) {
      hormoneVitality -= 6;
      metabolicLiver -= 4;
    }

    // Weighted Symptoms
    if (cleanSymptoms.includes('Chest Discomfort/Breathlessness')) heartLung -= 20;
    if (cleanSymptoms.includes('Frequent Thirst/Urination')) metabolicLiver -= 14;
    if (cleanSymptoms.includes('Chronic Acidity / Bloating')) metabolicLiver -= 11;
    if (cleanSymptoms.includes('Recent Fever')) hormoneVitality -= 12;
    if (cleanSymptoms.includes('Persistent Fatigue/Weakness')) hormoneVitality -= 10;
    if (cleanSymptoms.includes('Hair Fall/Weight Change')) hormoneVitality -= 8;
    if (cleanSymptoms.includes('Irregular Periods/PCOD concerns')) hormoneVitality -= 10;
    if (cleanSymptoms.includes('Joint/Body Pain')) hormoneVitality -= 8;
    if (cleanSymptoms.includes('Hearing Difficulty / Ear Ringing')) hormoneVitality -= 7;

    // Family History
    if (cleanHistory.includes('Heart Disease/BP / High Cholesterol')) heartLung -= 10;
    if (cleanHistory.includes('Diabetes')) metabolicLiver -= 9;
    if (cleanHistory.includes('Fatty Liver / Gallbladder')) metabolicLiver -= 7;
    if (cleanHistory.includes('Thyroid')) hormoneVitality -= 6;
    if (cleanHistory.includes('Arthritis')) hormoneVitality -= 6;
    if (cleanHistory.includes('Cancer')) preventiveCare -= 10;

    // Dynamic Follow-Up Severity Multipliers
    if (triggers.fever && followUp.feverDays === '4+ Days / Recurring') {
      hormoneVitality -= 10;
    }
    if (triggers.cardiac && followUp.chestExertion === 'Yes, on exertion') {
      heartLung -= 12;
    }
    if (triggers.breathing && followUp.breathingYears === 'Regular / 5+ yrs or chronic cough') {
      heartLung -= 8;
    }
    if (triggers.liverAcidity && followUp.liverAcidityFreq === 'Frequent / Daily') {
      metabolicLiver -= 9;
    }
    if (triggers.diabetes && followUp.diabetesCheck === 'Over 6 months ago / Never') {
      preventiveCare -= 12;
      metabolicLiver -= 5;
    }

    // Age-Relative Preventive Checkup Bonus / Deduction
    if (lastCheckup === 'Within 6 months') preventiveCare += 6;
    else if (lastCheckup === '6–12 months ago') preventiveCare += 0;
    else if (lastCheckup === '>1 year ago') preventiveCare -= age === '50+' ? 14 : 8;
    else if (lastCheckup === 'Never') preventiveCare -= age === '50+' ? 22 : age === '36–50' ? 15 : 8;

    const clamp = (v) => Math.max(20, Math.min(98, Math.round(v)));
    const subScores = [
      { label: 'Heart, Lipid & Lung', score: clamp(heartLung) },
      { label: 'Liver, Acidity & Metabolic', score: clamp(metabolicLiver) },
      { label: 'Hormones, Vitamins & Joints', score: clamp(hormoneVitality) },
      { label: 'Preventive Readiness', score: clamp(preventiveCare) }
    ];

    const score = clamp(
      subScores[0].score * 0.3 +
        subScores[1].score * 0.3 +
        subScores[2].score * 0.25 +
        subScores[3].score * 0.15
    );

    const band =
      score >= 80
        ? { label: 'Optimal', color: '#1AAB2A', bg: 'bg-[#E8F8EC] text-[#1AAB2A]' }
        : score >= 55
        ? { label: 'Moderate Risk', color: '#F59E0B', bg: 'bg-amber-50 text-amber-700' }
        : { label: 'Needs Attention', color: '#FF6F61', bg: 'bg-[#FFF4F2] text-[#FF6F61]' };

    // Dynamic Clinical Insights
    const insights = [];
    if (triggers.cardiac || cleanHistory.includes('Heart Disease/BP / High Cholesterol')) {
      insights.push(
        followUp.chestExertion === 'Yes, on exertion'
          ? 'Priority Cardiac Check: Exertional chest tightness/breathlessness warrants prompt doctor evaluation along with In-House ECG, TMT Stress Test, Lipid Profile & hs-CRP.'
          : 'Cardiovascular & Lipid Watch: Blood pressure, high cholesterol, or cardiac risk factors benefit from Lipid Profile, hs-CRP & 12-Lead ECG.'
      );
    }
    if (triggers.liverAcidity || weightStatus !== 'Healthy Weight' || cleanHistory.includes('Fatty Liver / Gallbladder')) {
      insights.push(
        'Fatty Liver, Acidity & Lipid Alert: Chronic acidity, alcohol, belly fat, or oily food commonly link to Fatty Liver & elevated Triglycerides—screen with LFT + GGT, Lipid Profile & Abdomen USG.'
      );
    }
    if (triggers.fever) {
      insights.push(
        followUp.feverDays === '4+ Days / Recurring'
          ? 'Extended Fever (4+ Days): Rule out Dengue, Malaria & Typhoid together using Dengue NS1/IgM, Malaria Antigen, TyphiDot & CBC Platelets.'
          : 'Early Fever (1–3 Days): Dengue NS1 Antigen and CBC (Platelets) give the clearest early picture.'
      );
    }
    if (triggers.breathing) {
      insights.push(
        'Lung Capacity & Airway Check: Smoking or breathing issues directly impact lung airflow—an In-House PFT (Spirometry) checks early airway restriction.'
      );
    }
    if (triggers.diabetes) {
      insights.push(
        'Diabetes & Kidney Protection: Monitor 3-month average sugar (HbA1c), Fasting Insulin, and Urine Microalbumin to protect kidneys and nerves.'
      );
    }
    if (triggers.pcod) {
      insights.push(
        followUp.pcodGoal === 'Planning pregnancy / fertility check'
          ? 'Fertility & PCOD Evaluation: AMH, Estradiol, LH, FSH, Prolactin & Free Thyroid give complete clarity for conception planning.'
          : 'PCOD & Hormonal Balance: Evaluating LH, FSH, Prolactin, Insulin, Thyroid & Ferritin helps guide targeted PCOD care.'
      );
    }
    if (cleanSymptoms.includes('Hearing Difficulty / Ear Ringing')) {
      insights.push('Hearing Check: In-House Pure Tone Audiometry measures hearing thresholds across frequencies in 20 minutes.');
    }
    if (insights.length < 3) {
      insights.push(
        'Micronutrient & Preventive Baseline: Desk hours, stress, or fatigue often reflect Vitamin D, Vitamin B12, Ferritin, or Thyroid imbalances.'
      );
    }

    // Dynamic Package Matching
    const recIds = [];
    if (age === '50+') recIds.push(gender === 'Female' ? 'senior-citizen-female' : 'senior-citizen-male');
    if (triggers.fever) {
      recIds.push(followUp.feverDays === '4+ Days / Recurring' ? 'monsoon-fever-panel-advanced' : 'basic-fever-profile');
    }
    if (triggers.pcod) {
      recIds.push(followUp.pcodGoal === 'Planning pregnancy / fertility check' ? 'pcod-screening-plus' : 'pcod-screening-package');
    }
    if (triggers.cardiac || cleanHistory.includes('Heart Disease/BP / High Cholesterol')) {
      recIds.push(followUp.chestExertion === 'Yes, on exertion' ? 'cardiac-risk-markers' : 'cardiac-profile-basic');
    }
    if (triggers.diabetes || cleanHistory.includes('Diabetes')) {
      recIds.push(followUp.diabetesCheck === 'Over 6 months ago / Never' ? 'advanced-diabetes-profile' : 'regular-diabetes-profile');
    }
    if (triggers.liverAcidity || weightStatus !== 'Healthy Weight') {
      recIds.push('complete-health-package');
    }
    if (cleanSymptoms.includes('Joint/Body Pain') || cleanHistory.includes('Arthritis')) {
      recIds.push('basic-arthritis-profile');
    }
    if (recIds.length < 2) recIds.push('complete-health-package');
    if (recIds.length < 3) recIds.push('basic-health-screening');

    const recPackages = [...new Set(recIds)]
      .slice(0, 3)
      .map((id) => PACKAGES.find((p) => p.id === id))
      .filter(Boolean);

    // Dynamic Individual Tests & In-House Scans
    const allItems = [...INDIVIDUAL_TESTS, ...SCANS];
    const itemIds = [];
    if (triggers.liverAcidity || weightStatus !== 'Healthy Weight') itemIds.push('t-lft', 't-lipid', 'scan-usg');
    if (triggers.cardiac) {
      itemIds.push('scan-ecg', 't-lipid', 't-hscrp');
      if (followUp.chestExertion === 'Yes, on exertion') itemIds.unshift('scan-tmt');
    }
    if (triggers.breathing) itemIds.push('scan-pft');
    if (triggers.fever) {
      itemIds.push('t-dengue-ns1', 't-cbc');
      if (followUp.feverDays === '4+ Days / Recurring') itemIds.push('t-malaria', 't-typhidot');
    }
    if (triggers.diabetes) itemIds.push('t-hba1c', 't-microalb');
    if (triggers.pcod && followUp.pcodGoal === 'Planning pregnancy / fertility check') itemIds.push('t-amh');
    if (cleanExisting.includes('Thyroid Disorder')) itemIds.push('t-free-thyroid');
    if (cleanSymptoms.includes('Hearing Difficulty / Ear Ringing')) itemIds.push('scan-audio');
    if (cleanSymptoms.includes('Persistent Fatigue/Weakness') || cleanSymptoms.includes('Hair Fall/Weight Change')) {
      itemIds.push('t-vitb12', 't-vitd', 't-ferritin', 't-thyroid');
    }
    itemIds.push('t-cbc', 't-hba1c', 't-lipid', 't-thyroid');

    const recItems = [...new Set(itemIds)]
      .slice(0, 6)
      .map((id) => allItems.find((x) => x.id === id))
      .filter(Boolean);

    return { score, band, subScores, insights: insights.slice(0, 4), recPackages, recItems };
  }, [age, gender, weightStatus, existing, habits, symptoms, history, lastCheckup, followUp, triggers]);

  const circumference = 2 * Math.PI * 52;
  const strokeOffset = circumference - (resultData.score / 100) * circumference;

  const symptomOptions = [
    'Persistent Fatigue/Weakness',
    'Chronic Acidity / Bloating',
    'Joint/Body Pain',
    'Hair Fall/Weight Change',
    'Frequent Thirst/Urination',
    'Chest Discomfort/Breathlessness',
    'Recent Fever',
    ...(gender === 'Female' ? ['Irregular Periods/PCOD concerns'] : []),
    ...(age === '36–50' || age === '50+' ? ['Hearing Difficulty / Ear Ringing'] : []),
    'None'
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-xs font-bold uppercase text-[#FF6F61]">Dynamic Health Risk Assessment</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#212121]">Know Your Health Score</h1>
          </div>
          {!showResult && (
            <span className="text-xs font-bold bg-[#FFF4F2] text-[#FF6F61] px-3 py-1 rounded-full">
              Step {safeStepIdx + 1} of {activeSteps.length}
            </span>
          )}
        </div>

        {!showResult ? (
          <div className="space-y-6">
            <div className="w-full h-2 bg-[#F1F4F6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF6F61] transition-all duration-300"
                style={{ width: `${((safeStepIdx + 1) / activeSteps.length) * 100}%` }}
              />
            </div>

            {currentStepKey === 'profile' && (
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-bold text-[#212121] mb-2">1. Select Your Age Group</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {['<25', '25–35', '36–50', '50+'].map((a) => (
                      <button key={a} type="button" onClick={() => setAge(a)} className={`p-3 rounded-xl border text-sm font-bold transition ${age === a ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB] hover:border-[#FF6F61]'}`}>
                        {a} Years
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-sm font-bold text-[#212121] mb-2">Gender</p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['Male', 'Female'].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => {
                            setGender(g);
                            if (g === 'Male') {
                              setSymptoms((prev) => prev.filter((s) => s !== 'Irregular Periods/PCOD concerns'));
                            }
                          }}
                          className={`p-3 rounded-xl border text-sm font-bold transition ${gender === g ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#212121] mb-2">Body Weight / BMI Feel</p>
                    <div className="grid grid-cols-3 gap-2">
                      {['Healthy Weight', 'Overweight', 'Obese / High Belly Fat'].map((w) => (
                        <button key={w} type="button" onClick={() => setWeightStatus(w)} className={`p-2.5 rounded-xl border text-xs font-bold transition ${weightStatus === w ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}>
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#212121] mb-2">Any Existing / Diagnosed Conditions? (Select all that apply)</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {['None', 'Diabetes / Pre-Diabetes', 'High BP / High Cholesterol', 'Fatty Liver', 'Thyroid Disorder', 'Asthma / Breathing Issue'].map((c) => (
                      <button key={c} type="button" onClick={() => toggleMulti(existing, setExisting, c)} className={`p-3 rounded-xl border text-xs font-semibold text-left flex items-center justify-between ${existing.includes(c) ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}>
                        <span>{c}</span>
                        {existing.includes(c) && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStepKey === 'habits' && (
              <div>
                <p className="text-sm font-bold text-[#212121] mb-2.5">2. Lifestyle &amp; Daily Habits (Select all that apply)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {['High Stress', 'Poor Sleep (<6 hrs)', 'Junk/Oily Food', 'Zero Exercise', 'Smoking', 'Regular Alcohol', 'Long Screen/Desk Hours', 'None / Healthy Routine'].map((h) => (
                    <button key={h} type="button" onClick={() => toggleMulti(habits, setHabits, h, 'None / Healthy Routine')} className={`p-3 rounded-xl border text-xs sm:text-sm font-semibold text-left flex items-center justify-between ${habits.includes(h) ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}>
                      <span>{h}</span>
                      {habits.includes(h) && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStepKey === 'symptoms' && (
              <div>
                <p className="text-sm font-bold text-[#212121] mb-2.5">3. Current Symptoms (Tailored to your profile)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {symptomOptions.map((s) => (
                    <button key={s} type="button" onClick={() => toggleMulti(symptoms, setSymptoms, s)} className={`p-3 rounded-xl border text-xs sm:text-sm font-semibold text-left flex items-center justify-between ${symptoms.includes(s) ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}>
                      <span>{s}</span>
                      {symptoms.includes(s) && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStepKey === 'followup' && (
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#0B4F6C] bg-[#ECF8F9] px-2.5 py-0.5 rounded-full">
                    Smart Follow-Up Questions
                  </span>
                  <p className="text-sm font-bold text-[#212121] mt-1.5">
                    A quick check based on your previous answers for sharper recommendations:
                  </p>
                </div>

                {triggers.liverAcidity && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#212121]">How often do acidity, bloating, or fatty-food/alcohol liver triggers occur?</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {['Occasionally (1–2x/week)', 'Frequent / Daily'].map((opt) => (
                        <button key={opt} type="button" onClick={() => setFollowUp({ ...followUp, liverAcidityFreq: opt })} className={`p-2.5 rounded-lg border text-xs font-bold ${followUp.liverAcidityFreq === opt ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'bg-white border-[#E5E7EB]'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {triggers.cardiac && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#212121]">Do you notice chest tightness or breathlessness while walking or climbing stairs?</p>
                    <div className="grid sm:grid-cols-3 gap-2">
                      {['Yes, on exertion', 'Only at rest / stress', 'No'].map((opt) => (
                        <button key={opt} type="button" onClick={() => setFollowUp({ ...followUp, chestExertion: opt })} className={`p-2.5 rounded-lg border text-xs font-bold ${followUp.chestExertion === opt ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'bg-white border-[#E5E7EB]'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {triggers.breathing && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#212121]">Smoking / breathing discomfort history?</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {['Occasional / < 5 yrs', 'Regular / 5+ yrs or chronic cough'].map((opt) => (
                        <button key={opt} type="button" onClick={() => setFollowUp({ ...followUp, breathingYears: opt })} className={`p-2.5 rounded-lg border text-xs font-bold ${followUp.breathingYears === opt ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'bg-white border-[#E5E7EB]'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {triggers.fever && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#212121]">How many days have you had fever?</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {['1–3 Days', '4+ Days / Recurring'].map((opt) => (
                        <button key={opt} type="button" onClick={() => setFollowUp({ ...followUp, feverDays: opt })} className={`p-2.5 rounded-lg border text-xs font-bold ${followUp.feverDays === opt ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'bg-white border-[#E5E7EB]'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {triggers.diabetes && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#212121]">When did you last test HbA1c &amp; Urine Microalbumin?</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {['Within 6 months', 'Over 6 months ago / Never'].map((opt) => (
                        <button key={opt} type="button" onClick={() => setFollowUp({ ...followUp, diabetesCheck: opt })} className={`p-2.5 rounded-lg border text-xs font-bold ${followUp.diabetesCheck === opt ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'bg-white border-[#E5E7EB]'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {triggers.pcod && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[#212121]">What is your primary goal for PCOD / hormone testing?</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {['Hormonal symptoms (acne / weight)', 'Planning pregnancy / fertility check'].map((opt) => (
                        <button key={opt} type="button" onClick={() => setFollowUp({ ...followUp, pcodGoal: opt })} className={`p-2.5 rounded-lg border text-xs font-bold ${followUp.pcodGoal === opt ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'bg-white border-[#E5E7EB]'}`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {currentStepKey === 'history' && (
              <div>
                <p className="text-sm font-bold text-[#212121] mb-2.5">Family Medical History (Select all that apply)</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {['Diabetes', 'Heart Disease/BP / High Cholesterol', 'Thyroid', 'Fatty Liver / Gallbladder', 'Arthritis', 'Cancer', 'None'].map((f) => (
                    <button key={f} type="button" onClick={() => toggleMulti(history, setHistory, f)} className={`p-3 rounded-xl border text-xs sm:text-sm font-semibold text-left flex items-center justify-between ${history.includes(f) ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}>
                      <span>{f}</span>
                      {history.includes(f) && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStepKey === 'checkup' && (
              <div>
                <p className="text-sm font-bold text-[#212121] mb-2.5">When was your last full health checkup?</p>
                <div className="grid grid-cols-2 gap-3">
                  {['Within 6 months', '6–12 months ago', '>1 year ago', 'Never'].map((c) => (
                    <button key={c} type="button" onClick={() => setLastCheckup(c)} className={`p-3.5 rounded-xl border text-sm font-bold ${lastCheckup === c ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB]'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4 border-t border-gray-100">
              <button type="button" disabled={safeStepIdx === 0} onClick={() => setStepIndex(Math.max(0, safeStepIdx - 1))} className="px-4 py-2 text-xs font-bold text-[#666666] disabled:opacity-40">
                ← Previous
              </button>
              {safeStepIdx < activeSteps.length - 1 ? (
                <button type="button" onClick={() => setStepIndex(safeStepIdx + 1)} className="px-6 py-2.5 bg-[#FF6F61] hover:bg-[#E85A4F] text-white text-sm font-bold rounded-lg">
                  Next Step →
                </button>
              ) : (
                <button type="button" onClick={() => setShowResult(true)} className="px-6 py-2.5 bg-[#1AAB2A] hover:bg-green-700 text-white text-sm font-bold rounded-lg">
                  Calculate My Health Score
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Circular Gauge + 4 Organ Sub-Scores + Insights */}
            <div className="grid lg:grid-cols-12 gap-6 bg-[#F1F4F6] rounded-2xl p-6">
              <div className="lg:col-span-4 flex flex-col items-center justify-center bg-white rounded-xl p-5 border border-[#E5E7EB]">
                <div className="relative w-36 h-36">
                  <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" stroke="#E5E7EB" strokeWidth="10" fill="none" />
                    <circle
                      cx="60" cy="60" r="52"
                      stroke={resultData.band.color}
                      strokeWidth="10"
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeOffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-[#212121]">{resultData.score}</span>
                    <span className="text-[11px] text-[#666666]">out of 100</span>
                  </div>
                </div>
                <span className={`mt-2 px-3 py-1 rounded-full text-xs font-extrabold ${resultData.band.bg}`}>
                  {resultData.band.label}
                </span>

                {/* 4 Organ Sub-Scores */}
                <div className="w-full mt-4 pt-4 border-t border-gray-100 space-y-2.5">
                  {resultData.subScores.map((sub) => (
                    <div key={sub.label}>
                      <div className="flex justify-between text-[11px] font-bold text-[#212121] mb-1">
                        <span>{sub.label}</span>
                        <span>{sub.score}/100</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            sub.score >= 80 ? 'bg-[#1AAB2A]' : sub.score >= 55 ? 'bg-amber-500' : 'bg-[#FF6F61]'
                          }`}
                          style={{ width: `${sub.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg text-[#212121]">Your Personalized Clinical Insights</h2>
                  <button type="button" onClick={() => { setShowResult(false); setStepIndex(0); }} className="text-xs font-bold text-[#FF6F61] flex items-center gap-1 hover:underline">
                    <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                  </button>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#212121]">
                  {resultData.insights.map((ins) => (
                    <li key={ins} className="bg-white p-3.5 rounded-xl border border-[#E5E7EB] flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-[#FF6F61] shrink-0 mt-0.5" /> <span>{ins}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-[#666666] pt-1">
                  *Disclaimer: This wellness score is an educational preventive screening guide and not a medical diagnosis. Please consult a qualified physician for medical advice.
                </p>
              </div>
            </div>

            {/* Recommended Packages */}
            <div>
              <h3 className="text-lg font-bold text-[#212121] mb-4">Recommended Vera Care Packages for You</h3>
              <div className="grid md:grid-cols-3 gap-5">
                {resultData.recPackages.map((pkg) => renderPackageCard(pkg))}
              </div>
            </div>

            {/* Recommended Individual Tests & In-House Scans */}
            <div>
              <h3 className="text-lg font-bold text-[#212121] mb-3">Recommended Tests &amp; Scans</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {resultData.recItems.map((t) => {
                  const inCart = cart.some((c) => c.id === t.id);
                  return (
                    <div key={t.id} className="p-4 rounded-xl border border-[#E5E7EB] bg-white flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#0B4F6C] bg-[#ECF8F9] px-2 py-0.5 rounded">
                          {t.inHouse ? 'In-House Scan' : t.category}
                        </span>
                        <p className="font-bold text-xs sm:text-sm text-[#212121] mt-1.5">{t.name}</p>
                        <p className="text-[11px] text-[#666666] mt-0.5">{t.fastingText} • {t.tat}</p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                        <span className="font-extrabold text-sm text-[#212121]">₹{t.price}</span>
                        <button
                          type="button"
                          onClick={() => (inCart ? setCartOpen(true) : addToCart(t, 1))}
                          className={`px-3 py-1 text-white text-xs font-bold rounded-lg ${inCart ? 'bg-[#1AAB2A]' : 'bg-[#FF6F61] hover:bg-[#E85A4F]'}`}
                        >
                          {inCart ? 'Added ✓' : '+ Add'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Routing
  const [page, setPage] = useState('home');
  const [detailItem, setDetailItem] = useState(PACKAGES[1]);
  const [pkgCategory, setPkgCategory] = useState('All');

  // Header & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cart, Multi-Member Family Selector, VERA15 First-Time Discount & Compare
  const [cart, setCart] = useState([]);
  const [cardMembers, setCardMembers] = useState({}); // { [itemId]: 1 | 2 | 3 | 4 }
  const [vera15Applied, setVera15Applied] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Modals & Toast
  const [cartOpen, setCartOpen] = useState(false);
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [customPkgOpen, setCustomPkgOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const navigate = (target, opts = {}) => {
    if (opts.item) setDetailItem(opts.item);
    if (opts.category) setPkgCategory(opts.category);
    setPage(target);
    setMobileMenuOpen(false);
    setSearchFocused(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.location.hash = target === 'detail' && opts.item ? `detail/${opts.item.id}` : target;
    } catch (_) {}
  };

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h.startsWith('detail/')) {
        const id = h.replace('detail/', '');
        const found = [...PACKAGES, ...INDIVIDUAL_TESTS, ...SCANS].find((x) => x.id === id);
        if (found) setDetailItem(found);
        setPage('detail');
      } else if (['home', 'services', 'health-score', 'packages', 'tests', 'scans', 'corporate', 'contact'].includes(h)) {
        setPage(h);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const getMembers = (id) => cardMembers[id] || 1;
  const setMembers = (id, count) => setCardMembers((prev) => ({ ...prev, [id]: count }));

  const addToCart = (item, members = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, members } : c));
      }
      return [...prev, {
        id: item.id,
        name: item.name,
        unitPrice: item.price,
        members,
        requiresCenter: !!item.requiresCenter,
        fasting: !!item.fasting,
        isCustomBundle: !!item.isCustomBundle,
        subItems: item.subItems || null
      }];
    });
    showToast(`Added "${item.name}" (${members} ${members > 1 ? 'Members' : 'Member'}) to cart`);
  };

  const updateCartMembers = (id, members) => {
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, members } : c)));
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((c) => c.id !== id));

  const toggleCompare = (pkgId) => {
    setCompareIds((prev) => {
      if (prev.includes(pkgId)) return prev.filter((id) => id !== pkgId);
      if (prev.length >= 3) {
        showToast('Compare up to 3 packages at a time');
        return prev;
      }
      return [...prev, pkgId];
    });
  };

  // Synonym-Aware Smart Search
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const out = [];

    PACKAGES.forEach((p) => {
      if (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || (p.aliases && p.aliases.some((a) => a.includes(q)))) {
        out.push({ id: p.id, badge: 'Package', name: p.name, sub: `${p.testCountLabel} • ${p.fastingText}`, price: p.price, action: () => navigate('detail', { item: p }) });
      }
    });
    SCANS.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || (q.includes('heart') && (s.id === 'scan-ecg' || s.id === 'scan-tmt' || s.id === 'scan-2decho')) || (q.includes('lung') && s.id === 'scan-pft')) {
        out.push({ id: s.id, badge: s.inHouse ? 'In-House Scan' : 'Partner Scan', name: s.name, sub: `${s.collectionMode} • ${s.duration}`, price: s.price, action: () => navigate('detail', { item: s }) });
      }
    });
    INDIVIDUAL_TESTS.forEach((t) => {
      if (t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.aliases.some((a) => a.toLowerCase().includes(q))) {
        out.push({ id: t.id, badge: 'Lab Test', name: t.name, sub: `${t.sample} • ${t.fastingText}`, price: t.price, action: () => navigate('detail', { item: t }) });
      }
    });
    return out.slice(0, 8);
  }, [searchQuery]);

  // ============================================================================
  // 7. REUSABLE 1MG-STYLE PACKAGE CARD WITH MULTI-MEMBER DISCOUNT SELECTOR
  // ============================================================================
  const PackageCard = ({ pkg }) => {
    const members = getMembers(pkg.id);
    const pricing = getFamilyPricing(pkg.price, members);
    const inCart = cart.some((c) => c.id === pkg.id);
    const isCompared = compareIds.includes(pkg.id);

    return (
      <div className="bg-white rounded-xl border border-[#E5E7EB] hover:shadow-md transition p-4 sm:p-5 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-[#FFF4F2] text-[#FF6F61]">
              {pkg.category}
            </span>
            {pkg.badge && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E8F8EC] text-[#1AAB2A]">
                {pkg.badge}
              </span>
            )}
          </div>

          <h3
            onClick={() => navigate('detail', { item: pkg })}
            className="font-bold text-[#212121] text-sm sm:text-base leading-snug cursor-pointer hover:text-[#FF6F61] transition"
          >
            {pkg.name}
          </h3>

          <div className="flex flex-wrap gap-1.5 mt-2 text-[11px]">
            <span className="px-2 py-0.5 rounded bg-[#F1F4F6] text-[#212121] font-medium">{pkg.testCountLabel}</span>
            <span className={`px-2 py-0.5 rounded font-medium ${pkg.fasting ? 'bg-amber-50 text-amber-800' : 'bg-[#E8F8EC] text-[#1AAB2A]'}`}>
              {pkg.fastingText}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#F1F4F6] text-[#666666]">{pkg.tat}</span>
          </div>

          {/* Multi-Member Family Discount Pill Selector */}
          <div className="mt-3.5 pt-3 border-t border-gray-100">
            <p className="text-[11px] font-semibold text-[#666666] mb-1.5">Family Members (Save up to 20%):</p>
            <div className="grid grid-cols-4 gap-1">
              {MEMBER_TIERS.map((t) => (
                <button
                  key={t.count}
                  type="button"
                  onClick={() => setMembers(pkg.id, t.count)}
                  className={`py-1 px-1 rounded-md text-[10px] font-bold border transition ${
                    members === t.count
                      ? 'bg-[#FF6F61] text-white border-[#FF6F61]'
                      : 'bg-[#F1F4F6] text-[#212121] border-[#E5E7EB] hover:border-[#FF6F61]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-extrabold text-[#212121]">₹{pricing.finalTotal.toLocaleString('en-IN')}</span>
                {pricing.familyDiscount > 0 && (
                  <span className="text-xs text-[#666666] line-through">₹{pricing.baseTotal.toLocaleString('en-IN')}</span>
                )}
              </div>
              {pricing.familyDiscount > 0 ? (
                <span className="text-[11px] font-bold text-[#1AAB2A]">Family Savings: ₹{pricing.familyDiscount.toLocaleString('en-IN')}</span>
              ) : (
                <span className="text-[11px] text-[#666666]">{pkg.collectionMode}</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => toggleCompare(pkg.id)}
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg border transition ${
                isCompared ? 'bg-[#FFF4F2] text-[#FF6F61] border-[#FF6F61]' : 'text-[#666666] border-[#E5E7EB] hover:border-[#FF6F61]'
              }`}
            >
              <Scale className="w-3 h-3" /> {isCompared ? 'Added' : 'Compare'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('detail', { item: pkg })}
              className="py-2 text-xs font-bold text-[#FF6F61] bg-white border border-[#FF6F61] rounded-lg hover:bg-[#FFF4F2] transition"
            >
              View Details
            </button>
            <button
              type="button"
              onClick={() => (inCart ? setCartOpen(true) : addToCart(pkg, members))}
              className={`py-2 text-xs font-bold text-white rounded-lg transition ${
                inCart ? 'bg-[#1AAB2A] hover:bg-green-700' : 'bg-[#FF6F61] hover:bg-[#E85A4F]'
              }`}
            >
              {inCart ? 'Go to Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 8. PAGE 1: HOME PAGE (#home)
  // ============================================================================
  const HomePage = () => {
    const [cbName, setCbName] = useState('');
    const [cbPhone, setCbPhone] = useState('');
    const [cbArea, setCbArea] = useState('Ravet');
    const [cbNotes, setCbNotes] = useState('');
    const [cbSubmitted, setCbSubmitted] = useState(false);
    const [cbPhoneError, setCbPhoneError] = useState('');

    const buildCallbackWaUrl = () => {
      const lines = [
        'Hi Vera Care Diagnostics, I requested a 30-min callback.',
        `Name: ${cbName}`,
        `Phone: ${cbPhone}`,
        `Area: ${cbArea}`
      ];
      if (cbNotes.trim()) {
        lines.push(`Tests / Message: ${cbNotes.trim()}`);
      }
      return waLink(lines.join('\n'));
    };

    const featured = PACKAGES.filter((p) => p.featured);
    const concerns = [
      { label: 'Fever', icon: '🌡️', cat: 'Fever Care' },
      { label: 'Heart', icon: '❤️', cat: 'Cardiac Care' },
      { label: 'Diabetes', icon: '🩸', cat: 'Diabetes & Metabolic' },
      { label: 'Thyroid', icon: '🦋', cat: 'Thyroid Care' },
      { label: 'Vitamins', icon: '☀️', cat: 'Vitamins & Nutrition' },
      { label: 'Senior Care', icon: '👴', cat: 'Senior Wellness' },
      { label: 'Women / PCOD', icon: '🌸', cat: "Women's Hormones" },
      { label: 'Arthritis', icon: '🦴', cat: 'Bone & Joint' }
    ];

    return (
      <div className="space-y-9 pb-12">
        {/* Hero Section */}
        <section className="bg-white border-b border-[#E5E7EB] py-8 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 bg-[#FFF4F2] border border-[#FF6F61]/30 rounded-full px-3.5 py-1 text-xs font-semibold text-[#212121]">
                <span className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {CLINIC.rating}★ Google Rated ({CLINIC.reviewCount})
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-[#FF6F61] font-bold">Ravet, Pimpri-Chinchwad, Pune</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#212121] leading-tight">
                Complete Blood Tests, ECG, TMT &amp; Diagnostics{' '}
                <span className="text-[#FF6F61]">Under One Roof in Ravet, Pune</span>
              </h1>

              <p className="text-sm sm:text-base text-[#666666] max-w-2xl leading-relaxed">
                Clarity for Your Vitality — Vera Care Diagnostics at 97 Sonigara Bizz, Aundh–Ravet BRTS Road offers pathology lab tests, full body health checkups, in-house ECG, TMT, PFT, Audiometry, 2D Echo, USG &amp; X-Ray. Get same-day WhatsApp reports with Free Home Sample Collection across Ravet, Kiwale, Punawale, Nigdi, Akurdi, Wakad &amp; PCMC.
              </p>

              {/* Click-to-Dial & Open in Google Maps Strip */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <a href={CLINIC.phoneTel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F1F4F6] hover:bg-[#FFF4F2] text-[#212121] transition">
                  <Phone className="w-4 h-4 text-[#FF6F61]" /> Call: {CLINIC.phoneDisplay}
                </a>
                <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E8F8EC] hover:bg-green-100 text-[#1AAB2A] transition">
                  <MapPin className="w-4 h-4" /> Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button type="button" onClick={() => navigate('packages')} className="px-6 py-3 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-lg shadow-sm transition">
                  Book Home Collection
                </button>
                <button type="button" onClick={() => setRxModalOpen(true)} className="px-6 py-3 bg-white hover:bg-[#FFF4F2] text-[#FF6F61] border-2 border-[#FF6F61] font-bold text-sm rounded-lg transition flex items-center gap-2">
                  <Upload className="w-4 h-4" /> Upload Prescription
                </button>
              </div>
            </div>

            {/* Right Healthians-Style 10-Min Callback & Prescription Card */}
            {/* <div className="lg:col-span-5">
              <div className="bg-[#F1F4F6] rounded-2xl border border-[#E5E7EB] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase bg-[#FF6F61] text-white px-2.5 py-0.5 rounded-full">10-Min Callback</span>
                  <a href={CLINIC.phoneTel} className="text-xs font-bold text-[#212121] hover:text-[#FF6F61] flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#FF6F61]" /> {CLINIC.phoneDisplay}
                  </a>
                </div>
                <div>
                  <h2 className="font-bold text-lg text-[#212121]">Need Help Choosing a Test?</h2>
                  <p className="text-xs text-[#666666] mt-0.5">Get a free callback from our Ravet diagnostic advisor &amp; apply VERA15 / Family Discounts.</p>
                </div>

                {cbSubmitted ? (
                  <div className="bg-white p-4 rounded-xl border border-[#1AAB2A] text-center space-y-2.5">
                    <CheckCircle2 className="w-8 h-8 text-[#1AAB2A] mx-auto" />
                    <p className="font-bold text-sm text-[#212121]">Callback Scheduled in 10 Mins!</p>
                    <p className="text-xs text-[#666666]">We will call <strong>{cbPhone}</strong> ({cbArea}) shortly.</p>
                    <a
                      href={waLink(`Hi Vera Care Diagnostics, I requested a 10-min callback.\nName: ${cbName}\nPhone: ${cbPhone}\nArea: ${cbArea}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-2 bg-[#1AAB2A] text-white text-xs font-bold rounded-lg"
                    >
                      Continue on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setCbSubmitted(true); }} className="space-y-2.5">
                    <input required placeholder="Your Name *" value={cbName} onChange={(e) => setCbName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61]" />
                    <input required type="tel" placeholder="10-Digit Mobile Number *" value={cbPhone} onChange={(e) => setCbPhone(e.target.value)} className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61]" />
                    <select value={cbArea} onChange={(e) => setCbArea(e.target.value)} className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-lg">
                      {CLINIC.areas.map((a) => <option key={a}>{a}</option>)}
                    </select>
                    <button type="submit" className="w-full py-2.5 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-lg transition">
                      Request Free Callback
                    </button>
                  </form>
                )}
              </div>
            </div> */}
                        {/* Right Healthians-Style 30-Min Callback & Prescription Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#F1F4F6] rounded-2xl border border-[#E5E7EB] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase bg-[#FF6F61] text-white px-2.5 py-0.5 rounded-full">30-Min Callback</span>
                  <a href={CLINIC.phoneTel} className="text-xs font-bold text-[#212121] hover:text-[#FF6F61] flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#FF6F61]" /> {CLINIC.phoneDisplay}
                  </a>
                </div>
                <div>
                  <h2 className="font-bold text-lg text-[#212121]">Need Help Choosing a Test?</h2>
                  <p className="text-xs text-[#666666] mt-0.5">Get a free callback within 30 mins from our Ravet diagnostic advisor &amp; apply VERA15 / Family Discounts.</p>
                </div>

                {cbSubmitted ? (
                  <div className="bg-white p-4 rounded-xl border border-[#1AAB2A] text-center space-y-2.5">
                    <CheckCircle2 className="w-8 h-8 text-[#1AAB2A] mx-auto" />
                    <p className="font-bold text-sm text-[#212121]">Callback Scheduled in 30 Mins!</p>
                    <p className="text-xs text-[#666666]">We will call <strong>{cbPhone}</strong> ({cbArea}) shortly.</p>
                    {cbNotes.trim() && (
                      <p className="text-[11px] text-[#212121] bg-[#F1F4F6] rounded-lg px-3 py-1.5 text-left">
                        <strong>Note:</strong> {cbNotes.trim()}
                      </p>
                    )}
                    <a
                      href={buildCallbackWaUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-2 bg-[#1AAB2A] text-white text-xs font-bold rounded-lg"
                    >
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setCbSubmitted(false)}
                      className="text-xs font-semibold text-[#FF6F61] hover:underline"
                    >
                      Edit / New Callback Request
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!isValidIndianPhone(cbPhone)) {
                        setCbPhoneError('Please enter a valid 10-digit mobile number (starting with 6–9).');
                        return;
                      }
                      window.open(buildCallbackWaUrl(), '_blank', 'noopener');
                      setCbSubmitted(true);
                      showToast('Opening WhatsApp with your 30-min callback request!');
                    }}
                    className="space-y-2.5"
                  >
                    <input required placeholder="Your Name *" value={cbName} onChange={(e) => setCbName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61]" />
                    {/* <input required type="tel" placeholder="10-Digit Mobile Number *" value={cbPhone} onChange={(e) => setCbPhone(e.target.value)} className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61]" /> */}
                    <input
                        required
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[6-9][0-9]{9}"
                        title="Enter a valid 10-digit mobile number starting with 6–9"
                        placeholder="10-Digit Mobile Number *"
                        value={cbPhone}
                        onChange={(e) => {
                          setCbPhone(sanitizePhone(e.target.value));
                          if (cbPhoneError) setCbPhoneError('');
                        }}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61] ${
                          cbPhoneError ? 'border-red-500' : 'border-[#E5E7EB]'
                        }`}
                      />
                      {cbPhoneError && <p className="text-[11px] text-red-600 font-semibold mt-1">{cbPhoneError}</p>}
                    <select value={cbArea} onChange={(e) => setCbArea(e.target.value)} className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-lg">
                    {CLINIC.areas.map((a) => <option key={a}>{a}</option>)}
                    </select>
                    <textarea
                      rows={2}
                      placeholder="Optional: Mention tests needed or any message..."
                      value={cbNotes}
                      onChange={(e) => setCbNotes(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61] resize-none"
                    />
                    <button type="submit" className="w-full py-2.5 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-lg transition">
                      Request Free Callback
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Health Score Promo Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#1E293B] via-[#0F766E] to-[#1E293B] rounded-2xl p-6 sm:p-7 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-extrabold uppercase bg-[#FF6F61] px-2.5 py-0.5 rounded-full">Free 60-Second Assessment</span>
              <h2 className="text-xl sm:text-2xl font-extrabold">Know Your Health Score in 60 Seconds</h2>
              <p className="text-xs sm:text-sm text-teal-100">Answer 5 quick questions about your lifestyle &amp; symptoms to get personalized Vera Care test &amp; package suggestions.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('health-score')}
              className="px-6 py-3 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-xl shadow-md transition shrink-0 flex items-center gap-2"
            >
              Check My Health Score <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Quick-Action 6-Tile Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { title: 'Pathology Tests', sub: '45+ Regular Tests', icon: '🩸', action: () => navigate('tests') },
            { title: 'In-House ECG & TMT', sub: 'Cardiac Care', icon: '❤️', action: () => navigate('scans') },
            { title: 'PFT & Audiometry', sub: 'Lung & Hearing', icon: '🫁', action: () => navigate('scans') },
            { title: '2D Echo & USG', sub: 'Partner Imaging', icon: '🩻', action: () => navigate('scans') },
            { title: 'Health Score Quiz', sub: 'Free Risk Check', icon: '📊', action: () => navigate('health-score') },
            { title: 'Corporate & TPA', sub: '12+ Networks', icon: '🏢', action: () => navigate('corporate') }
          ].map((t) => (
            <button
              key={t.title}
              type="button"
              onClick={t.action}
              className="bg-white p-4 rounded-xl border border-[#E5E7EB] hover:border-[#FF6F61] hover:shadow-sm flex flex-col items-center text-center transition"
            >
              <span className="text-2xl mb-1.5">{t.icon}</span>
              <span className="text-xs font-bold text-[#212121]">{t.title}</span>
              <span className="text-[11px] text-[#666666]">{t.sub}</span>
            </button>
          ))}
        </section>

        {/* Browse by Health Concern */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#212121] mb-4">Browse by Health Concern</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {concerns.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => navigate('packages', { category: c.cat })}
                className="bg-white p-3.5 rounded-xl border border-[#E5E7EB] hover:border-[#FF6F61] flex flex-col items-center text-center transition"
              >
                <span className="text-2xl mb-1">{c.icon}</span>
                <span className="text-xs font-bold text-[#212121]">{c.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Flagship Packages */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#212121]">Featured Health Packages</h2>
              <p className="text-xs text-[#666666]">Select 2, 3, or 4 family members for up to 20% extra discount</p>
            </div>
            <button type="button" onClick={() => navigate('packages', { category: 'All' })} className="text-xs sm:text-sm font-bold text-[#FF6F61] hover:underline">
              VIEW ALL 28 →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
          </div>
        </section>

                {/* 1. Create Your Own Package Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
            <div className="space-y-3 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-[#E8F8EC] text-[#1AAB2A] border border-[#1AAB2A]/20">
                <CheckCircle2 className="w-3.5 h-3.5" /> Customise Your Checkup
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212121]">
                Create Your Own Package
              </h2>
              <p className="text-xs sm:text-sm text-[#666666]">
                Pick any <strong>3 or more</strong> blood tests or scans (CBC, Thyroid, Vitamin D, HbA1c, ECG, PFT) and unlock an automatic{' '}
                <strong className="text-[#1AAB2A]">extra 10% Bundle Discount</strong>.
              </p>
              <button
                type="button"
                onClick={() => setCustomPkgOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#0B4F6C] hover:bg-[#083B52] text-white font-bold text-sm rounded-xl shadow-sm transition"
              >
                Create Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Clean Branded Visual Chips (No Stock Photo Needed) */}
            <div className="w-full lg:w-auto bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-4 sm:p-5 grid grid-cols-2 gap-2.5 shrink-0">
              {[
                { name: 'CBC + Sugar', price: '₹299' },
                { name: 'Thyroid Profile', price: '₹499' },
                { name: 'Vitamin D + B12', price: '₹1,450' },
                { name: '12-Lead ECG', price: '₹350' }
              ].map((chip) => (
                <div key={chip.name} className="bg-white px-3 py-2 rounded-xl border border-[#E5E7EB] flex items-center justify-between gap-3 text-xs">
                  <span className="font-bold text-[#212121] flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-[#1AAB2A] text-white flex items-center justify-center text-[10px]">✓</span>
                    {chip.name}
                  </span>
                  <span className="font-extrabold text-[#0B4F6C]">{chip.price}</span>
                </div>
              ))}
              <div className="col-span-2 text-center pt-1 text-[11px] font-bold text-[#FF6F61]">
                + Select 3+ Tests → Automatic 10% OFF in Cart
              </div>
            </div>
          </div>
        </section>

        {/* 2. Your Vera Care Health Checkup Journey (4-Step Timeline) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-9">
            <div className="text-center max-w-xl mx-auto mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#666666]">Simple &amp; Hassle-Free</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B4F6C] mt-1">
                Your Vera Care Checkup Journey
              </h2>
              <div className="h-[2px] w-40 mx-auto mt-3 bg-gradient-to-r from-transparent via-[#FF6F61] to-transparent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {[
                {
                  step: '01',
                  title: 'Book a test',
                  desc: 'Choose a package or test, pick your preferred time slot, or request a 30-min callback.',
                  icon: Calendar,
                  color: 'text-[#0B4F6C] bg-[#ECF8F9]'
                },
                {
                  step: '02',
                  title: 'Home Pickup or Walk-In',
                  desc: 'Free home blood collection across PCMC, or visit our Ravet center for ECG, TMT, PFT & Audiometry.',
                  icon: Home,
                  color: 'text-[#FF6F61] bg-[#FFF4F2]'
                },
                {
                  step: '03',
                  title: 'Safe Sample Processing',
                  desc: 'Barcoded, temperature-controlled sample handling with strict clinical quality checks.',
                  icon: ShieldCheck,
                  color: 'text-[#1AAB2A] bg-[#E8F8EC]'
                },
                {
                  step: '04',
                  title: 'Fast Digital Reports',
                  desc: 'Receive verified PDF reports directly on WhatsApp & Email—most routine tests same-day.',
                  icon: FileText,
                  color: 'text-[#007EA7] bg-[#EFF6FF]'
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="relative flex flex-col items-center text-center px-2">
                    {/* Dashed Connector Line on Desktop */}
                    {idx < 3 && (
                      <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] border-t-2 border-dashed border-[#007EA7]/35 pointer-events-none" />
                    )}
                    <div className={`w-14 h-14 rounded-full ${item.color} border border-[#E5E7EB] flex items-center justify-center shadow-xs relative z-10`}>
                      <Icon className="w-6 h-6" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#212121] text-white text-[10px] font-bold flex items-center justify-center">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#212121] mt-3.5">{item.title}</h3>
                    <p className="text-xs text-[#666666] mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Trust & About Card (Text Left + Clinic Image Right) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 grid lg:grid-cols-12 gap-7 items-center shadow-xs">
            {/* Left Side: Heading, Copy, Trust Points + CTA */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-[#FFF4F2] text-[#FF6F61] mb-2.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {CLINIC.rating}★ Google Rated • {CLINIC.reviewCount} Reviews
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212121] leading-tight">
                  Trusted Across PCMC;{' '} <br></br>
                  <span className="text-[#FF6F61]">Personal Care Under One Roof</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#666666] mt-2 leading-relaxed">
                  At Vera Care Diagnostics, we bring hospital-grade diagnostic accuracy and warm, family-like care to your neighborhood—without long hospital queues.
                </p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#212121] font-medium">
                {[
                  '28+ Preventive Health Checkup Packages for Every Age Group',
                  'Painless, Punctual Home Sample Collection Across Ravet & PCMC',
                  'Pathology, ECG, TMT, PFT & Audiometry Available Under One Roof',
                  'Same-Day WhatsApp PDF Reports + Free Diagnostic Advisor Support'
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6F61] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('packages')}
                  className="px-6 py-3 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-xl shadow-sm transition"
                >
                  Book Your Test Today
                </button>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#F1F4F6] hover:bg-[#E8F8EC] text-[#212121] hover:text-[#1AAB2A] font-bold text-sm rounded-xl transition inline-flex items-center gap-1.5"
                >
                  <MapPin className="w-4 h-4 text-[#1AAB2A]" /> Get Directions
                </a>
              </div>
            </div>

            {/* Right Side: Clinic Sample Collection Photo */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm">
                <img
                  src={veraCareCollection}
                  alt="Vera Care Diagnostics — Hygienic Sample Collection Room in Ravet, Pune"
                  className="w-full h-full object-cover aspect-[16/10]"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-[#0B4F6C]/90 backdrop-blur-xs text-white px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold">97 Sonigara Bizz, Ravet BRTS Rd</span>
                  <span className="text-[11px] text-teal-100 font-semibold">Mon–Sat 8 AM–9 PM • Sun till 2 PM</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Carousel (3 Cards Visible + Arrows + Infinite Auto-Scroll) */}
        <ReviewsCarousel
          reviews={REVIEWS}
          mapsUrl={CLINIC.mapsUrl}
          rating={CLINIC.rating}
          reviewCount={CLINIC.reviewCount}
        />

        {/* EMPANELED TPA & ONLINE AGGREGATORS CAROUSEL (EVERY PAGE) */}
        <TpaCarousel partners={TPA_PARTNERS} />
      </div>
    );
  };

  // ============================================================================
  // 10. PAGE 3: ALL 28 HEALTH PACKAGES (#packages)
  // ============================================================================
  const PackagesPage = () => {
    const [q, setQ] = useState('');
    const [fastingOnly, setFastingOnly] = useState('All');
    const [sort, setSort] = useState('order');

    const filtered = useMemo(() => {
      let list = PACKAGES.filter((p) => {
        const mCat = pkgCategory === 'All' || p.category === pkgCategory;
        const mFast = fastingOnly === 'All' || (fastingOnly === 'No Fasting' ? !p.fasting : p.fasting);
        const term = q.trim().toLowerCase();
        const mQ = !term || p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term);
        return mCat && mFast && mQ;
      });
      if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
      if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
      return list;
    }, [pkgCategory, fastingOnly, q, sort]);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#212121]">Health Checkup Packages ({filtered.length} of 28)</h1>
            <p className="text-xs sm:text-sm text-[#666666]">Select 2–4 members for up to 20% family savings, or compare up to 3 packages side-by-side.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter packages..." className="px-3.5 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg" />
            <select value={fastingOnly} onChange={(e) => setFastingOnly(e.target.value)} className="px-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg">
              <option value="All">Fasting: All</option>
              <option value="No Fasting">No Fasting</option>
              <option value="Fasting Required">Fasting Required</option>
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg">
              <option value="order">Sort: Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PACKAGE_CATEGORIES.map((c) => (
            <button key={c} type="button" onClick={() => setPkgCategory(c)} className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${pkgCategory === c ? 'bg-[#FF6F61] text-white border-[#FF6F61]' : 'bg-white text-[#212121] border-[#E5E7EB]'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 11. PAGE 4: ALL 45+ PATHOLOGY TESTS A–Z (#tests)
  // ============================================================================
  const TestsPage = () => {
    const [letter, setLetter] = useState('ALL');
    const [cat, setCat] = useState('All');
    const [q, setQ] = useState('');
    const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    const cats = ['All', 'Hematology', 'Diabetes', 'Thyroid', 'Liver & Kidney', 'Lipid & Cardiac', 'Vitamins & Minerals', 'Fever & Infection', 'Hormones & Specialty'];

    const filtered = INDIVIDUAL_TESTS.filter((t) => {
      const mL = letter === 'ALL' || t.name.toUpperCase().startsWith(letter);
      const mC = cat === 'All' || t.category === cat;
      const term = q.trim().toLowerCase();
      const mQ = !term || t.name.toLowerCase().includes(term) || t.aliases.some((a) => a.toLowerCase().includes(term));
      return mL && mC && mQ;
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#212121]">Pathology Tests A–Z ({filtered.length})</h1>
            <p className="text-xs text-[#666666]">Blood &amp; Urine Pathology — Home Sample Collection (Free within 10 km of Ravet lab).</p>
          </div>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search CBC, Sugar PP, Thyroid, Dengue..." className="w-full sm:w-72 px-3.5 py-2 text-sm bg-white border border-[#E5E7EB] rounded-lg" />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-full text-xs font-bold border ${cat === c ? 'bg-[#FF6F61] text-white border-[#FF6F61]' : 'bg-white text-[#212121] border-[#E5E7EB]'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="bg-white p-2.5 rounded-xl border border-[#E5E7EB] flex flex-wrap gap-1">
          {letters.map((l) => (
            <button key={l} type="button" onClick={() => setLetter(l)} className={`px-2 py-1 rounded text-xs font-bold ${letter === l ? 'bg-[#FF6F61] text-white' : 'text-[#666666] hover:bg-[#FFF4F2]'}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((t) => {
            const inCart = cart.some((c) => c.id === t.id);
            return (
              <div key={t.id} className="bg-white p-4 rounded-xl border border-[#E5E7EB] flex flex-col justify-between hover:shadow-sm transition">
                <div>
                  <h3 onClick={() => navigate('detail', { item: t })} className="font-bold text-sm text-[#212121] cursor-pointer hover:text-[#FF6F61]">{t.name}</h3>
                  <p className="text-[11px] text-[#666666] mt-0.5">Also known as: {t.aliases.join(', ')}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-[#F1F4F6] text-[#212121]">{t.sample}</span>
                    <span className="px-2 py-0.5 rounded bg-[#E8F8EC] text-[#1AAB2A] font-medium">{t.fastingText}</span>
                    <span className="px-2 py-0.5 rounded bg-[#F1F4F6] text-[#666666]">{t.tat}</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="font-extrabold text-base text-[#212121]">₹{t.price}</span>
                  <button type="button" onClick={() => (inCart ? setCartOpen(true) : addToCart(t, 1))} className={`px-4 py-1.5 rounded-lg text-xs font-bold text-white ${inCart ? 'bg-[#1AAB2A]' : 'bg-[#FF6F61] hover:bg-[#E85A4F]'}`}>
                    {inCart ? 'ADDED' : '+ ADD'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 12. PAGE 5: CARDIAC, PULMONARY & SCANS (#scans)
  // ============================================================================
  const ScansPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase text-[#FF6F61]">Diagnostic Tests • 97 Sonigara Bizz, Ravet</span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#212121] mt-1">In-House Cardiac, Pulmonary &amp; Audiology</h1>
        <p className="text-sm text-[#666666] mt-1 mb-5">Non-blood diagnostic tests (ECG, TMT, PFT, Audiometry &amp; Imaging) — walk-in or pre-booked priority slots.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {SCANS.filter((s) => s.inHouse).map((s) => (
            <div key={s.id} className="bg-white rounded-xl border border-[#E5E7EB] p-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-bold bg-[#E8F8EC] text-[#1AAB2A] px-2.5 py-0.5 rounded">In-House • Center Visit Only</span>
                  <span className="text-[#666666]">{s.duration}</span>
                </div>
                <h3 className="font-bold text-lg text-[#212121]">{s.name}</h3>
                <p className="text-xs sm:text-sm text-[#666666] mt-1">{s.desc}</p>
                <p className="text-xs bg-[#FFF4F2] text-[#212121] p-3 rounded-lg mt-3"><strong>Prep:</strong> {s.prep}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xl font-extrabold text-[#212121]">₹{s.price}</span>
                <button type="button" onClick={() => { addToCart(s, 1); setCartOpen(true); }} className="px-5 py-2 bg-[#FF6F61] hover:bg-[#E85A4F] text-white text-xs font-bold rounded-lg">
                  Book Center Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-[#212121]">Partnered Imaging Services</h2>
        <p className="text-sm text-[#666666] mt-1 mb-5">Coordinated via Accredited Radiology Partners.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {SCANS.filter((s) => !s.inHouse).map((s) => (
            <div key={s.id} className="bg-white rounded-xl border border-[#E5E7EB] p-5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold bg-[#F1F4F6] text-[#212121] px-2.5 py-0.5 rounded">{s.collectionMode}</span>
                <h3 className="font-bold text-base text-[#212121] mt-2">{s.name}</h3>
                <p className="text-xs text-[#666666] mt-1">{s.desc}</p>
                <p className="text-xs bg-amber-50 text-amber-900 p-2.5 rounded-lg mt-2.5"><strong>Prep:</strong> {s.prep}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-lg font-extrabold text-[#212121]">₹{s.price}</span>
                <button type="button" onClick={() => { addToCart(s, 1); setCartOpen(true); }} className="px-4 py-2 bg-[#FF6F61] text-white text-xs font-bold rounded-lg">
                  Schedule
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // 13. PAGE 6: DETAIL PAGE (#detail/:id)
  // ============================================================================
  const DetailPage = () => {
    const item = detailItem || PACKAGES[1];
    const [openIdx, setOpenIdx] = useState(0);
    const members = getMembers(item.id);
    const pricing = getFamilyPricing(item.price, members);
    const inCart = cart.some((c) => c.id === item.id);

    return (
      <div className="space-y-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-12 gap-7">
            <div className="lg:col-span-8 space-y-5">
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                <span className="text-xs font-bold bg-[#FFF4F2] text-[#FF6F61] px-2.5 py-0.5 rounded">{item.category}</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#212121] mt-2">{item.name}</h1>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                  <div className="p-3 rounded-lg bg-[#F1F4F6]"><p className="text-[11px] text-[#666666]">Sample</p><p className="text-xs font-bold text-[#212121]">{item.sample}</p></div>
                  <div className="p-3 rounded-lg bg-[#F1F4F6]"><p className="text-[11px] text-[#666666]">Fasting</p><p className="text-xs font-bold text-[#212121]">{item.fastingText}</p></div>
                  <div className="p-3 rounded-lg bg-[#F1F4F6]"><p className="text-[11px] text-[#666666]">Report TAT</p><p className="text-xs font-bold text-[#1AAB2A]">{item.tat}</p></div>
                  <div className="p-3 rounded-lg bg-[#F1F4F6]"><p className="text-[11px] text-[#666666]">Collection</p><p className="text-xs font-bold text-[#212121]">{item.collectionMode || 'Home / Center'}</p></div>
                </div>
              </div>

              {item.tests && (
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                  <h2 className="text-lg font-bold text-[#212121] mb-3">Included Parameters ({item.testCountLabel})</h2>
                  <div className="space-y-2">
                    {item.tests.map((t, idx) => (
                      <div key={t.title} className="border border-[#E5E7EB] rounded-lg overflow-hidden">
                        <button type="button" onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)} className="w-full px-4 py-3 bg-[#F1F4F6] flex justify-between items-center text-sm font-bold text-[#212121]">
                          <span>{t.title}</span>
                          {openIdx === idx ? <ChevronUp className="w-4 h-4 text-[#FF6F61]" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {openIdx === idx && (
                          <ul className="p-4 grid sm:grid-cols-2 gap-1.5 text-xs text-[#212121] bg-white">
                            {t.params.map((p) => <li key={p} className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#1AAB2A]" /> {p}</li>)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                <h2 className="text-base font-bold text-[#212121] mb-1.5">Preparation &amp; Report Delivery</h2>
                <p className="text-sm text-[#666666]">{item.prep || (item.fasting ? 'Fast 8–12 hours overnight. Plain drinking water is allowed.' : 'No fasting required.')} Verified PDF reports are sent directly via WhatsApp &amp; Email.</p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm sticky top-28 space-y-4">
                <div>
                  <p className="text-xs font-bold text-[#666666] mb-1.5">Select Family Members:</p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {MEMBER_TIERS.map((t) => (
                      <button key={t.count} type="button" onClick={() => setMembers(item.id, t.count)} className={`py-1.5 rounded-lg text-[11px] font-bold border ${members === t.count ? 'bg-[#FF6F61] text-white border-[#FF6F61]' : 'bg-[#F1F4F6] text-[#212121] border-[#E5E7EB]'}`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[#212121]">₹{pricing.finalTotal.toLocaleString('en-IN')}</span>
                    {pricing.familyDiscount > 0 && <span className="text-sm text-[#666666] line-through">₹{pricing.baseTotal.toLocaleString('en-IN')}</span>}
                  </div>
                  {pricing.familyDiscount > 0 && <p className="text-xs font-bold text-[#1AAB2A]">Family Savings: ₹{pricing.familyDiscount}</p>}
                </div>

                <button type="button" onClick={() => (inCart ? setCartOpen(true) : addToCart(item, members))} className="w-full py-3 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-lg">
                  {inCart ? 'Go to Cart' : 'Add to Cart'}
                </button>
                <a href={CLINIC.phoneTel} className="w-full py-2.5 bg-[#F1F4F6] text-[#212121] font-bold text-xs rounded-lg flex items-center justify-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#FF6F61]" /> Call {CLINIC.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </div>
        
        {/* Verified Reviews Carousel on every Test & Package Detail page */}
        <ReviewsCarousel
          reviews={REVIEWS}
          mapsUrl={CLINIC.mapsUrl}
          rating={CLINIC.rating}
          reviewCount={CLINIC.reviewCount}
        />
      </div>
    );
  };

  // ============================================================================
  // 14. PAGE 7: CORPORATE & TPA DESK (#corporate)
  // ============================================================================
  const CorporatePage = () => {
    const [form, setForm] = useState({ company: '', contact: '', phone: '', size: '50–200 Employees', need: 'Pre-Employment, Form-7, PFT, Audiometry & ECG' });
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
            <span className="text-xs font-bold uppercase text-[#FF6F61]">B2B Wellness &amp; Insurance</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#212121] mt-1">Corporate Health &amp; TPA Empanelment</h1>
            <p className="text-sm text-[#666666] mt-2">Pre-Employment Medicals, Form-7 Factory Compliance (PFT, Audiometry, Vertigo, ECG) &amp; On-Site Camps across PCMC, Hinjawadi, Chakan &amp; Talegaon.</p>
            <div className="grid sm:grid-cols-3 gap-2.5 mt-5">
              {TPA_PARTNERS.map((t) => (
                <div key={t.name} className="p-3 rounded-xl bg-[#F1F4F6] border border-[#E5E7EB] flex items-center gap-2.5">
                  <TpaLogoBadge partner={t} />
                  <div><p className="text-xs font-bold text-[#212121] leading-tight">{t.name}</p><p className="text-[10px] text-[#666666]">{t.tag}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E7EB] p-6 h-fit">
          <h2 className="text-lg font-bold text-[#212121] mb-3">Request Corporate Quote</h2>
          <form onSubmit={(e) => { e.preventDefault(); window.open(waLink(`Corporate Quote Request:\nCompany: ${form.company}\nContact: ${form.contact}\nPhone: ${form.phone}\nSize: ${form.size}\nNeed: ${form.need}`), '_blank', 'noopener'); }} className="space-y-3">
            <input required placeholder="Company Name *" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg" />
            <input required placeholder="HR / Contact Name *" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg" />
            <input required type="tel" placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg" />
            <input required placeholder="Required Services *" value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg" />
            <button type="submit" className="w-full py-3 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-sm rounded-lg">Send Quote Request on WhatsApp</button>
            <a href={CLINIC.phoneTel} className="block text-center text-xs font-bold text-[#212121] hover:text-[#FF6F61] pt-1">Or Call Corporate Desk: {CLINIC.phoneDisplay}</a>
          </form>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 15. PAGE 8: ABOUT & CONTACT (#contact)
  // ============================================================================
  
  // const ContactPage = () => (
  //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
  //     <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 grid lg:grid-cols-12 gap-8">
  //       <div className="lg:col-span-7 space-y-4">
  //         <span className="text-xs font-bold uppercase text-[#FF6F61]">About Vera Care Diagnostics</span><br></br>
  //         <h2 className="text-2xl sm:text-3xl font-bold text-[#212121]">5.0★ Rated Diagnostic Center in Ravet, Pune</h2>
  //         <p className="text-xs font-bold text-[#0B4F6C] flex items-center gap-2">
  //           <BadgeCheck className="w-4 h-4 text-[#1AAB2A] shrink-0" /> ISO 9001:2015 • IAF Accredited
  //         </p>
  //         <p className="text-sm text-[#666666] leading-relaxed">
  //           Located at 97 Sonigara Bizz on Aundh–Ravet BRTS Road, Vera Care Diagnostics offers automated pathology, in-house ECG, TMT, PFT, Audiometry, and Free Home Sample Collection across Ravet, Kiwale, Punawale &amp; PCMC.
  //         </p>
  //         <div className="flex flex-wrap gap-2">
  //           <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-[#F1F4F6] text-xs font-bold text-[#212121] flex items-center gap-1.5"><Instagram className="w-4 h-4 text-pink-600" /> Instagram</a>
  //           <a href={CLINIC.linkedin} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-[#F1F4F6] text-xs font-bold text-[#212121] flex items-center gap-1.5"><Linkedin className="w-4 h-4 text-blue-700" /> LinkedIn</a>
  //         </div>
  //       </div>
  //       <div className="lg:col-span-5 bg-[#F1F4F6] rounded-xl p-5 space-y-3 text-sm">
  //         <p className="font-bold text-[#212121] flex items-start gap-2"><MapPin className="w-4 h-4 text-[#FF6F61] shrink-0 mt-1" /> {CLINIC.address}</p>
  //         <p className="text-[#666666] flex items-center gap-2"><Clock className="w-4 h-4 text-[#FF6F61]" /> {CLINIC.hoursWeekday} | {CLINIC.hoursSunday}</p>
  //         <a href={CLINIC.phoneTel} className="font-bold text-[#FF6F61] flex items-center gap-2 hover:underline"><Phone className="w-4 h-4" /> {CLINIC.phoneDisplay}</a>
  //         <a href={`mailto:${CLINIC.email}`} className="font-semibold text-[#212121] flex items-center gap-2 hover:text-[#FF6F61] break-all">
  //           <Mail className="w-4 h-4 text-[#FF6F61] shrink-0" /> {CLINIC.email}
  //         </a>
  //         <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 w-full py-2.5 bg-[#1AAB2A] hover:bg-green-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5">
  //           <MapPin className="w-4 h-4" /> Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
  //         </a>
  //       </div>
  //     </div>
  //   </div>
  // );

    const ContactPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase text-[#FF6F61]">About Vera Care Diagnostics</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#212121]">
              {CLINIC.rating}★ Rated Diagnostic Center in Ravet, Pune
              </h1>
              <p className="text-xs font-bold text-[#0B4F6C] flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-[#1AAB2A] shrink-0" /> ISO 9001:2015 • IAF Accredited
              </p>
            <p className="text-sm text-[#666666] leading-relaxed">
              Located at 97 Sonigara Bizz on Aundh–Ravet BRTS Road, Vera Care Diagnostics offers automated pathology, in-house ECG, TMT, PFT, Audiometry, and Home Sample Collection (free within 10 km of our lab) across PCMC.
            </p>
            <div className="flex flex-wrap gap-2">
              <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-[#F1F4F6] text-xs font-bold text-[#212121] flex items-center gap-1.5">
                <Instagram className="w-4 h-4 text-pink-600" /> Instagram
              </a>
              <a href={CLINIC.linkedin} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-[#F1F4F6] text-xs font-bold text-[#212121] flex items-center gap-1.5">
                <Linkedin className="w-4 h-4 text-blue-700" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F1F4F6] rounded-xl p-5 space-y-3 text-sm">
            <p className="font-bold text-[#212121] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FF6F61] shrink-0 mt-1" /> {CLINIC.address}
            </p>
            <p className="text-[#666666] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FF6F61]" /> {CLINIC.hoursWeekday} | {CLINIC.hoursSunday}
            </p>
            <a href={CLINIC.phoneTel} className="font-bold text-[#FF6F61] flex items-center gap-2 hover:underline">
              <Phone className="w-4 h-4" /> {CLINIC.phoneDisplay}
            </a>
            <a href={`mailto:${CLINIC.email}`} className="font-semibold text-[#212121] flex items-center gap-2 hover:text-[#FF6F61] break-all">
              <Mail className="w-4 h-4 text-[#FF6F61] shrink-0" /> {CLINIC.email}
            </a>
            <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 w-full py-2.5 bg-[#1AAB2A] hover:bg-green-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5">
              <MapPin className="w-4 h-4" /> Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Embedded Interactive Google Map */}
        <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] h-72 sm:h-80 bg-[#F1F4F6]">
          <iframe
            title="Vera Care Diagnostics Ravet Map"
            src="https://www.google.com/maps?q=Vera+Care+Diagnostics+97+Sonigara+Bizz+Ravet+Pune&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );

    // ============================================================================
  // 15B. PAGE 9: ALL DIAGNOSTIC SERVICES & WHO WE SERVE (#services)
  // ============================================================================
  const ServicesPage = () => {
    const diagnosticServices = [
      {
        title: 'All Blood Tests (Pathology)',
        mode: 'Pathology Lab • Home Collection Free ≤10 km',
        badgeColor: 'bg-[#E8F8EC] text-[#1AAB2A]',
        icon: FlaskConical,
        desc: 'Complete routine & specialized blood testing—Hematology (CBC), Diabetes (HbA1c, Sugar), Thyroid, Liver (LFT), Kidney (KFT), Lipid Profile, Vitamins, Hormones, Fever Panels & Urine/Microbiology Cultures.',
        actionLabel: 'Browse Blood Tests (45+)',
        onAction: () => navigate('tests')
      },
      {
        title: 'Cardiac Tests (ECG, TMT & 2D Echo)',
        mode: 'ECG & Stress Test (TMT): In-House • 2D Echo: Outsourced',
        badgeColor: 'bg-[#FFF4F2] text-[#FF6F61]',
        icon: HeartPulse,
        desc: 'Resting 12-Lead Digital ECG and Treadmill Cardiac Stress Test (TMT) performed in-house at our Ravet center, plus 2D Echocardiography coordinated via accredited cardiac imaging partners.',
        subModes: [
          { label: '12-Lead ECG — In-House', inHouse: true },
          { label: 'Stress Test (TMT) — In-House', inHouse: true },
          { label: '2D Echo — Outsourced', inHouse: false }
        ],
        actionLabel: 'View Cardiac Slots',
        onAction: () => navigate('scans')
      },
      {
        title: 'PFT (Pulmonary Function Test)',
        mode: 'In-House at Ravet Center',
        badgeColor: 'bg-[#E8F8EC] text-[#1AAB2A]',
        icon: Wind,
        desc: 'Computerized Spirometry / Lung Capacity testing for asthma, COPD, smokers, pre-employment medicals, and Form-7 factory respiratory fitness compliance.',
        actionLabel: 'Book In-House PFT',
        onAction: () => navigate('scans')
      },
      {
        title: 'Audiometry (Hearing Test)',
        mode: 'In-House at Ravet Center',
        badgeColor: 'bg-[#E8F8EC] text-[#1AAB2A]',
        icon: Ear,
        desc: 'Pure Tone Audiometry & hearing sensitivity evaluation across frequencies for clinical diagnosis, senior citizens, and industrial/corporate noise-exposure screening.',
        actionLabel: 'Book In-House Audiometry',
        onAction: () => navigate('scans')
      },
      {
        title: 'Genetic & DNA Tests',
        mode: 'Outsourced (Accredited Partner Labs)',
        badgeColor: 'bg-[#F1F4F6] text-[#0B4F6C]',
        icon: Microscope,
        desc: 'Specialized molecular, hereditary, carrier screening, NIPT, oncology genetics, and DNA panels—coordinated with sample collection in Ravet and processed at accredited reference genomics labs.',
        actionLabel: 'Enquire on WhatsApp',
        onAction: () =>
          window.open(
            waLink('Hi Vera Care Diagnostics, I would like to enquire about Genetic / DNA Testing.'),
            '_blank',
            'noopener'
          )
      },
      {
        title: 'Radiology (X-Ray & Sonography / USG)',
        mode: 'Outsourced (Accredited Imaging Partners)',
        badgeColor: 'bg-[#F1F4F6] text-[#0B4F6C]',
        icon: Activity,
        desc: 'Digital X-Ray (Chest, Spine, Joints) and Ultrasonography (Abdomen, Pelvis, KUB, Obstetric USG) coordinated seamlessly with trusted nearby radiology partners.',
        actionLabel: 'View Radiology Options',
        onAction: () => navigate('scans')
      }
    ];

    const audiences = [
      {
        title: 'Walk-In Patients',
        desc: 'Zero-waiting blood draws, 12-Lead ECG, TMT, PFT & Audiometry at 97 Sonigara Bizz, plus home collection (free within 10 km).',
        icon: Users
      },
      {
        title: 'Doctors & Clinics',
        desc: 'Reliable diagnostic partner for referring physicians with accurate reporting, fast WhatsApp PDFs, and special case coordination.',
        icon: Stethoscope
      },
      {
        title: 'Insurance Companies',
        desc: 'Pre-policy medical checkups (Blood, ECG, TMT, Urine, HIV, USG) for life and health insurance underwriting.',
        icon: ShieldCheck
      },
      {
        title: 'TPAs (Third-Party Administrators)',
        desc: 'Empaneled with Visit Health (LIC), Health India, MDIndia, Ericson TPA, Volo Health, Health Route & more.',
        icon: BadgeCheck
      },
      {
        title: 'Corporate Companies',
        desc: 'Pre-employment checkups, executive annual health screenings, and on-site wellness camps across Hinjewadi & PCMC.',
        icon: Building2
      },
      {
        title: 'Manufacturing Industries',
        desc: 'Form-7 & occupational health compliance including PFT, Pure Tone Audiometry, Vision, ECG & annual factory worker camps.',
        icon: Activity
      },
      {
        title: 'Healthcare Organizations',
        desc: 'B2B pathology, specialized outsourced genetics, and diagnostic tie-ups for hospitals, nursing homes & polyclinics.',
        icon: HeartPulse
      }
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#0B4F6C] to-[#007EA7] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#FF6F61] px-2.5 py-0.5 rounded-full">
              Complete Diagnostic Capabilities
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Our Diagnostic Services</h1>
            <p className="text-xs sm:text-sm text-teal-100">
              Combining automated pathology and in-house ECG, TMT, PFT &amp; Audiometry in Ravet with accredited outsourced 2D Echo, Radiology &amp; Genetic DNA testing.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('packages')}
              className="px-5 py-2.5 bg-[#FF6F61] hover:bg-[#E85A4F] text-white font-bold text-xs sm:text-sm rounded-xl transition"
            >
              View Health Packages
            </button>
            <a
              href={CLINIC.phoneTel}
              className="px-4 py-2.5 bg-white text-[#0B4F6C] font-bold text-xs sm:text-sm rounded-xl inline-flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4 text-[#FF6F61]" /> Call Center
            </a>
          </div>
        </div>

        {/* 1. 6 Core Services Grid */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#212121]">Diagnostics &amp; Testing Services</h2>
            <p className="text-xs sm:text-sm text-[#666666]">Clear distinction between In-House services at our Ravet center and Outsourced partner tests.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {diagnosticServices.map((srv) => {
              const Icon = srv.icon;
              return (
                <div key={srv.title} className="bg-white rounded-2xl border border-[#E5E7EB] p-5 flex flex-col justify-between hover:shadow-md transition">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-[#ECF8F9] text-[#0B4F6C] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full text-right ${srv.badgeColor}`}>
                        {srv.mode}
                      </span>
                    </div>

                    <h3 className="font-bold text-base sm:text-lg text-[#212121]">{srv.title}</h3>
                    <p className="text-xs sm:text-sm text-[#666666] mt-1.5 leading-relaxed">{srv.desc}</p>

                    {srv.subModes && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {srv.subModes.map((m) => (
                          <span
                            key={m.label}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              m.inHouse ? 'bg-[#E8F8EC] text-[#1AAB2A]' : 'bg-[#F1F4F6] text-[#0B4F6C]'
                            }`}
                          >
                            {m.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={srv.onAction}
                    className="mt-5 w-full py-2.5 bg-[#F1F4F6] hover:bg-[#0B4F6C] text-[#0B4F6C] hover:text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    {srv.actionLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. Services We Provide To (7 Segments) */}
        <section className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6F61]">Who We Serve</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#212121] mt-0.5">
                Services We Provide To
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('corporate')}
              className="text-xs sm:text-sm font-bold text-[#0B4F6C] hover:text-[#FF6F61] inline-flex items-center gap-1"
            >
              Partner With Us (Corporate &amp; TPA Desk) <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {audiences.map((aud) => {
              const Icon = aud.icon;
              return (
                <div key={aud.title} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-[#FFF4F2] text-[#FF6F61] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-[#212121]">{aud.title}</h3>
                  <p className="text-xs text-[#666666] leading-relaxed">{aud.desc}</p>
                </div>
              );
            })}

            {/* 8th Grid Card: Direct Partnership CTA */}
            <div className="p-4 rounded-xl bg-[#0B4F6C] text-white flex flex-col justify-between space-y-3">
              <div>
                <p className="text-xs font-bold uppercase text-teal-200">B2B &amp; Referrals</p>
                <h3 className="font-bold text-base mt-1">Need a Diagnostic Tie-Up?</h3>
                <p className="text-xs text-teal-100 mt-1">
                  Talk directly to our Ravet center team for B2B rates, camps, or doctor referrals.
                </p>
              </div>
              <a
                href={waLink('Hi Vera Care Diagnostics, we would like to discuss a diagnostic tie-up / corporate service.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#FF6F61] hover:bg-[#E85A4F] text-white text-xs font-bold rounded-lg text-center transition"
              >
                Connect on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // ============================================================================
  // 16. SLIDE-OUT CART DRAWER (MULTI-MEMBER + VERA15 + SUNDAY VALIDATION)
  // ============================================================================
  const CartDrawer = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const hasCenter = cart.some((c) => c.requiresCenter);
    const [visitMode, setVisitMode] = useState(hasCenter ? 'Center Visit at Ravet' : 'Home Sample Collection');
    const [date, setDate] = useState(todayStr);
    const [slot, setSlot] = useState('Morning Fasting (8:00 AM – 10:30 AM)');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [locality, setLocality] = useState('Ravet');
    const [phoneError, setPhoneError] = useState('');

    useEffect(() => {
      if (hasCenter) setVisitMode('Center Visit at Ravet');
    }, [hasCenter]);

    const isSunday = useMemo(() => (date ? new Date(date + 'T00:00:00').getDay() === 0 : false), [date]);
    const slots = isSunday
      ? ['Morning Fasting (8:00 AM – 10:30 AM)', 'Late Morning (10:30 AM – 2:00 PM)']
      : ['Morning Fasting (8:00 AM – 10:30 AM)', 'Late Morning (10:30 AM – 1:30 PM)', 'Afternoon (2:00 PM – 5:30 PM)', 'Evening (5:30 PM – 8:30 PM)'];

    useEffect(() => {
      if (!slots.includes(slot)) setSlot(slots[0]);
    }, [isSunday]);

    if (!cartOpen) return null;

    const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.members, 0);
    const familySavings = cart.reduce((s, c) => s + getFamilyPricing(c.unitPrice, c.members).familyDiscount, 0);
    const afterFamily = subtotal - familySavings;
    const customBundleDiscount = cart.reduce((s, c) => {
      if (c.isCustomBundle && c.subItems && c.subItems.length >= 3) {
        const itemAfterFamily = getFamilyPricing(c.unitPrice, c.members).finalTotal;
        return s + Math.round(itemAfterFamily * 0.1);
      }
      return s;
    }, 0);
    const afterBundle = afterFamily - customBundleDiscount;
    const vera15Discount = vera15Applied ? Math.round(afterBundle * 0.15) : 0;
    const totalPayable = Math.max(0, afterBundle - vera15Discount);
    const totalSavings = familySavings + customBundleDiscount + vera15Discount;

    const handleCoupon = () => {
      if (couponInput.trim().toUpperCase() === 'VERA15') {
        setVera15Applied(true);
        showToast('VERA15 applied — 15% First-Time Discount active!');
      } else {
        showToast('Use code VERA15 for 15% OFF your first order');
      }
    };

    const checkout = (e) => {
      e.preventDefault();
      if (!isValidIndianPhone(phone)) {
        setPhoneError('Please enter a valid 10-digit mobile number (starting with 6–9).');
        return;
      }
      const lines = cart.map((c) => {
        const p = getFamilyPricing(c.unitPrice, c.members);
        if (c.subItems?.length) {
          const subLines = c.subItems.map((si) => `   • ${si.name}: ₹${si.price}`).join('\n');
          return `- ${c.name} (${c.members} Member${c.members > 1 ? 's' : ''}) = ₹${p.finalTotal}\n${subLines}`;
        }
        return `- ${c.name} (${c.members} Member${c.members > 1 ? 's' : ''}) = ₹${p.finalTotal}`;
      }).join('\n');
      const msg = `Hello Vera Care Diagnostics, Booking Confirmation:\n\nPatient: ${name}\nPhone: ${phone}\nLocality: ${locality}\nMode: ${visitMode}\nDate: ${date}${isSunday ? ' (Sunday)' : ''}\nSlot: ${slot}\n\nSelected Items:\n${lines}\n\nSubtotal: ₹${subtotal}${familySavings > 0 ? `\nFamily Discount: -₹${familySavings}` : ''}${customBundleDiscount > 0 ? `\nCustom Package Discount (10%): -₹${customBundleDiscount}` : ''}${vera15Discount > 0 ? `\nFirst-Time Discount (VERA15 15%): -₹${vera15Discount}` : ''}\nHome Collection Fee: Free within 10 km of Ravet lab\nTotal Payable: ₹${totalPayable}`;
      window.open(waLink(msg), '_blank', 'noopener');
      showToast('Opening WhatsApp with your booking summary!');
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
        <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
          <div className="px-5 py-4 border-b border-[#E5E7EB] flex justify-between items-center">
            <h3 className="font-bold text-base text-[#212121]">Your Cart ({cart.length})</h3>
            <button type="button" onClick={() => setCartOpen(false)}><X className="w-5 h-5 text-[#666666]" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12"><ShoppingCart className="w-10 h-10 text-gray-300 mx-auto mb-2" /><p className="font-bold text-[#212121]">Your cart is empty</p></div>
            ) : (
              <>
                <div className="space-y-2.5">
                  {cart.map((c) => {
                    const p = getFamilyPricing(c.unitPrice, c.members);
                    return (
                      <div key={c.id} className="p-3 rounded-xl border border-[#E5E7EB] space-y-2">
                        <div className="flex justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-xs font-bold text-[#212121]">{c.name}</p>
                            {c.subItems?.length > 0 && (
                              <ul className="mt-1.5 space-y-0.5 text-[11px] text-[#666666] bg-[#F8FAFC] p-2 rounded-lg border border-[#E5E7EB]">
                                {c.subItems.map((si) => (
                                  <li key={si.name} className="flex justify-between gap-2">
                                    <span className="truncate">• {si.name}</span>
                                    <span className="font-semibold text-[#212121] shrink-0">₹{si.price}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            <p className="text-xs font-extrabold text-[#212121] mt-1.5">
                              ₹{p.finalTotal.toLocaleString('en-IN')}{' '}
                              {p.familyDiscount > 0 && (
                                <span className="line-through text-[#666666] font-normal ml-1">₹{p.baseTotal}</span>
                              )}
                            </p>
                          </div>
                          <button type="button" onClick={() => removeFromCart(c.id)} className="text-[#666666] hover:text-red-600 self-start"><Trash2 className="w-4 h-4" /></button>
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          {MEMBER_TIERS.map((t) => (
                            <button key={t.count} type="button" onClick={() => updateCartMembers(c.id, t.count)} className={`py-1 rounded text-[10px] font-bold border ${c.members === t.count ? 'bg-[#FF6F61] text-white border-[#FF6F61]' : 'bg-[#F1F4F6] text-[#212121] border-[#E5E7EB]'}`}>
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* VERA15 First-Time Discount Toggle / Input */}
                <div className="flex gap-2">
                  <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="First-Time Code: VERA15" className="flex-1 px-3 py-2 text-xs border border-[#E5E7EB] rounded-lg uppercase" />
                  <button type="button" onClick={handleCoupon} className="px-4 py-2 text-xs font-bold text-[#FF6F61] border border-[#FF6F61] rounded-lg hover:bg-[#FFF4F2]">
                    {vera15Applied ? 'Applied ✓' : 'Apply'}
                  </button>
                </div>

                {/* Tata 1mg-Style Price Breakdown */}
                <div className="p-3.5 rounded-xl bg-[#F1F4F6] text-xs space-y-1.5">
                  <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
                  {familySavings > 0 && <div className="flex justify-between text-[#1AAB2A] font-semibold"><span>Multi-Member Family Discount</span><span>-₹{familySavings.toLocaleString('en-IN')}</span></div>}
                  {customBundleDiscount > 0 && <div className="flex justify-between text-[#1AAB2A] font-semibold"><span>Custom Package Discount (10%)</span><span>-₹{customBundleDiscount.toLocaleString('en-IN')}</span></div>}
                  {vera15Discount > 0 && <div className="flex justify-between text-[#1AAB2A] font-semibold"><span>First-Time Discount (VERA15 15%)</span><span>-₹{vera15Discount.toLocaleString('en-IN')}</span></div>}
                  <div className="flex justify-between text-[#1AAB2A]">
                    <span>Home Collection Fee</span>
                    <span className="font-semibold">Free within 10 km</span>
                  </div>
                  <p className="text-[10px] text-[#666666] leading-snug">
                    *Home sample collection is free within 10 km of our Ravet lab; nominal visit charges apply beyond 10 km.
                  </p>
                  <div className="flex justify-between font-extrabold text-sm text-[#212121] pt-2 border-t border-[#E5E7EB]">
                    <span>Total Payable</span><span>₹{totalPayable.toLocaleString('en-IN')}</span>
                  </div>
                  {totalSavings > 0 && (
                    <div className="mt-2 p-2 rounded-lg bg-[#E8F8EC] text-[#1AAB2A] font-bold text-center">
                      🎉 Total Savings on this order: ₹{totalSavings.toLocaleString('en-IN')}
                    </div>
                  )}
                </div>

                <form onSubmit={checkout} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {['Home Sample Collection', 'Center Visit at Ravet'].map((m) => (
                      <button key={m} type="button" disabled={hasCenter && m === 'Home Sample Collection'} onClick={() => setVisitMode(m)} className={`py-2 px-2 text-[11px] font-bold rounded-lg border ${visitMode === m ? 'border-[#FF6F61] bg-[#FFF4F2] text-[#FF6F61]' : 'border-[#E5E7EB] text-[#666666]'} ${hasCenter && m === 'Home Sample Collection' ? 'opacity-40 cursor-not-allowed' : ''}`}>
                        {m}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" min={todayStr} required value={date} onChange={(e) => setDate(e.target.value)} className="px-2.5 py-2 text-xs border border-[#E5E7EB] rounded-lg" />
                    <select value={locality} onChange={(e) => setLocality(e.target.value)} className="px-2.5 py-2 text-xs border border-[#E5E7EB] rounded-lg bg-white">
                      {CLINIC.areas.map((a) => <option key={a}>{a}</option>)}
                    </select>
                  </div>
                  <div>
                    <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5E7EB] rounded-lg bg-white">
                      {slots.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    {isSunday && <p className="text-[11px] text-[#FF6F61] font-semibold mt-1">Sunday hours: 8:00 AM – 2:00 PM only.</p>}
                  </div>
                  <input required placeholder="Patient Name *" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg" />
                  <input
                      required
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                      title="Enter a valid 10-digit mobile number starting with 6–9"
                      placeholder="Mobile / WhatsApp (10 digits) *"
                      value={phone}
                      onChange={(e) => {
                        setPhone(sanitizePhone(e.target.value));
                        if (phoneError) setPhoneError('');
                      }}
                      className={`w-full px-3 py-2 text-sm border rounded-lg ${
                        phoneError ? 'border-red-500' : 'border-[#E5E7EB]'
                      }`}
                    />
                    {phoneError && <p className="text-[11px] text-red-600 font-semibold mt-1">{phoneError}</p>}
                  <button type="submit" className="w-full py-3 bg-[#1AAB2A] hover:bg-green-700 text-white font-bold text-sm rounded-lg">
                    Confirm Booking on WhatsApp
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 17. COMPARE MODAL & UPLOAD PRESCRIPTION MODAL
  // ============================================================================
    const COMPARE_TEST_ROWS = [
    { label: '12-Lead Digital ECG (In-House)', test: /\becg\b/i },
    { label: 'Complete Blood Count (CBC / Hemogram)', test: /\b(cbc|hemogram)\b/i },
    { label: 'ESR', test: /\besr\b/i },
    { label: 'CRP (C-Reactive Protein)', test: /\b(crp|c-reactive)\b/i },
    { label: 'Blood Group (ABO & Rh)', test: /blood group/i },
    { label: 'Fasting / PP Blood Sugar', test: /(blood sugar|glucose)/i },
    { label: 'HbA1c (3-Month Avg Sugar)', test: /hba1c/i },
    { label: 'Fasting Insulin', test: /insulin/i },
    { label: 'Liver Function Test (LFT / SGOT / SGPT)', test: /(liver|\blft\b|sgot|sgpt)/i },
    { label: 'Gamma GT (GGT)', test: /(gamma gt|\bggt\b)/i },
    { label: 'Kidney Function Test (KFT / RFT)', test: /(kidney|\brft\b|creatinine)/i },
    { label: 'Electrolytes (Na, K, Cl)', test: /electrolytes/i },
    { label: 'eGFR (Kidney Filtration)', test: /egfr/i },
    { label: 'Urine Routine & Microscopy', test: /urine routine/i },
    { label: 'Urine Microalbumin', test: /microalbumin/i },
    { label: 'Lipid Profile (Cholesterol)', test: /lipid/i },
    { label: 'Advanced Cardiac (hs-CRP / Apo A1/B / Lp(a) / Homocysteine)', test: /(hs-crp|apo a1|apo b|lipoprotein|homocysteine)/i },
    { label: 'Thyroid Profile (T3, T4, TSH)', test: /(thyroid|\btsh\b)/i },
    { label: 'Free Thyroid (FT3, FT4)', test: /(free t3|free t4|\bft3\b|\bft4\b)/i },
    { label: 'Vitamin D (25-OH)', test: /(vitamin d|vit d)/i },
    { label: 'Vitamin B12', test: /(vitamin b12|vit b12|\bb12\b)/i },
    { label: 'Complete Vitamins (A, E, K & B-Complex)', test: /(vitamin a|vitamin e|vitamin k|biotin)/i },
    { label: 'Iron Profile / Serum Ferritin', test: /(iron|ferritin)/i },
    { label: 'Serum Calcium / Phosphorus', test: /(calcium|phosphorus)/i },
    { label: 'Uric Acid', test: /uric acid/i },
    { label: 'RA Factor (Rheumatoid)', test: /ra factor/i },
    { label: 'ANA / ASO Titre (Autoimmune)', test: /(\bana\b|aso titre)/i },
    { label: 'Dengue (NS1 / IgG / IgM)', test: /dengue/i },
    { label: 'Malaria Antigen', test: /malaria/i },
    { label: 'Typhoid (Widal / TyphiDot)', test: /(typhoid|typhidot|widal)/i },
    { label: 'Chikungunya IgG / IgM', test: /chikungunya/i },
    { label: 'Infectious Screen (HIV / HBsAg / HCV / VDRL)', test: /(\bhiv\b|hbsag|\bhcv\b|vdrl|electrophoresis)/i },
    { label: 'Hormones (FSH, LH, Prolactin, Testosterone, AMH)', test: /(\bfsh\b|\blh\b|prolactin|testosterone|\bamh\b|estrogen|progesterone|cortisol)/i },
    { label: 'PSA (Prostate Specific Antigen)', test: /\bpsa\b/i },
    { label: 'CA-125 / CEA / AFP (Tumour Markers)', test: /(ca-125|ca 125|\bcea\b|\bafp\b|ca 19\.9|ca 15\.3|beta hcg)/i },
    { label: '22 Toxic Elements & Heavy Metals', test: /(toxic elements|heavy metals)/i }
  ];

  const CompareModal = () => {
    const [onlyDiff, setOnlyDiff] = useState(false);

    if (!compareOpen) return null;
    const pkgs = PACKAGES.filter((p) => compareIds.includes(p.id));

    const getCorpus = (pkg) =>
      (pkg.tests || [])
        .map((t) => `${t.title} ${(t.params || []).join(' ')}`)
        .join(' ');

    const corpora = pkgs.map((p) => getCorpus(p));

    const visibleRows = COMPARE_TEST_ROWS.filter((row) => {
      const flags = corpora.map((c) => row.test.test(c));
      const anyIncluded = flags.some(Boolean);
      if (!anyIncluded) return false;
      if (onlyDiff) {
        const allSame = flags.every((f) => f === flags[0]);
        return !allSame;
      }
      return true;
    });

    return (
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
          {/* Sticky Header */}
          <div className="px-6 py-4 border-b border-[#E5E7EB] flex flex-wrap justify-between items-center gap-3 sticky top-0 bg-white z-10">
            <div>
              <h3 className="font-bold text-lg text-[#212121]">
                Compare Packages Side-by-Side ({pkgs.length})
              </h3>
              <p className="text-xs text-[#666666]">
                Full test-by-test &amp; parameter breakdown
              </p>
            </div>
            <div className="flex items-center gap-3">
              {pkgs.length > 1 && (
                <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#212121] bg-[#F1F4F6] px-3 py-1.5 rounded-lg cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyDiff}
                    onChange={(e) => setOnlyDiff(e.target.checked)}
                    className="accent-[#FF6F61]"
                  />
                  Show Differences Only
                </label>
              )}
              <button type="button" onClick={() => setCompareOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* 1. Overview & Test-by-Test Matrix */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr>
                    <th className="p-3 bg-[#F1F4F6] border border-[#E5E7EB] min-w-[210px]">
                      Package Overview &amp; Tests
                    </th>
                    {pkgs.map((p) => (
                      <th
                        key={p.id}
                        className="p-3 bg-[#FFF4F2] border border-[#E5E7EB] font-bold text-[#212121] min-w-[180px]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span>{p.name}</span>
                          <button
                            type="button"
                            onClick={() => toggleCompare(p.id)}
                            title="Remove from comparison"
                            className="text-gray-400 hover:text-red-500 shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 font-bold bg-[#F1F4F6] border border-[#E5E7EB]">Price (1 Member)</td>
                    {pkgs.map((p) => (
                      <td key={p.id} className="p-3 border border-[#E5E7EB] font-extrabold text-[#FF6F61]">
                        ₹{p.price.toLocaleString('en-IN')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-[#F1F4F6] border border-[#E5E7EB]">Tests / Parameters</td>
                    {pkgs.map((p) => (
                      <td key={p.id} className="p-3 border border-[#E5E7EB] font-semibold">{p.testCountLabel}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-[#F1F4F6] border border-[#E5E7EB]">Fasting</td>
                    {pkgs.map((p) => (
                      <td key={p.id} className="p-3 border border-[#E5E7EB]">{p.fastingText}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-[#F1F4F6] border border-[#E5E7EB]">Report TAT</td>
                    {pkgs.map((p) => (
                      <td key={p.id} className="p-3 border border-[#E5E7EB] text-[#1AAB2A] font-semibold">{p.tat}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold bg-[#F1F4F6] border border-[#E5E7EB]">Collection</td>
                    {pkgs.map((p) => (
                      <td key={p.id} className="p-3 border border-[#E5E7EB]">{p.collectionMode}</td>
                    ))}
                  </tr>

                  {/* Section Divider */}
                  <tr>
                    <td
                      colSpan={pkgs.length + 1}
                      className="px-3 py-2 bg-[#0B4F6C] text-white text-xs font-extrabold uppercase tracking-wider"
                    >
                      Test-by-Test Inclusion Comparison ({visibleRows.length})
                    </td>
                  </tr>

                  {visibleRows.length === 0 ? (
                    <tr>
                      <td colSpan={pkgs.length + 1} className="p-4 text-center text-xs text-[#666666] border border-[#E5E7EB]">
                        All compared packages cover the exact same test categories. Uncheck &ldquo;Show Differences Only&rdquo; to view all tests.
                      </td>
                    </tr>
                  ) : (
                    visibleRows.map((row) => (
                      <tr key={row.label} className="hover:bg-[#F8FAFC]">
                        <td className="p-2.5 px-3 font-medium bg-[#F8FAFC] border border-[#E5E7EB] text-[#212121]">
                          {row.label}
                        </td>
                        {corpora.map((corpus, idx) => {
                          const included = row.test.test(corpus);
                          return (
                            <td
                              key={`${pkgs[idx].id}-${row.label}`}
                              className="p-2.5 px-3 border border-[#E5E7EB] text-center"
                            >
                              {included ? (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1AAB2A] bg-[#E8F8EC] px-2.5 py-0.5 rounded-full">
                                  <Check className="w-3.5 h-3.5" /> Included
                                </span>
                              ) : (
                                <span className="text-xs text-gray-400 font-semibold">—</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* 2. Complete Parameter Breakdown Per Package */}
            <div>
              <h4 className="font-bold text-sm sm:text-base text-[#212121] mb-3">
                Complete Included Tests &amp; Parameters
              </h4>
              <div className={`grid gap-4 ${pkgs.length === 1 ? 'grid-cols-1' : pkgs.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'}`}>
                {pkgs.map((p) => {
                  const inCart = cart.some((c) => c.id === p.id);
                  return (
                    <div key={p.id} className="bg-[#F8FAFC] rounded-xl border border-[#E5E7EB] p-4 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="font-bold text-sm text-[#0B4F6C]">{p.name}</p>
                        <p className="text-xs font-extrabold text-[#FF6F61] mt-0.5">₹{p.price.toLocaleString('en-IN')}</p>
                        <div className="mt-3 space-y-2.5">
                          {(p.tests || []).map((t) => (
                            <div key={t.title} className="bg-white p-2.5 rounded-lg border border-[#E5E7EB]">
                              <p className="text-xs font-bold text-[#212121]">{t.title}</p>
                              <p className="text-[11px] text-[#666666] mt-0.5 leading-relaxed">
                                {(t.params || []).join(', ')}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!inCart) addToCart(p, getMembers(p.id));
                          setCompareOpen(false);
                          setCartOpen(true);
                        }}
                        className={`w-full py-2.5 text-xs font-bold text-white rounded-lg transition ${
                          inCart ? 'bg-[#1AAB2A] hover:bg-green-700' : 'bg-[#FF6F61] hover:bg-[#E85A4F]'
                        }`}
                      >
                        {inCart ? 'Go to Cart' : 'Add to Cart & Book'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // const RxModal = () => {
  //   const [name, setName] = useState('');
  //   const [phone, setPhone] = useState('');
  //   if (!rxModalOpen) return null;
  //   return (
  //     <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
  //       <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-3">
  //         <div className="flex justify-between items-center"><h3 className="font-bold text-lg text-[#212121]">Upload Prescription</h3><button type="button" onClick={() => setRxModalOpen(false)}><X className="w-5 h-5" /></button></div>
  //         <p className="text-xs text-[#666666]">Send your doctor&apos;s prescription on WhatsApp for an instant quote &amp; VERA15 first-time discount.</p>
  //         <form onSubmit={(e) => { e.preventDefault(); window.open(waLink(`Hi Vera Care Diagnostics, sharing prescription for quote.\nPatient: ${name}\nPhone: ${phone}`), '_blank', 'noopener'); setRxModalOpen(false); }} className="space-y-3">
  //           <input required placeholder="Patient Name *" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg" />
  //           <input required type="tel" placeholder="WhatsApp Number *" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg" />
  //           <button type="submit" className="w-full py-3 bg-[#1AAB2A] text-white font-bold text-sm rounded-lg">Send on WhatsApp</button>
  //         </form>
  //       </div>
  //     </div>
  //   );
  // };

  // ============================================================================
  // 18. MAIN LAYOUT SHELL + INFINITE TPA MARQUEE SCROLLER
  // ============================================================================
  
    const RxModal = () => {
      const [name, setName] = useState('');
      const [phone, setPhone] = useState('');
      const [message, setMessage] = useState('');
      const [phoneError, setPhoneError] = useState('');

      if (!rxModalOpen) return null;

      const handleRxSubmit = (e) => {
        e.preventDefault();
        if (!isValidIndianPhone(phone)) {
          setPhoneError('Enter a valid 10-digit mobile number (starting with 6–9).');
          return;
        }

        const lines = [
          'Hi Vera Care Diagnostics, sharing prescription for quote.',
          `Patient: ${name}`,
          `Phone: ${phone}`,
        ];
        if (message.trim()) lines.push(`Message: ${message.trim()}`);

        window.open(waLink(lines.join('\n')), '_blank', 'noopener');
        setRxModalOpen(false);
        showToast('Opening WhatsApp — please attach your prescription photo or PDF in the chat.');
      };

      return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#212121]">Send Prescription on WhatsApp</h3>
              <button type="button" onClick={() => setRxModalOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-xs text-[#666666]">
              Enter your details below and share your doctor&apos;s prescription on WhatsApp for an instant quote &amp; VERA15 first-time discount.
            </p>

            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Note:</strong> Please attach your prescription photo or PDF directly inside the WhatsApp chat after it opens.
              </span>
            </div>

            <form onSubmit={handleRxSubmit} className="space-y-3">
              <input
                required
                placeholder="Patient Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61]"
              />
              <div>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit mobile number starting with 6–9"
                  placeholder="WhatsApp Number (10 digits) *"
                  value={phone}
                  onChange={(e) => {
                    setPhone(sanitizePhone(e.target.value));
                    if (phoneError) setPhoneError('');
                  }}
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61] ${
                    phoneError ? 'border-red-500' : 'border-[#E5E7EB]'
                  }`}
                />
                {phoneError && <p className="text-[11px] text-red-600 font-semibold mt-1">{phoneError}</p>}
              </div>
              <textarea
                rows={2}
                placeholder="Optional: Any message, preferred slot, or tests to check..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61] resize-none"
              />
              <button type="submit" className="w-full py-3 bg-[#1AAB2A] hover:bg-green-700 text-white font-bold text-sm rounded-lg transition">
                Send on WhatsApp
              </button>
            </form>
          </div>
        </div>
      );
    };
  
    const CustomPackageModal = () => {
    const [q, setQ] = useState('');
    const [selectedIds, setSelectedIds] = useState([]);

    if (!customPkgOpen) return null;

    const allOptions = [...INDIVIDUAL_TESTS, ...SCANS];
    const filtered = allOptions.filter(
      (item) =>
        item.name.toLowerCase().includes(q.trim().toLowerCase()) ||
        item.category.toLowerCase().includes(q.trim().toLowerCase())
    );

    const toggleItem = (id) => {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    };

    const selectedItems = allOptions.filter((i) => selectedIds.includes(i.id));
    const rawTotal = selectedItems.reduce((sum, i) => sum + i.price, 0);
    const qualifiesDiscount = selectedItems.length >= 3;
    const bundleDiscount = qualifiesDiscount ? Math.round(rawTotal * 0.1) : 0;
    const finalPrice = rawTotal - bundleDiscount;

    const addCustomBundle = () => {
      if (selectedItems.length === 0) return;
      const summaryNames = selectedItems.slice(0, 3).map((i) => i.name).join(', ');
      const extraCount = selectedItems.length > 3 ? ` +${selectedItems.length - 3} more` : '';
      addToCart(
        {
          id: `custom-bundle-${selectedIds.slice().sort().join('-')}`,
          name: `Custom Package (${selectedItems.length} Tests: ${summaryNames}${extraCount})`,
          price: rawTotal,
          requiresCenter: selectedItems.some((i) => i.requiresCenter),
          fasting: selectedItems.some((i) => i.fasting),
          isCustomBundle: true,
          subItems: selectedItems.map((i) => ({ name: i.name, price: i.price }))
        },
        1
      );
      setCustomPkgOpen(false);
      setCartOpen(true);
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#0B4F6C] text-white">
            <div>
              <h3 className="font-bold text-lg">Create Your Own Package</h3>
              <p className="text-xs text-teal-100">
                Select any 3+ tests or scans to unlock an automatic 10% Bundle Discount
              </p>
            </div>
            <button type="button" onClick={() => setCustomPkgOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 border-b border-[#E5E7EB]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search CBC, Thyroid, Vitamin D, Sugar, ECG, TMT..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#F1F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filtered.map((item) => {
              const checked = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
                    checked
                      ? 'border-[#0B4F6C] bg-[#ECF8F9]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#0B4F6C]/50'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#212121] truncate">{item.name}</p>
                    <p className="text-[10px] text-[#666666]">
                      {item.category} • {item.fastingText}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-extrabold text-[#0B4F6C]">₹{item.price}</span>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border text-xs ${
                        checked
                          ? 'bg-[#0B4F6C] border-[#0B4F6C] text-white'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="px-6 py-4 border-t border-[#E5E7EB] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#666666]">
                {selectedItems.length} selected{' '}
                {qualifiesDiscount ? (
                  <span className="text-[#1AAB2A] font-bold">• 10% Bundle OFF Applied (-₹{bundleDiscount})</span>
                ) : (
                  <span className="text-[#FF6F61] font-semibold">
                    • Add {Math.max(1, 3 - selectedItems.length)} more for 10% OFF
                  </span>
                )}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-[#212121]">₹{finalPrice.toLocaleString('en-IN')}</span>
                {bundleDiscount > 0 && (
                  <span className="text-xs text-[#666666] line-through">₹{rawTotal.toLocaleString('en-IN')}</span>
                )}
              </div>
            </div>

            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={addCustomBundle}
              className="px-6 py-3 bg-[#FF6F61] hover:bg-[#E85A4F] disabled:opacity-40 text-white font-bold text-sm rounded-xl transition"
            >
              Add Package to Cart
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  const navLinks = [
    ['Home', 'home'],
    ['Health Score', 'health-score'],
    ['Packages', 'packages'],
    ['Pathology Tests', 'tests'],
    ['Diagnostic Tests', 'scans'],
    ['Services', 'services'],
    ['Corporate & TPA', 'corporate'],
    ['Contact', 'contact']
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F4F6] text-[#212121] font-sans">
      {/* CSS for Infinite Smooth Marquee */}
      <style>{`
        @keyframes veraMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .vera-marquee-track {
          display: flex;
          width: max-content;
          animation: veraMarquee 32s linear infinite;
        }
        .vera-marquee-track:hover {
          animation-play-state: paused;
        }

        .vera-review-track {
          display: flex;
          width: max-content;
          animation: veraMarquee 50s linear infinite;
        }
        .vera-review-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top Sticky First-Time Discount Strip (1mg-style) */}
      <div className="bg-[#212121] text-white text-[11px] sm:text-xs py-2 px-4 flex flex-wrap items-center justify-center gap-2.5">
        <span>🎉 First-Time Booking Offer: Get <strong>EXTRA 15% OFF</strong> on your first order! Code: <strong className="text-[#FF6F61]">VERA15</strong></span>
        <button
          type="button"
          onClick={() => { setVera15Applied(true); setCouponInput('VERA15'); showToast('Code VERA15 applied — 15% OFF active in cart!'); }}
          className={`px-2.5 py-0.5 rounded font-bold text-[11px] transition ${vera15Applied ? 'bg-[#1AAB2A] text-white' : 'bg-[#FF6F61] hover:bg-[#E85A4F] text-white'}`}
        >
          {vera15Applied ? 'Applied ✓' : 'Apply VERA15'}
        </button>
      </div>

      {/* Utility Bar with Click-to-Dial & Open in Maps */}
      <div className="bg-[#FFF4F2] border-b border-[#E5E7EB] text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 text-[#212121]">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#FF6F61]" /> {CLINIC.hoursWeekday} | {CLINIC.hoursSunday}</span>
          <div className="flex items-center gap-4 font-bold">
            <a href={CLINIC.phoneTel} className="flex items-center gap-1 hover:text-[#FF6F61]"><Phone className="w-3.5 h-3.5 text-[#FF6F61]" /> {CLINIC.phoneDisplay}</a>
            <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[#1AAB2A] hover:underline"><MapPin className="w-3.5 h-3.5" /> Open in Google Maps</a>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-lg border border-[#E5E7EB]"><Menu className="w-5 h-5" /></button>
            <button type="button" onClick={() => navigate('home')}><BrandLogo /></button>
          </div>

          {/* Smart Synonym Search */}
          <div className="order-3 lg:order-2 w-full lg:w-[390px] xl:w-[450px] relative">
            <div className="relative">
              <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => { setSearchQuery(e.target.value); setSearchFocused(true); }}
                placeholder="Search sugar, heart, PCOD, dengue, ECG, TMT, CBC..."
                className="w-full pl-10 pr-8 py-2 text-xs sm:text-sm bg-[#F1F4F6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F61] focus:bg-white"
              />
              {searchQuery && <button type="button" onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#666666]"><X className="w-4 h-4" /></button>}
            </div>
            {searchFocused && searchQuery && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-[#E5E7EB] rounded-xl shadow-xl z-50 overflow-hidden">
                {searchResults.length === 0 ? (
                  <p className="p-3 text-xs text-[#666666]">No direct match. Upload your prescription for custom tests.</p>
                ) : (
                  searchResults.map((r) => (
                    <button key={`${r.badge}-${r.id}`} type="button" onClick={r.action} className="w-full text-left px-4 py-2.5 hover:bg-[#FFF4F2] border-b border-gray-100 last:border-0 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#FF6F61]">{r.badge}</span>
                        <p className="text-xs font-bold text-[#212121]">{r.name}</p>
                        <p className="text-[11px] text-[#666666]">{r.sub}</p>
                      </div>
                      <span className="text-xs font-extrabold text-[#212121]">₹{r.price}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="order-2 lg:order-3 flex items-center gap-2">
            <button type="button" onClick={() => setRxModalOpen(true)} className="px-3 py-2 text-xs font-bold text-[#FF6F61] bg-[#FFF4F2] rounded-lg border border-[#FF6F61]/30 flex items-center gap-1">
              <Upload className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Upload Rx</span>
            </button>
            <button type="button" onClick={() => setCartOpen(true)} className="px-3.5 py-2 text-xs font-bold text-white bg-[#FF6F61] hover:bg-[#E85A4F] rounded-lg flex items-center gap-1.5">
              <ShoppingCart className="w-4 h-4" />
              <span>Cart</span>
              <span className="bg-white text-[#FF6F61] px-1.5 rounded-full text-[11px] font-extrabold">{cart.length}</span>
            </button>
          </div>
        </div>

        <nav className="hidden lg:block border-t border-[#E5E7EB] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 text-xs font-bold text-[#212121]">
            {navLinks.map(([l, t]) => (
              <button key={t} type="button" onClick={() => navigate(t)} className={`py-2.5 border-b-2 transition ${page === t ? 'border-[#FF6F61] text-[#FF6F61]' : 'border-transparent hover:text-[#FF6F61]'}`}>
                {l}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex">
          <div className="w-72 bg-white h-full p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#E5E7EB]"><BrandLogo /><button type="button" onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5" /></button></div>
              <div className="py-3 space-y-1 text-sm font-bold">
                {navLinks.map(([l, t]) => <button key={t} type="button" onClick={() => navigate(t)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FFF4F2]">{l}</button>)}
              </div>
            </div>
            <a href={CLINIC.phoneTel} className="py-3 bg-[#FF6F61] text-white text-center text-xs font-bold rounded-lg">Call {CLINIC.phoneDisplay}</a>
          </div>
        </div>
      )}

      {/* Active Page */}
      <main className="flex-1">
        {page === 'home' && <HomePage />}
        {page === 'health-score' && (
          <HealthScoreAssessment
            cart={cart}
            addToCart={addToCart}
            setCartOpen={setCartOpen}
            renderPackageCard={(pkg) => <PackageCard key={pkg.id} pkg={pkg} />}
          />
        )}
        {page === 'packages' && <PackagesPage />}
        {page === 'tests' && <TestsPage />}
        {page === 'scans' && <ScansPage />}
        {page === 'services' && <ServicesPage />}
        {page === 'detail' && <DetailPage />}
        {page === 'corporate' && <CorporatePage />}
        {page === 'contact' && <ContactPage />}
      </main>

      {/* LOCAL DIAGNOSTIC SERVICES & PCMC SERVICE COVERAGE (SEO + PATIENT INFO) */}
      <section className="bg-[#F8FAFC] border-t border-[#E5E7EB] py-8 text-xs text-[#666666]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div>
            <h2 className="text-sm font-bold text-[#212121] mb-1.5">
              Diagnostic &amp; Pathology Services at Vera Care Diagnostics, Ravet
            </h2>
            <p className="leading-relaxed">
              Looking for a trusted pathology lab or diagnostic centre in Ravet &amp; PCMC? <br></br>
              Visit us at 97 Sonigara Bizz, Aundh–Ravet BRTS Road for automated{' '}
              <strong>Blood Tests</strong> (CBC, Thyroid, HbA1c, Lipid, LFT, KFT, Vitamin D &amp; B12),{' '}
              <strong>Urine Tests</strong> (Routine &amp; Culture), confidential <strong>HIV 1 &amp; 2 Screening</strong>,{' '}
              in-house <strong>12-Lead ECG (Electrocardiogram)</strong>, <strong>TMT (Treadmill Stress Test)</strong>,{' '}
              <strong>PFT (Pulmonary Function / Lung Capacity Test / Spirometry)</strong>,{' '}
              <strong>Pure Tone Audiometry (Hearing Sensitivity Test)</strong>, <strong>2D Echo</strong>,{' '}
              <strong>USG Sonography</strong>, and <strong>Digital X-Ray</strong>.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#212121] mb-1.5">
              Free Home Sample Collection Across Ravet, PCMC &amp; Nearby Pune Areas
            </h3>
            <p className="leading-relaxed">
              {CLINIC.service_areas.join(' • ')} and all nearby PCMC localities.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Slate Footer */}
      <footer className="bg-[#1E293B] text-slate-300 pt-12 pb-20 sm:pb-10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-700">
          <div className="space-y-3">
            <BrandLogo dark /> <br></br>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-teal-300 font-bold text-[11px]">
              <BadgeCheck className="w-3.5 h-3.5 text-[#8DC63F] shrink-0" />
              <span>ISO 9001:2015 • IAF Accredited</span>
            </div>
            <p className="text-slate-400 leading-relaxed">{CLINIC.address}</p>
            <div>
              <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#1AAB2A] font-bold hover:underline">
                <MapPin className="w-3.5 h-3.5" /> Open in Google Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-white uppercase">Navigation</p>
            {navLinks.map(([l, t]) => <button key={t} type="button" onClick={() => navigate(t)} className="block hover:text-[#FF6F61]">{l}</button>)}
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-white uppercase">Contact &amp; Hours</p>
            <p>{CLINIC.hoursWeekday}</p>
            <p>{CLINIC.hoursSunday}</p>
            <a href={CLINIC.phoneTel} className="block text-white font-bold hover:text-[#FF6F61]">{CLINIC.phoneDisplay}</a>
            <a href={`mailto:${CLINIC.email}`} className="block text-slate-300 hover:text-[#FF6F61] break-all">
              {CLINIC.email}
            </a>
            <div className="flex gap-3 pt-1">
              <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1"><Instagram className="w-3.5 h-3.5" /> Instagram</a>
              <a href={CLINIC.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1"><Linkedin className="w-3.5 h-3.5" /> LinkedIn</a>
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-white uppercase">In-House Diagnostics</p>
            <button type="button" onClick={() => navigate('scans')} className="block hover:text-[#FF6F61]">12-Lead Digital ECG</button>
            <button type="button" onClick={() => navigate('scans')} className="block hover:text-[#FF6F61]">Treadmill Stress Test (TMT)</button>
            <button type="button" onClick={() => navigate('scans')} className="block hover:text-[#FF6F61]">PFT / Lung Capacity Test</button>
            <button type="button" onClick={() => navigate('scans')} className="block hover:text-[#FF6F61]">Pure Tone Audiometry</button>
            <button type="button" onClick={() => navigate('tests')} className="block hover:text-[#FF6F61]">Pathology, Blood &amp; Urine Tests</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Vera Care Diagnostics, Ravet, Pune. All rights reserved.</p>
          <p>ISO 9001:2015 (IAF Accredited) • 5.0★ Google Rated • In-House Pathology, ECG, TMT, PFT &amp; Audiometry</p>
        </div>
      </footer>

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#212121] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 text-xs">
          <span className="font-bold flex items-center gap-1.5"><Scale className="w-4 h-4 text-[#FF6F61]" /> {compareIds.length} Selected</span>
          <button type="button" onClick={() => setCompareOpen(true)} className="px-3.5 py-1.5 bg-[#FF6F61] rounded-full font-bold">Compare Now</button>
          <button type="button" onClick={() => setCompareIds([])} className="text-gray-400 hover:text-white"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Floating WhatsApp & Call Stack */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <a href={CLINIC.phoneTel} className="px-3.5 py-3 rounded-full bg-[#212121] hover:bg-black text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
          <Phone className="w-4 h-4 text-[#FF6F61]" /> <span className="hidden sm:inline">Call Now</span>
        </a>
        <a href={waLink('Hello Vera Care Diagnostics, I would like to book a test.')} target="_blank" rel="noopener noreferrer" className="px-4 py-3 rounded-full bg-[#1AAB2A] hover:bg-green-700 text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
          <MessageCircle className="w-4 h-4" /> <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      <CartDrawer />
      <CompareModal />
      <RxModal />
      <CustomPackageModal />

      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#212121] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}