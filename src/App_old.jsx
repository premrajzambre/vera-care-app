import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Phone, ShoppingCart, Upload, MapPin, Clock, ShieldCheck, Star,
  ChevronDown, ChevronRight, ChevronUp, X, Menu, CheckCircle2, HeartPulse,
  Activity, Stethoscope, Building2, FileText, Sparkles, ArrowRight,
  MessageCircle, Users, Calendar, Award, HelpCircle, Filter, AlertCircle,
  BookOpen, Home, Plus, Trash2, Check
} from 'lucide-react';

// ============================================================================
// 1. REAL BRAND CONSTANTS & AUTHENTIC VERA CARE DIAGNOSTICS DATA
// ============================================================================
const BRAND = {
  name: 'Vera Care Diagnostics',
  tagline: 'Accurate Diagnostics, Compassionate Care',
  phoneDisplay: '+91 91569 51325',
  phoneRaw: '919156951325',
  email: 'veracarediagnostics@gmail.com',
  address: 'Office No. 306, 97 Sonigara Bizz, Mhaske Vasti, Aundh–Ravet BRTS Rd, Kiwale, Ravet, Pimpri-Chinchwad, Pune, Maharashtra 412101',
  hoursWeekday: 'Mon–Sat: 8:00 AM – 9:00 PM',
  hoursSunday: 'Sun: 8:00 AM – 2:00 PM',
  rating: '5.0',
  reviewCount: '29+',
};

const LOCALITIES = ['Ravet', 'Kiwale', 'Punawale', 'Nigdi', 'Akurdi', 'Wakad', 'Dehu Road', 'PCMC'];

const waLink = (text) => `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(text)}`;

// Multi-member pricing helper (Healthians family discount model)
const getMemberPricing = (offerPrice, mrpPrice, members) => {
  if (members === 1) return { offer: offerPrice, mrp: mrpPrice, extraDiscount: 0 };
  if (members === 2) {
    const offer = Math.round(offerPrice * 2 * 0.92); // Extra 8% off for 2 members
    return { offer, mrp: mrpPrice * 2, extraDiscount: 8 };
  }
  const offer = Math.round(offerPrice * 3 * 0.88); // Extra 12% off for 3 members
  return { offer, mrp: mrpPrice * 3, extraDiscount: 12 };
};

// 10 Tiered Healthians-Style Packages
const PACKAGES = [
  {
    id: 'make-ravet-healthy-2026',
    name: 'Make Ravet Healthy Package 2026',
    shortName: 'Make Ravet Healthy 2026',
    category: 'Full Body',
    params: 7,
    offer: 199,
    mrp: 699,
    fasting: false,
    fastingText: 'No Fasting Required',
    tat: '6 Hours',
    sample: 'Blood',
    tag: 'Entry Special',
    bookedRecently: '420+ booked in Ravet',
    risks: ['diabetes', 'anaemia', 'immunity', 'fatigue'],
    habits: ['junk-food', 'zero-exercise', 'poor-nutrition'],
    summary: 'Affordable entry-level wellness screening designed for Ravet & PCMC families to check essential sugar, hemoglobin, and cholesterol.',
    profiles: [
      { title: 'Complete Blood Count (Basic)', tests: ['Hemoglobin', 'Total RBC Count', 'Total WBC Count', 'Platelet Count'] },
      { title: 'Diabetes & Heart Screen', tests: ['Random Blood Sugar (RBS)', 'Total Cholesterol', 'Triglycerides'] }
    ],
    faqs: [
      { q: 'Is fasting required for Make Ravet Healthy Package?', a: 'No fasting is required. You can give your sample at any time of the day.' },
      { q: 'Is home sample collection free?', a: 'Yes, free home sample collection is available across Ravet, Kiwale, and Punawale.' }
    ]
  },
  {
    id: 'healthy-india-lite',
    name: 'Healthy India 2026 Full Body Checkup — Lite',
    shortName: 'Full Body Checkup — Lite',
    category: 'Full Body',
    params: 80,
    offer: 999,
    mrp: 3999,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: '8 Hours',
    sample: 'Blood & Urine',
    tag: '75% OFF',
    bookedRecently: '1.2k+ booked this month',
    risks: ['thyroid', 'liver', 'kidney', 'heart', 'diabetes', 'anaemia'],
    habits: ['junk-food', 'zero-exercise', 'stress', 'eating-poorly'],
    summary: 'Comprehensive 80-parameter baseline health checkup covering Liver, Kidney, Lipid, Thyroid, CBC, Blood Sugar, and Urine Routine.',
    profiles: [
      { title: 'Complete Blood Count (24 Params)', tests: ['Hemoglobin', 'RBC, WBC, Platelets', 'MCV, MCH, MCHC', 'Neutrophils, Lymphocytes, Eosinophils'] },
      { title: 'Liver Function Test (11 Params)', tests: ['Bilirubin Total/Direct/Indirect', 'SGOT (AST)', 'SGPT (ALT)', 'Alkaline Phosphatase', 'Total Protein, Albumin, Globulin'] },
      { title: 'Kidney Function Test (10 Params)', tests: ['Blood Urea', 'Serum Creatinine', 'Uric Acid', 'BUN', 'Sodium, Potassium, Chloride'] },
      { title: 'Lipid Profile (8 Params)', tests: ['Total Cholesterol', 'Triglycerides', 'HDL', 'LDL', 'VLDL', 'TC/HDL Ratio'] },
      { title: 'Thyroid & Sugar (4 Params)', tests: ['T3 Total', 'T4 Total', 'TSH Ultrasensitive', 'Fasting Blood Sugar'] },
      { title: 'Urine Routine & Microscopy (23 Params)', tests: ['Color, pH, Specific Gravity', 'Glucose, Protein, Ketones', 'Pus Cells, RBCs, Casts'] }
    ],
    faqs: [
      { q: 'How long should I fast before the Lite checkup?', a: '10–12 hours overnight fasting is required. Plain drinking water is permitted.' },
      { q: 'When will I get my digital Smart Report?', a: 'Smart Reports are delivered on WhatsApp and Email within 8 hours of sample collection.' }
    ]
  },
  {
    id: 'healthy-india-vital',
    name: 'Healthy India 2026 Full Body Checkup — Vital',
    shortName: 'Full Body Checkup — Vital',
    category: 'Full Body',
    params: 83,
    offer: 1299,
    mrp: 4599,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: '8–10 Hours',
    sample: 'Blood & Urine',
    tag: 'Value Pick',
    bookedRecently: '980+ booked this month',
    risks: ['diabetes', 'thyroid', 'liver', 'kidney', 'heart', 'fatigue', 'bone'],
    habits: ['stress', 'sleeplessness', 'junk-food', 'zero-exercise'],
    summary: 'Upgraded 83-parameter full body checkup adding HbA1c (3-month average sugar), Calcium, and Iron deficiency markers.',
    profiles: [
      { title: 'Diabetes Monitoring', tests: ['HbA1c (Glycosylated Hemoglobin)', 'Average Blood Glucose', 'Fasting Blood Sugar'] },
      { title: 'Bone & Iron Screen', tests: ['Serum Calcium', 'Serum Iron', 'TIBC'] },
      { title: 'Complete Organ Panels (77 Params)', tests: ['CBC (24)', 'LFT (11)', 'KFT (10)', 'Lipid Profile (8)', 'Thyroid T3/T4/TSH (3)', 'Urine Routine (21)'] }
    ],
    faqs: [
      { q: 'What is the difference between Lite and Vital?', a: 'Vital adds HbA1c (3-month diabetes tracking), Serum Calcium, and Iron screening to the 80 Lite parameters.' }
    ]
  },
  {
    id: 'healthy-india-advance',
    name: 'Healthy India 2026 Full Body Checkup — Advance',
    shortName: 'Full Body Checkup — Advance',
    category: 'Full Body',
    params: 86,
    offer: 1699,
    mrp: 5499,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: '10 Hours',
    sample: 'Blood & Urine',
    tag: 'Most Popular',
    popular: true,
    bookedRecently: '2.4k+ booked this month',
    risks: ['vitamins', 'fatigue', 'thyroid', 'heart', 'liver', 'kidney', 'bone', 'immunity', 'anaemia'],
    habits: ['stress', 'sleeplessness', 'zero-exercise', 'poor-nutrition', 'low-iron'],
    summary: 'Our #1 bestselling preventive package combining complete organ health with Vitamin D (25-OH), Vitamin B12, and Iron Studies.',
    profiles: [
      { title: 'Vitamins & Bone Health', tests: ['Vitamin D (25-Hydroxy)', 'Vitamin B12', 'Serum Calcium', 'Phosphorus'] },
      { title: 'Complete Iron Studies', tests: ['Serum Iron', 'TIBC', 'UIBC', 'Transferrin Saturation'] },
      { title: 'Core Organ Profiles (78 Params)', tests: ['CBC (24)', 'LFT (11)', 'KFT (10)', 'Lipid Profile (8)', 'Thyroid (3)', 'Fasting Sugar', 'Urine Routine (21)'] }
    ],
    faqs: [
      { q: 'Why is the Advance package most popular?', a: 'Over 70% of urban Pune adults have Vitamin D or B12 deficiency. This package covers both alongside all major organs.' }
    ]
  },
  {
    id: 'healthy-india-advance-hba1c',
    name: 'Healthy India 2026 Full Body — Advance + HbA1c',
    shortName: 'Full Body Advance + HbA1c',
    category: 'Full Body',
    params: 88,
    offer: 1999,
    mrp: 6299,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: '10 Hours',
    sample: 'Blood & Urine',
    tag: 'Doctor Recommended',
    bookedRecently: '1.1k+ booked this month',
    risks: ['diabetes', 'vitamins', 'thyroid', 'heart', 'liver', 'kidney', 'obesity'],
    habits: ['junk-food', 'alcoholism', 'stress', 'zero-exercise'],
    summary: 'Complete 88-parameter checkup featuring Vitamin D, Vitamin B12, HbA1c, Iron Studies, Thyroid, Lipid, Liver & Kidney.',
    profiles: [
      { title: 'Complete Diabetes + Vitamins', tests: ['HbA1c', 'Fasting Blood Sugar', 'Vitamin D Total', 'Vitamin B12', 'Iron Studies'] },
      { title: 'Complete Organ Profiles (80 Params)', tests: ['CBC', 'LFT', 'KFT', 'Lipid Profile', 'Thyroid T3/T4/TSH', 'Urine Routine'] }
    ],
    faqs: [
      { q: 'Is free report counselling included?', a: 'Yes, our clinical advisor explains your report parameters and highlights any out-of-range values.' }
    ]
  },
  {
    id: 'vera-care-prime-ecg',
    name: 'Vera Care Full Body Prime (with In-House ECG)',
    shortName: 'Full Body Prime + ECG',
    category: 'Cardiac Hybrid',
    params: 92,
    offer: 2499,
    mrp: 6999,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: 'Same Day',
    sample: 'Blood, Urine + In-House ECG',
    tag: 'Includes In-House ECG',
    bookedRecently: '650+ booked in Ravet',
    risks: ['heart', 'diabetes', 'vitamins', 'thyroid', 'liver', 'kidney', 'obesity'],
    habits: ['smoking', 'stress', 'anger', 'heartburn', 'alcoholism'],
    summary: 'Exclusive Vera Care Ravet hybrid package combining 91 blood/urine parameters with an In-House 12-Lead ECG at Sonigara Bizz.',
    profiles: [
      { title: 'In-House Cardiac Screening', tests: ['12-Lead Digital ECG (at Ravet Center)', 'hs-CRP (Cardiac Inflammation)', 'Lipid Profile Advance'] },
      { title: 'Comprehensive Pathology (89 Params)', tests: ['HbA1c', 'Vitamin D & B12', 'Iron Studies', 'Thyroid', 'CBC', 'LFT', 'KFT', 'Urine Routine'] }
    ],
    faqs: [
      { q: 'Can blood be collected at home and ECG done at the center?', a: 'Yes! Our phlebotomist can collect your fasting blood sample at home, and you can walk in for your 10-minute ECG anytime.' }
    ]
  },
  {
    id: 'vera-care-life-maximiser',
    name: 'Vera Care Life Maximiser Comprehensive (with ECG & PFT)',
    shortName: 'Life Maximiser + ECG & PFT',
    category: 'Cardiac Hybrid',
    params: 105,
    offer: 3499,
    mrp: 9499,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: 'Same Day',
    sample: 'Blood, Urine + ECG & PFT',
    tag: 'Executive All-In-One',
    bookedRecently: '410+ booked in PCMC',
    risks: ['heart', 'allergy', 'vitamins', 'cancer', 'liver', 'kidney', 'diabetes', 'thyroid'],
    habits: ['smoking', 'alcoholism', 'stress', 'medicine-overuse', 'sleeplessness'],
    summary: 'Our most thorough 105-parameter executive package including In-House ECG, Pulmonary Function Test (PFT / Spirometry), Vitamins, and Cardiac markers.',
    profiles: [
      { title: 'In-House Heart & Lung Diagnostics', tests: ['12-Lead Digital ECG', 'Pulmonary Function Test (PFT / Spirometry)'] },
      { title: 'Advanced Cardiac & Wellness Markers', tests: ['hs-CRP', 'Apo A1 / Apo B', 'Vitamin D & B12', 'HbA1c', 'Iron & Ferritin', 'RA Factor'] },
      { title: 'Full Organ Screening (90+ Params)', tests: ['CBC', 'LFT', 'KFT', 'Lipid', 'Thyroid', 'Electrolytes', 'Urine Routine'] }
    ],
    faqs: [
      { q: 'How should I prepare for the PFT lung test?', a: 'Avoid smoking for 4–6 hours and heavy meals for 2 hours before your PFT test.' }
    ]
  },
  {
    id: 'prime-care-diabetic',
    name: 'Vera Care Prime Care Diabetic Checkup',
    shortName: 'Prime Care Diabetic',
    category: 'Diabetes',
    params: 71,
    offer: 1199,
    mrp: 3699,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: '8 Hours',
    sample: 'Blood & Urine',
    tag: 'Diabetes Care',
    bookedRecently: '730+ booked this month',
    risks: ['diabetes', 'kidney', 'heart', 'liver', 'obesity'],
    habits: ['junk-food', 'zero-exercise', 'eating-poorly', 'medicine-overuse'],
    summary: 'Targeted 71-parameter diabetes management panel monitoring 3-month sugar control, kidney microalbumin risk, and cholesterol.',
    profiles: [
      { title: 'Diabetes Core', tests: ['HbA1c', 'Average Blood Glucose', 'Fasting Blood Sugar', 'Urine Microalbumin'] },
      { title: 'Diabetic Organ Protection (67 Params)', tests: ['Kidney Function Test (KFT)', 'Lipid Profile', 'Liver Function Test', 'CBC', 'Urine Routine'] }
    ],
    faqs: [
      { q: 'Should I take my morning diabetes medicine before the test?', a: 'Consult your doctor; usually fasting blood is drawn first before taking morning insulin or tablets.' }
    ]
  },
  {
    id: 'advance-fever-profile',
    name: 'Vera Care Advance Fever Profile',
    shortName: 'Advance Fever Profile',
    category: 'Fever',
    params: 42,
    offer: 1099,
    mrp: 2899,
    fasting: false,
    fastingText: 'No Fasting Required',
    tat: '6 Hours',
    sample: 'Blood & Urine',
    tag: 'Fast 6-Hr Report',
    bookedRecently: '890+ booked in Pune',
    risks: ['fever', 'immunity', 'liver', 'anaemia'],
    habits: ['poor-nutrition', 'medicine-overuse'],
    summary: 'Rapid 42-parameter seasonal fever panel screening for Dengue NS1, Malaria Antigen, Typhoid, CRP, CBC Platelets, and Urine Infection.',
    profiles: [
      { title: 'Fever Specific Infections', tests: ['Dengue NS1 Antigen', 'Malaria Antigen (Pf/Pv)', 'Typhoid Widal / Typhi Dot', 'CRP Quantitative'] },
      { title: 'CBC & Urine (38 Params)', tests: ['Complete Blood Count with Platelets', 'ESR', 'SGOT / SGPT', 'Urine Routine & Microscopy'] }
    ],
    faqs: [
      { q: 'How fast are fever reports delivered?', a: 'Fever profiles are prioritized and delivered within 6 hours via WhatsApp.' }
    ]
  },
  {
    id: 'senior-citizen-complete',
    name: 'Vera Care Senior Citizen Complete Package',
    shortName: 'Senior Citizen Complete',
    category: 'Senior Citizen',
    params: 90,
    offer: 2299,
    mrp: 6499,
    fasting: true,
    fastingText: '10–12 Hrs Fasting',
    tat: '10 Hours',
    sample: 'Blood & Urine',
    tag: 'For 55+ Parents',
    bookedRecently: '540+ booked in Ravet',
    risks: ['heart', 'bone', 'kidney', 'diabetes', 'vitamins', 'cancer', 'thyroid'],
    habits: ['medicine-overuse', 'low-iron', 'sleeplessness'],
    summary: 'Specially crafted 90-parameter package for senior citizens covering Bone Calcium, Vitamin D & B12, Kidney, Heart, Thyroid, and Arthritis.',
    profiles: [
      { title: 'Senior Bone & Vitality', tests: ['Vitamin D', 'Vitamin B12', 'Calcium & Phosphorus', 'Rheumatoid Factor (RA)', 'Iron Studies'] },
      { title: 'Complete Organ & Sugar (80+ Params)', tests: ['HbA1c', 'Fasting Sugar', 'CBC', 'LFT', 'KFT', 'Lipid Profile', 'Thyroid', 'Urine Routine'] }
    ],
    faqs: [
      { q: 'Is gentle home collection available for elderly parents?', a: 'Yes, our experienced phlebotomists specialize in painless, punctual home blood draws for senior citizens.' }
    ]
  }
];

// 20+ Individual Popular Lab Tests (A–Z)
const INDIVIDUAL_TESTS = [
  { id: 't-blood-culture', name: 'Blood Culture & Sensitivity', sample: 'Blood', fasting: 'No Fasting', tat: '48–72 Hrs', offer: 750, mrp: 1200, risk: 'fever' },
  { id: 't-cbc', name: 'Complete Blood Count (CBC)', sample: 'Blood', fasting: 'No Fasting', tat: '4–6 Hrs', offer: 250, mrp: 450, risk: 'anaemia' },
  { id: 't-crp', name: 'CRP (C-Reactive Protein) Quantitative', sample: 'Blood', fasting: 'No Fasting', tat: '6 Hrs', offer: 380, mrp: 650, risk: 'fever' },
  { id: 't-dengue', name: 'Dengue NS1 Antigen', sample: 'Blood', fasting: 'No Fasting', tat: '4–6 Hrs', offer: 550, mrp: 950, risk: 'fever' },
  { id: 't-fbs', name: 'Fasting Blood Sugar (FBS)', sample: 'Blood', fasting: '8–10 Hrs Fasting', tat: '4 Hrs', offer: 99, mrp: 200, risk: 'diabetes' },
  { id: 't-hba1c', name: 'HbA1c (Glycosylated Hemoglobin)', sample: 'Blood', fasting: 'No Fasting', tat: '6 Hrs', offer: 399, mrp: 750, risk: 'diabetes' },
  { id: 't-hiv', name: 'HIV 1 & 2 / STI Screening', sample: 'Blood', fasting: 'No Fasting', tat: '6–8 Hrs', offer: 450, mrp: 800, risk: 'immunity' },
  { id: 't-ige', name: 'IgE Total (Allergy Marker)', sample: 'Blood', fasting: 'No Fasting', tat: '8 Hrs', offer: 650, mrp: 1100, risk: 'allergy' },
  { id: 't-iron', name: 'Iron Studies (Iron, TIBC, UIBC)', sample: 'Blood', fasting: '8–10 Hrs Fasting', tat: '8 Hrs', offer: 550, mrp: 1050, risk: 'anaemia' },
  { id: 't-kft', name: 'Kidney Function Test (KFT / RFT)', sample: 'Blood', fasting: 'No Fasting', tat: '6 Hrs', offer: 499, mrp: 950, risk: 'kidney' },
  { id: 't-lipid', name: 'Lipid Profile Advance (Cholesterol)', sample: 'Blood', fasting: '10–12 Hrs Fasting', tat: '6 Hrs', offer: 449, mrp: 900, risk: 'heart' },
  { id: 't-lft', name: 'Liver Function Test (LFT)', sample: 'Blood', fasting: '8–10 Hrs Fasting', tat: '6 Hrs', offer: 499, mrp: 950, risk: 'liver' },
  { id: 't-malaria', name: 'Malaria Antigen (Pf / Pv)', sample: 'Blood', fasting: 'No Fasting', tat: '4 Hrs', offer: 350, mrp: 600, risk: 'fever' },
  { id: 't-pcos', name: 'PCOS / PCOD Hormone Panel (LH, FSH, Prolactin)', sample: 'Blood', fasting: '8–10 Hrs Fasting', tat: '10 Hrs', offer: 1299, mrp: 2400, risk: 'hormones' },
  { id: 't-prolactin', name: 'Prolactin Serum', sample: 'Blood', fasting: 'Morning Sample', tat: '8 Hrs', offer: 450, mrp: 800, risk: 'hormones' },
  { id: 't-thyroid', name: 'Thyroid Profile Total (T3, T4, TSH)', sample: 'Blood', fasting: 'No Fasting', tat: '6 Hrs', offer: 399, mrp: 850, risk: 'thyroid' },
  { id: 't-typhoid', name: 'Typhoid Widal / Typhi Dot', sample: 'Blood', fasting: 'No Fasting', tat: '4–6 Hrs', offer: 350, mrp: 650, risk: 'fever' },
  { id: 't-urine', name: 'Urine Routine & Microscopy', sample: 'Urine', fasting: 'No Fasting', tat: '4 Hrs', offer: 149, mrp: 300, risk: 'kidney' },
  { id: 't-vitb12', name: 'Vitamin B12 (Cyanocobalamin)', sample: 'Blood', fasting: 'No Fasting', tat: '8 Hrs', offer: 599, mrp: 1200, risk: 'vitamins' },
  { id: 't-vitd', name: 'Vitamin D Total (25-Hydroxy)', sample: 'Blood', fasting: 'No Fasting', tat: '8 Hrs', offer: 699, mrp: 1500, risk: 'vitamins' },
];

// 8 Scans, Cardiology & Imaging Services
const SCANS = [
  {
    id: 'scan-ecg',
    name: '12-Lead Digital ECG Test',
    type: 'In-House at Ravet Center',
    duration: '10 Mins',
    offer: 299,
    mrp: 500,
    prep: 'Wear a loose-fitting shirt/top. Avoid applying body lotion or oil on the chest area before the test.',
    desc: 'Quick, painless resting electrocardiogram to evaluate heart rhythm, palpitations, and cardiac electrical activity.'
  },
  {
    id: 'scan-tmt',
    name: 'TMT (Treadmill Stress Test)',
    type: 'In-House at Ravet Center',
    duration: '30–40 Mins',
    offer: 1499,
    mrp: 2200,
    prep: 'Wear comfortable walking/running shoes & loose clothes. Avoid heavy meals, tea, coffee, or smoking 2–3 hrs prior.',
    desc: 'Supervised cardiac exercise stress test to assess coronary blood flow and heart performance under exertion.'
  },
  {
    id: 'scan-pft',
    name: 'PFT (Pulmonary Function Test / Spirometry)',
    type: 'In-House at Ravet Center',
    duration: '20 Mins',
    offer: 699,
    mrp: 1100,
    prep: 'Avoid smoking for 4–6 hours and heavy meals for 2 hours prior. Ask your doctor about pausing inhalers.',
    desc: 'Computerized lung capacity and airflow assessment for asthma, COPD, smokers, and industrial fitness.'
  },
  {
    id: 'scan-audiometry',
    name: 'Audiometry (Pure-Tone Hearing Test)',
    type: 'In-House at Ravet Center',
    duration: '20 Mins',
    offer: 599,
    mrp: 950,
    prep: 'Avoid loud noise exposure (earphones/machinery) for 12–16 hours prior to testing.',
    desc: 'Accurate hearing threshold evaluation for age-related hearing loss, tinnitus, and occupational/corporate screening.'
  },
  {
    id: 'scan-2decho',
    name: '2D Echo (Echocardiography)',
    type: 'Partner Imaging',
    duration: '25 Mins',
    offer: 1699,
    mrp: 2500,
    prep: 'No fasting required. Carry previous ECG or cardiology prescriptions if available.',
    desc: 'Ultrasound imaging of the heart chambers, valves, and pumping efficiency (LVEF).'
  },
  {
    id: 'scan-usg',
    name: 'USG / Sonography (Abdomen & Pelvis)',
    type: 'Partner Imaging',
    duration: '20 Mins',
    offer: 999,
    mrp: 1500,
    prep: 'Drink 3–4 glasses of water 1 hour prior to maintain a full bladder; 6–8 hrs fasting for upper abdomen USG.',
    desc: 'High-resolution ultrasound for liver, gallbladder, kidneys, pancreas, and pelvic organs.'
  },
  {
    id: 'scan-xray',
    name: 'Digital X-Ray (Chest / Spine / Joints)',
    type: 'Partner Imaging',
    duration: '10 Mins',
    offer: 399,
    mrp: 650,
    prep: 'Remove metallic jewelry or accessories around the scan area. Inform technician if pregnant.',
    desc: 'Low-radiation digital radiography with crisp imaging and prompt radiologist reporting.'
  },
  {
    id: 'scan-mammo',
    name: 'Digital Mammography',
    type: 'Partner Imaging',
    duration: '25 Mins',
    offer: 1899,
    mrp: 2800,
    prep: 'Avoid deodorant, talcum powder, or lotion on underarms/chest on the day of the scan.',
    desc: 'Preventive breast screening recommended for women aged 40+ or with family history.'
  }
];

// 16 Health Risks
const HEALTH_RISKS = [
  { id: 'thyroid', name: 'Thyroid', icon: '🦋', color: 'bg-purple-50 text-purple-700 border-purple-200', symptoms: 'Weight gain/loss, hair fall, fatigue, irregular periods, feeling cold.', why: 'Early TSH & T3/T4 screening prevents metabolic and hormonal complications.' },
  { id: 'heart', name: 'Heart', icon: '❤️', color: 'bg-rose-50 text-rose-700 border-rose-200', symptoms: 'Chest tightness, breathlessness, high BP, family history of heart disease.', why: 'Lipid Profile, hs-CRP, ECG & TMT detect silent cardiac risks early.' },
  { id: 'diabetes', name: 'Diabetes', icon: '🩸', color: 'bg-red-50 text-red-700 border-red-200', symptoms: 'Frequent urination, excessive thirst, unexplained fatigue, slow wound healing.', why: 'HbA1c tracks your 3-month average sugar to prevent kidney & nerve damage.' },
  { id: 'liver', name: 'Liver', icon: '🫀', color: 'bg-amber-50 text-amber-800 border-amber-200', symptoms: 'Right abdominal heaviness, bloating, yellowing eyes, fatigue.', why: 'Detects fatty liver (NAFLD), hepatitis, and alcohol/medication liver stress.' },
  { id: 'kidney', name: 'Kidney', icon: '🫘', color: 'bg-teal-50 text-teal-800 border-teal-200', symptoms: 'Swollen ankles, foamy urine, high BP, lower back ache.', why: 'Creatinine, Urea & Urine Routine catch silent kidney decline early.' },
  { id: 'vitamins', name: 'Vitamins', icon: '☀️', color: 'bg-yellow-50 text-yellow-800 border-yellow-200', symptoms: 'Body ache, tingling hands/feet, low energy, weak immunity, hair fall.', why: 'Vitamin D & B12 deficiencies are extremely common in indoor/IT lifestyles.' },
  { id: 'fever', name: 'Fever', icon: '🌡️', color: 'bg-orange-50 text-orange-800 border-orange-200', symptoms: 'High temperature, chills, joint pain, headache, weakness.', why: 'Rapid Dengue, Malaria, Typhoid & CBC testing ensures targeted treatment.' },
  { id: 'anaemia', name: 'Anaemia', icon: '🩺', color: 'bg-pink-50 text-pink-700 border-pink-200', symptoms: 'Pale skin, dizziness, cold hands, shortness of breath, fatigue.', why: 'CBC and Iron Studies identify low hemoglobin and ferritin reserves.' },
  { id: 'allergy', name: 'Allergy', icon: '🤧', color: 'bg-sky-50 text-sky-800 border-sky-200', symptoms: 'Frequent sneezing, skin rashes, itchy eyes, wheezing.', why: 'IgE Total and PFT Spirometry evaluate allergic and respiratory triggers.' },
  { id: 'bone', name: 'Bone & Joints', icon: '🦴', color: 'bg-slate-100 text-slate-800 border-slate-300', symptoms: 'Joint stiffness, knee pain, lower backache, brittle nails.', why: 'Calcium, Vitamin D, Uric Acid & RA Factor protect long-term mobility.' },
  { id: 'fatigue', name: 'Fatigue', icon: '🔋', color: 'bg-indigo-50 text-indigo-700 border-indigo-200', symptoms: 'Constant tiredness even after sleep, brain fog, low stamina.', why: 'Often linked to Thyroid, Vitamin B12, Vitamin D, or Iron deficiency.' },
  { id: 'hormones', name: 'Hormones / PCOD', icon: '🌸', color: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200', symptoms: 'Irregular cycles, acne, facial hair, stubborn weight gain.', why: 'LH, FSH, Prolactin & Thyroid tests provide clarity for PCOD management.' },
  { id: 'immunity', name: 'Immunity', icon: '🛡️', color: 'bg-emerald-50 text-emerald-800 border-emerald-200', symptoms: 'Frequent colds, slow recovery, recurrent infections.', why: 'Checks WBC count, Vitamin D, and underlying nutritional gaps.' },
  { id: 'cancer', name: 'Cancer Markers', icon: '🎗️', color: 'bg-violet-50 text-violet-800 border-violet-200', symptoms: 'Recommended for 45+ annual preventive screening or family history.', why: 'Early preventive screening markers support timely specialist consultation.' },
  { id: 'acidity', name: 'Acidity & Gut', icon: '🔥', color: 'bg-orange-50 text-orange-700 border-orange-200', symptoms: 'Heartburn, bloating, indigestion, nausea after meals.', why: 'Rules out liver, gallbladder, or H. pylori related digestive issues.' },
  { id: 'obesity', name: 'Obesity', icon: '⚖️', color: 'bg-cyan-50 text-cyan-800 border-cyan-200', symptoms: 'Rapid weight gain, belly fat, snoring, sluggish metabolism.', why: 'Evaluates Thyroid, HbA1c, Lipid Profile, and Fatty Liver risk.' }
];

// 12 Unhealthy Habits
const UNHEALTHY_HABITS = [
  { id: 'alcoholism', name: 'Alcoholism', icon: '🍷', organs: 'Liver (NAFLD/Cirrhosis), Pancreas, Heart', advice: 'Regular LFT, Lipid Profile & Vitamin B12 tests monitor silent liver strain.' },
  { id: 'smoking', name: 'Smoking', icon: '🚬', organs: 'Lungs (COPD), Heart, Blood Vessels', advice: 'In-house PFT (Spirometry), ECG, and Lipid Profile are strongly recommended.' },
  { id: 'stress', name: 'High Stress', icon: '😰', organs: 'Heart, BP, Hormones, Immunity', advice: 'Chronic stress depletes B12/D and elevates cardiac & sugar risks.' },
  { id: 'sleeplessness', name: 'Sleeplessness', icon: '🌙', organs: 'Hormones, Heart, Metabolism', advice: 'Poor sleep impacts Thyroid, Blood Sugar, and Vitamin D levels.' },
  { id: 'junk-food', name: 'Junk Food', icon: '🍔', organs: 'Cholesterol, Liver, Blood Sugar', advice: 'High trans-fats and sugar silently raise Triglycerides, LDL, and HbA1c.' },
  { id: 'zero-exercise', name: 'Zero Exercise', icon: '🛋️', organs: 'Heart, Weight, Bone Density', advice: 'Sedentary desk jobs increase insulin resistance and Vitamin D deficiency.' },
  { id: 'poor-nutrition', name: 'Poor Nutrition', icon: '🥗', organs: 'Hemoglobin, Vitamins, Immunity', advice: 'Check CBC, Iron Studies, Vitamin B12, and Vitamin D.' },
  { id: 'medicine-overuse', name: 'Medicine Overuse', icon: '💊', organs: 'Kidney & Liver Filtration', advice: 'Frequent painkillers or long-term meds require periodic KFT & LFT checks.' },
  { id: 'heartburn', name: 'Frequent Heartburn', icon: '🔥', organs: 'Upper GI, Liver & Heart', advice: 'Persistent chest discomfort should be evaluated with ECG and LFT.' },
  { id: 'anger', name: 'Anger & High BP', icon: '💢', organs: 'Heart & Kidneys', advice: 'Stress spikes blood pressure; monitor Lipid Profile, ECG & Kidney health.' },
  { id: 'low-iron', name: 'Low Iron Diet', icon: '🩸', organs: 'Blood Oxygen & Energy', advice: 'Screen Hemoglobin, Serum Iron, and Ferritin to beat chronic fatigue.' },
  { id: 'eating-poorly', name: 'Irregular Meals', icon: '⏰', organs: 'Blood Sugar & Digestion', advice: 'Skipping meals destabilizes glucose; check HbA1c, FBS & Liver markers.' }
];

// 4 Localized Health Blogs
const BLOGS = [
  {
    id: 'b1',
    title: 'Why Annual TMT & ECG Matter After Age 35 in Urban Pune',
    tag: 'Cardiology',
    readTime: '3 min read',
    excerpt: 'Silent cardiac stress rarely shows symptoms early. Learn how a 10-minute ECG and Treadmill Stress Test (TMT) at our Ravet center protect your heart.',
    content: 'With demanding IT schedules across Hinjewadi, Wakad, and PCMC, sedentary hours and work stress have lowered the average age of cardiac risk. A resting 12-Lead ECG checks baseline heart rhythm, while a Treadmill Stress Test (TMT) reveals how your heart performs under physical load. At Vera Care Diagnostics in Ravet, both ECG and TMT are available in-house alongside Lipid Profile & hs-CRP blood tests—so you can complete your entire cardiac evaluation in a single visit.'
  },
  {
    id: 'b2',
    title: 'Monsoon Fever Guide: Dengue vs Malaria vs Typhoid Testing',
    tag: 'Seasonal Care',
    readTime: '4 min read',
    excerpt: 'When fever lasts beyond 24 hours, guessing delays recovery. Know which blood test is right on Day 1 vs Day 3.',
    content: 'During Pune monsoons, viral fever, Dengue, Malaria, and Typhoid share overlapping symptoms like chills, headache, and body ache. Dengue NS1 Antigen is most accurate within the first 1–4 days of fever, while CBC tracks platelet count closely. Malaria Antigen gives rapid confirmation within hours. Our Advance Fever Profile bundles CBC, Dengue NS1, Malaria, Typhoid, CRP, and Urine Routine with prioritized 6-hour WhatsApp reporting.'
  },
  {
    id: 'b3',
    title: 'Understanding Fatty Liver & Why LFT + Lipid Checks Are Vital',
    tag: 'Preventive Health',
    readTime: '3 min read',
    excerpt: 'Non-Alcoholic Fatty Liver Disease (NAFLD) affects nearly 1 in 3 urban adults—often without a single symptom.',
    content: 'You do not need to consume alcohol to develop fatty liver. High-carb diets, late-night dinners, and desk jobs cause fat accumulation in liver cells. Checking SGOT, SGPT, Bilirubin, and Triglycerides every 6–12 months catches early liver inflammation while it is 100% reversible through diet and exercise.'
  },
  {
    id: 'b4',
    title: 'How to Prepare for a Fasting Blood Test (Do’s & Don’ts)',
    tag: 'Patient Guide',
    readTime: '2 min read',
    excerpt: 'Can you drink water? What about morning tea or BP tablets? Clear answers for accurate lab results.',
    content: 'For Fasting Blood Sugar and Lipid Profile, fast for 10–12 hours overnight. DO drink plain water—staying hydrated makes blood collection smoother. DO NOT drink tea, coffee, milk, or juice. Continue essential BP/thyroid medications only as advised by your doctor, and avoid alcohol for 24 hours before your test.'
  }
];

const TESTIMONIALS = [
  { name: 'Snehal Deshmukh', area: 'Ravet, Pune', text: 'Very clean and hygienic center at Sonigara Bizz. Got my parents’ full body checkup and in-house ECG done smoothly with zero waiting. Reports arrived on WhatsApp the same evening.' },
  { name: 'Amitabh Joshi', area: 'Kiwale, PCMC', text: 'Booked free home sample collection for Advance Fever Profile. The phlebotomist arrived within 45 minutes, painless blood draw, and accurate 6-hour report.' },
  { name: 'Rajeshwari Patil', area: 'Punawale, Pune', text: 'Completed my LIC medical checkup (TMT, ECG & blood tests) all under one roof at Vera Care Diagnostics. Polite women-led staff, free parking, and GPay accepted.' }
];

const CATEGORIZED_FAQS = {
  Booking: [
    { q: 'How do I book a blood test or full body checkup?', a: 'Add any package or test to your cart and click Confirm Booking on WhatsApp, or request a 10-minute callback from our Ravet health advisor.' },
    { q: 'Are there extra charges for home sample collection?', a: 'No! Home sample collection is 100% FREE across Ravet, Kiwale, Punawale, Nigdi, Akurdi, Wakad, and Dehu Road.' }
  ],
  'Sample Collection': [
    { q: 'How fast does the phlebotomist arrive?', a: 'We offer 60-minute express home collection slots starting as early as 6:00 AM so you can complete fasting tests comfortably before work.' },
    { q: 'Can I walk in for ECG, TMT, PFT, or Audiometry?', a: 'Yes, walk-ins are welcome at Office No. 306, 97 Sonigara Bizz, Ravet. For TMT & PFT, pre-booking a slot ensures zero waiting.' }
  ],
  Reports: [
    { q: 'How will I receive my Smart Reports?', a: 'Digital PDF Smart Reports are sent directly to your WhatsApp and Email within 6–10 hours for most routine tests. Printed copies are available at the center.' },
    { q: 'Do you provide Free Report Counselling?', a: 'Yes, our diagnostic advisor helps you understand out-of-range markers and recommends next steps.' }
  ],
  'Home Collection Areas': [
    { q: 'Which PCMC localities do you serve?', a: 'We actively cover Ravet, Kiwale, Punawale, Nigdi, Pradhikaran, Akurdi, Wakad, Tathawade, Dehu Road, and nearby Pimpri-Chinchwad societies.' }
  ]
};

// ============================================================================
// 2. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Routing state (hash-synced)
  const [page, setPage] = useState('home');
  const [selectedPackageId, setSelectedPackageId] = useState(PACKAGES[3].id);
  const [selectedRiskId, setSelectedRiskId] = useState('thyroid');
  const [selectedHabitId, setSelectedHabitId] = useState('stress');

  // Global UI states
  const [locality, setLocality] = useState('Ravet');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Cart & Modals
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [expertDrawerOpen, setExpertDrawerOpen] = useState(false);
  const [activeBlog, setActiveBlog] = useState(null);
  const [toast, setToast] = useState('');

  // Member selector state per package card (1, 2, or 3)
  const [memberCounts, setMemberCounts] = useState({});

  // Sync URL hash for true multi-page feel
  const navigate = (targetPage, opts = {}) => {
    if (opts.packageId) setSelectedPackageId(opts.packageId);
    if (opts.riskId) setSelectedRiskId(opts.riskId);
    if (opts.habitId) setSelectedHabitId(opts.habitId);
    setPage(targetPage);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.location.hash = targetPage;
    } catch (_) {}
  };

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace('#', '');
      const valid = ['home', 'packages', 'package-detail', 'tests', 'scans', 'risks', 'habits', 'health-score', 'corporate', 'contact'];
      if (valid.includes(h)) setPage(h);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const getMembers = (id) => memberCounts[id] || 1;
  const setMembers = (id, count) => setMemberCounts((prev) => ({ ...prev, [id]: count }));

  const addToCart = (item, members = 1) => {
    const pricing = item.isPackage
      ? getMemberPricing(item.offer, item.mrp, members)
      : { offer: item.offer * members, mrp: item.mrp * members };

    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, members, offer: pricing.offer, mrp: pricing.mrp } : c
        );
      }
      return [...prev, { id: item.id, name: item.name, members, offer: pricing.offer, mrp: pricing.mrp, type: item.typeLabel || 'Test' }];
    });
    showToast(`Added "${item.name}" (${members} ${members > 1 ? 'Members' : 'Member'}) to cart`);
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((c) => c.id !== id));

  // Global live search results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const pkgMatches = PACKAGES.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.risks.some((r) => r.includes(q))
    ).slice(0, 4).map((p) => ({ kind: 'Package', id: p.id, name: p.name, price: p.offer, action: () => navigate('package-detail', { packageId: p.id }) }));

    const testMatches = INDIVIDUAL_TESTS.filter((t) => t.name.toLowerCase().includes(q)).slice(0, 3)
      .map((t) => ({ kind: 'Lab Test', id: t.id, name: t.name, price: t.offer, action: () => navigate('tests') }));

    const scanMatches = SCANS.filter((s) => s.name.toLowerCase().includes(q)).slice(0, 2)
      .map((s) => ({ kind: 'Scan', id: s.id, name: s.name, price: s.offer, action: () => navigate('scans') }));

    return [...pkgMatches, ...testMatches, ...scanMatches];
  }, [searchQuery]);

  // ============================================================================
  // 3. REUSABLE HEALTHIANS-STYLE PACKAGE CARD
  // ============================================================================
  const PackageCard = ({ pkg }) => {
    const members = getMembers(pkg.id);
    const pricing = getMemberPricing(pkg.offer, pkg.mrp, members);
    const discountPct = Math.round(((pricing.mrp - pricing.offer) / pricing.mrp) * 100);
    const inCart = cart.some((c) => c.id === pkg.id);

    return (
      <div className={`bg-white rounded-2xl border ${pkg.popular ? 'border-[#009EA6] ring-2 ring-[#009EA6]/15' : 'border-[#DCEAED]'} shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden`}>
        <div className="p-5">
          {/* Top ribbon */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${pkg.popular ? 'bg-[#F57C00] text-white' : 'bg-[#ECF8F9] text-[#00868D]'}`}>
              {pkg.tag}
            </span>
            <span className="text-[11px] font-bold bg-[#E8F8EE] text-[#16A34A] px-2.5 py-0.5 rounded-full">
              {discountPct}% OFF
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => navigate('package-detail', { packageId: pkg.id })}
            className="font-bold text-[#0E2A47] text-base sm:text-lg leading-snug cursor-pointer hover:text-[#009EA6] transition"
          >
            {pkg.name}
          </h3>

          {/* Metadata pills */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
            <span className="text-[11px] font-semibold bg-[#F4FAFB] text-[#0E2A47] border border-[#DCEAED] px-2 py-0.5 rounded-md">
              Includes: {pkg.params} Parameters
            </span>
            <span className="text-[11px] font-semibold bg-[#F4FAFB] text-slate-600 px-2 py-0.5 rounded-md">
              Report: {pkg.tat}
            </span>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${pkg.fasting ? 'bg-amber-50 text-amber-800' : 'bg-[#E8F8EE] text-[#16A34A]'}`}>
              {pkg.fastingText}
            </span>
          </div>

          {/* Social proof */}
          <p className="text-[11px] text-slate-500 mt-2.5 flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#009EA6]" /> {pkg.bookedRecently}
          </p>

          {/* Healthians Multi-Member Pricing Selector */}
          <div className="mt-3.5 pt-3 border-t border-slate-100">
            <p className="text-[11px] font-semibold text-slate-500 mb-1.5">Select Members (Extra Family Savings):</p>
            <div className="grid grid-cols-3 gap-1.5">
              {[1, 2, 3].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMembers(pkg.id, m)}
                  className={`py-1.5 px-1 rounded-lg text-[11px] font-bold border transition ${
                    members === m
                      ? 'bg-[#009EA6] text-white border-[#009EA6]'
                      : 'bg-[#F4FAFB] text-[#0E2A47] border-[#DCEAED] hover:border-[#009EA6]'
                  }`}
                >
                  {m} {m === 1 ? 'Member' : 'Members'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Price + CTAs */}
        <div className="px-5 py-3.5 bg-[#F4FAFB] border-t border-[#DCEAED]">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-xl font-extrabold text-[#0E2A47]">₹{pricing.offer.toLocaleString('en-IN')}</span>
              <span className="text-xs text-slate-400 line-through ml-2">₹{pricing.mrp.toLocaleString('en-IN')}</span>
            </div>
            {pricing.extraDiscount > 0 && (
              <span className="text-[10px] font-bold text-[#16A34A]">+{pricing.extraDiscount}% Family Off</span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('package-detail', { packageId: pkg.id })}
              className="py-2 px-2 text-xs font-bold text-[#00868D] bg-white border border-[#009EA6] rounded-xl hover:bg-[#ECF8F9] transition"
            >
              View Details
            </button>
            <button
              type="button"
              onClick={() => addToCart({ ...pkg, isPackage: true, typeLabel: 'Package' }, members)}
              className={`py-2 px-2 text-xs font-bold text-white rounded-xl transition ${
                inCart ? 'bg-[#16A34A] hover:bg-green-700' : 'bg-[#F57C00] hover:bg-[#FF6B00]'
              }`}
            >
              {inCart ? '✓ In Cart' : 'Book Now'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 4. EMBEDDED 10-MINUTE CALLBACK WIDGET (REUSED IN HERO, DETAIL & DRAWER)
  // ============================================================================
  const CallbackFormBox = ({ compact = false }) => {
    const [tab, setTab] = useState('New Booking');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [area, setArea] = useState(locality);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      setSubmitted(true);
    };

    if (submitted) {
      return (
        <div className="bg-[#ECF8F9] border border-[#009EA6] rounded-2xl p-5 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
          <h4 className="font-bold text-[#0E2A47]">Callback Scheduled in 10 Mins!</h4>
          <p className="text-xs text-slate-600">
            Thank you, <strong>{name}</strong>. Our Ravet Health Advisor will call <strong>{phone}</strong> for {tab} ({area}).
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <a
              href={waLink(`Hi Vera Care Diagnostics, I requested a 10-min callback.\nType: ${tab}\nName: ${name}\nPhone: ${phone}\nArea: ${area}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#16A34A] text-white text-xs font-bold rounded-lg hover:bg-green-700"
            >
              Chat on WhatsApp Now
            </a>
            <button type="button" onClick={() => setSubmitted(false)} className="px-3 py-2 text-xs font-semibold text-[#00868D] underline">
              New Request
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className={`bg-white rounded-2xl border border-[#DCEAED] shadow-lg ${compact ? 'p-4' : 'p-5 sm:p-6'}`}>
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#F57C00] bg-orange-50 px-2.5 py-0.5 rounded-full">
            10-Min Callback
          </span>
          <span className="text-[11px] font-semibold text-[#00868D]">Free Expert Advice</span>
        </div>
        <h3 className={`font-extrabold text-[#0E2A47] ${compact ? 'text-base' : 'text-lg sm:text-xl'}`}>
          Get Health Tests at Best Price
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">Talk to our Ravet Health Expert in 10 Minutes &amp; unlock family discounts.</p>

        <div className="grid grid-cols-2 gap-1 bg-[#F4FAFB] p-1 rounded-xl border border-[#DCEAED] mt-3">
          {['New Booking', 'Customer Support Query'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`py-1.5 px-2 text-[11px] font-bold rounded-lg transition ${
                tab === t ? 'bg-[#009EA6] text-white shadow-xs' : 'text-slate-600 hover:text-[#0E2A47]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-2.5 mt-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Full Name *"
            className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009EA6]"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-Digit Mobile Number *"
            className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009EA6]"
          />
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#009EA6]"
          >
            {LOCALITIES.map((loc) => (
              <option key={loc} value={loc}>{loc}, Pune</option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-[#F57C00] hover:bg-[#FF6B00] text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <span>Get a Call in 10 Minutes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  };

  // ============================================================================
  // 5. PAGE 1: HOME PAGE
  // ============================================================================
  const HomePage = () => {
    const [heroSlide, setHeroSlide] = useState(0);
    const slides = [
      {
        badge: 'MAKE RAVET HEALTHY 2026',
        title: 'Full Body Checkups Up to 75% OFF in Ravet & PCMC',
        sub: 'Free 60-Min Home Sample Collection • Smart Digital Reports in 6–10 Hrs • Free Report Counselling',
        cta: 'Explore Full Body Packages',
        action: () => navigate('packages')
      },
      {
        badge: 'IN-HOUSE CARDIAC & LUNG CARE',
        title: 'Blood Tests + In-House ECG, TMT, PFT & Audiometry',
        sub: 'Complete preventive diagnostics under one roof at 97 Sonigara Bizz, Aundh–Ravet BRTS Rd.',
        cta: 'View Scans & Cardiology',
        action: () => navigate('scans')
      }
    ];

    return (
      <div>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#ECF8F9] via-white to-[#F4FAFB] border-b border-[#DCEAED] py-8 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Promo Banner */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white border border-[#DCEAED] rounded-full px-3.5 py-1 shadow-xs">
                <span className="text-amber-500 font-bold text-xs flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {BRAND.rating}★
                </span>
                <span className="text-xs font-semibold text-[#0E2A47]">{BRAND.reviewCount} Verified Google Reviews</span>
                <span className="text-slate-300">|</span>
                <span className="text-xs font-bold text-[#00868D]">Women-Owned • {locality}</span>
              </div>

              <div className="bg-[#0E2A47] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
                <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#009EA6]/25 pointer-events-none" />
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-[#F57C00] text-white px-3 py-1 rounded-full mb-3">
                  {slides[heroSlide].badge}
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  {slides[heroSlide].title}
                </h1>
                <p className="text-sm sm:text-base text-teal-100 mt-3 max-w-xl">
                  {slides[heroSlide].sub}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <button
                    type="button"
                    onClick={slides[heroSlide].action}
                    className="px-5 py-3 bg-[#009EA6] hover:bg-[#00868D] text-white font-bold text-sm rounded-xl transition flex items-center gap-2"
                  >
                    {slides[heroSlide].cta} <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRxModalOpen(true)}
                    className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm rounded-xl transition flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" /> Upload Prescription
                  </button>
                </div>
                {/* Slide Switcher */}
                <div className="flex items-center gap-2 mt-5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setHeroSlide(idx)}
                      className={`h-2 rounded-full transition-all ${heroSlide === idx ? 'w-8 bg-[#F57C00]' : 'w-2 bg-white/40'}`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right 10-Min Callback Card */}
            <div className="lg:col-span-5">
              <CallbackFormBox />
            </div>
          </div>
        </section>

        {/* 6 Quick-Action Icon Tiles */}
        <section className="py-7 bg-white border-b border-[#DCEAED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Blood Tests', sub: '80+ Parameters', icon: '🩸', action: () => navigate('packages') },
              { label: 'Scans / ECG / TMT', sub: 'In-House Ravet', icon: '❤️', action: () => navigate('scans') },
              { label: 'Upload Prescription', sub: 'Instant Quote', icon: '📋', action: () => setRxModalOpen(true) },
              { label: 'Health Score', sub: 'Free 60s Quiz', icon: '📊', action: () => navigate('health-score') },
              { label: 'Fever & Diabetes', sub: '6-Hr Reports', icon: '🌡️', action: () => navigate('risks', { riskId: 'fever' }) },
              { label: 'Corporate & TPA', sub: 'LIC & B2B', icon: '🏢', action: () => navigate('corporate') }
            ].map((tile) => (
              <button
                key={tile.label}
                type="button"
                onClick={tile.action}
                className="flex flex-col items-center text-center p-4 rounded-2xl bg-[#F4FAFB] hover:bg-[#ECF8F9] border border-[#DCEAED] hover:border-[#009EA6] transition group"
              >
                <span className="text-2xl mb-1.5 group-hover:scale-110 transition">{tile.icon}</span>
                <span className="text-xs sm:text-sm font-bold text-[#0E2A47]">{tile.label}</span>
                <span className="text-[11px] text-[#00868D] font-medium">{tile.sub}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Entry-Level Loss-Leader Banner */}
        <section className="py-6 bg-[#ECF8F9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-[#00868D] to-[#0E2A47] rounded-2xl p-5 sm:p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
              <div>
                <span className="text-[11px] font-extrabold uppercase bg-[#F57C00] px-2.5 py-0.5 rounded-full">Special Community Offer</span>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-1.5">Make Ravet Healthy Package 2026 — 7 Essential Parameters</h2>
                <p className="text-xs sm:text-sm text-teal-100 mt-1">No Fasting Required • Smart Report in 6 Hours • Free Home Collection in {locality}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <span className="block text-2xl sm:text-3xl font-extrabold text-amber-300">₹199</span>
                  <span className="text-xs line-through text-teal-200">MRP ₹699</span>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart({ ...PACKAGES[0], isPackage: true, typeLabel: 'Package' }, 1)}
                  className="px-5 py-3 bg-[#F57C00] hover:bg-[#FF6B00] text-white font-bold text-sm rounded-xl shadow-md transition"
                >
                  Book ₹199
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Full Body Checkups Grid */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#009EA6]">Most Booked in {locality} &amp; PCMC</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mt-1">Popular Full Body Health Checkups</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('packages')}
                className="text-sm font-bold text-[#00868D] hover:underline flex items-center gap-1"
              >
                View All 10 Packages <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PACKAGES.slice(1, 7).map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>

        {/* Browse Tests by Health Risks */}
        <section className="py-12 bg-[#F4FAFB] border-y border-[#DCEAED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-7">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">Browse Tests by Health Risks</h2>
                <p className="text-sm text-slate-600 mt-1">Select a health concern to find recommended tests &amp; packages.</p>
              </div>
              <button type="button" onClick={() => navigate('risks')} className="text-sm font-bold text-[#00868D] hover:underline">
                View All →
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {HEALTH_RISKS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => navigate('risks', { riskId: r.id })}
                  className={`p-3.5 rounded-2xl border ${r.color} flex flex-col items-center text-center hover:shadow-md transition`}
                >
                  <span className="text-2xl mb-1.5">{r.icon}</span>
                  <span className="text-xs font-bold leading-tight">{r.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Browse Tests by Unhealthy Habits */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-7">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">Tests by Unhealthy Habits</h2>
                <p className="text-sm text-slate-600 mt-1">Check how daily lifestyle habits affect your internal organs.</p>
              </div>
              <button type="button" onClick={() => navigate('habits')} className="text-sm font-bold text-[#00868D] hover:underline">
                Explore All →
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {UNHEALTHY_HABITS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => navigate('habits', { habitId: h.id })}
                  className="p-4 rounded-2xl bg-[#F4FAFB] hover:bg-[#ECF8F9] border border-[#DCEAED] hover:border-[#009EA6] flex flex-col items-center text-center transition"
                >
                  <span className="text-2xl mb-1.5">{h.icon}</span>
                  <span className="text-xs font-bold text-[#0E2A47]">{h.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Know Your Health Score Banner */}
        <section className="py-10 bg-[#ECF8F9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#0E2A47] rounded-3xl p-7 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block text-xs font-extrabold uppercase bg-[#F57C00] px-3 py-1 rounded-full">Free 60-Second Assessment</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold">Know Your Health Score</h2>
                <p className="text-sm sm:text-base text-teal-100">
                  Answer 8 quick lifestyle questions to calculate your personalized Health Risk Score (0–100) and get tailored Vera Care package recommendations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('health-score')}
                className="px-7 py-3.5 bg-[#009EA6] hover:bg-[#00868D] text-white font-bold text-sm sm:text-base rounded-xl shadow-lg transition shrink-0 flex items-center gap-2"
              >
                Calculate My Score <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Vera Care + 3-Step How to Book */}
        <section className="py-12 bg-white border-b border-[#DCEAED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] text-center mb-8">Why Ravet &amp; PCMC Trusts Vera Care Diagnostics</h2>
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                  { title: '5.0★ Google Rated', sub: '29+ Verified Reviews', icon: '⭐' },
                  { title: '60-Min Home Pickup', sub: '100% Free in PCMC', icon: '🏠' },
                  { title: 'Free Counselling', sub: 'Report Explanation', icon: '🩺' },
                  { title: 'In-House Scans', sub: 'ECG, TMT, PFT, Audio', icon: '❤️' },
                  { title: 'NABL Partner Labs', sub: 'Triple-Checked QA', icon: '🔬' },
                  { title: 'Same-Day Reports', sub: 'WhatsApp & Email', icon: '📱' }
                ].map((item) => (
                  <div key={item.title} className="p-4 rounded-2xl bg-[#F4FAFB] border border-[#DCEAED] text-center">
                    <span className="text-2xl block mb-1.5">{item.icon}</span>
                    <p className="text-xs sm:text-sm font-bold text-[#0E2A47]">{item.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Step How to Book */}
            <div className="bg-[#F4FAFB] rounded-3xl p-6 sm:p-8 border border-[#DCEAED]">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E2A47] text-center mb-6">How Booking Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { step: '01', title: 'Booking Made Easy', desc: 'Pick a package online, upload your prescription, or request a 10-minute callback.' },
                  { step: '02', title: 'Health Advisor Guidance', desc: 'Our Ravet advisor confirms fasting rules, applies family discounts, and locks your slot.' },
                  { step: '03', title: 'Sample & Smart Reports', desc: 'Free home collection or center visit at Sonigara Bizz, followed by WhatsApp Smart Reports.' }
                ].map((s) => (
                  <div key={s.step} className="bg-white p-5 rounded-2xl border border-[#DCEAED] flex items-start gap-4">
                    <span className="text-2xl font-extrabold text-[#009EA6]">{s.step}</span>
                    <div>
                      <h4 className="font-bold text-[#0E2A47] text-sm sm:text-base">{s.title}</h4>
                      <p className="text-xs text-slate-600 mt-1">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Health Blogs & Verified Reviews */}
        <section className="py-12 bg-[#F4FAFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mb-6">Health Blogs &amp; Preventive Tips</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {BLOGS.map((b) => (
                  <div key={b.id} className="bg-white rounded-2xl border border-[#DCEAED] p-5 flex flex-col justify-between hover:shadow-md transition">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#00868D] mb-2">
                        <span>{b.tag}</span>
                        <span className="text-slate-400">{b.readTime}</span>
                      </div>
                      <h3 className="font-bold text-[#0E2A47] text-sm sm:text-base leading-snug">{b.title}</h3>
                      <p className="text-xs text-slate-600 mt-2">{b.excerpt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveBlog(b)}
                      className="mt-4 text-xs font-bold text-[#F57C00] hover:underline self-start flex items-center gap-1"
                    >
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] text-center mb-6">Verified Patient Reviews (5.0★ on Google)</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {TESTIMONIALS.map((t) => (
                  <div key={t.name} className="bg-white p-5 rounded-2xl border border-[#DCEAED]">
                    <div className="text-amber-500 text-sm mb-2">★★★★★</div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">"{t.text}"</p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-xs">
                      <span className="font-bold text-[#0E2A47]">{t.name}</span>
                      <span className="text-slate-400">{t.area}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // ============================================================================
  // 6. PAGE 2: ALL PACKAGES PAGE
  // ============================================================================
  const AllPackagesPage = () => {
    const [cat, setCat] = useState('All');
    const [fastingFilter, setFastingFilter] = useState('Any');
    const [sortBy, setSortBy] = useState('popular');

    const categories = ['All', 'Full Body', 'Cardiac Hybrid', 'Fever', 'Diabetes', 'Senior Citizen'];

    const filtered = useMemo(() => {
      let list = PACKAGES.filter((p) => {
        const matchCat = cat === 'All' || p.category === cat;
        const matchFast =
          fastingFilter === 'Any' ||
          (fastingFilter === 'Required' && p.fasting) ||
          (fastingFilter === 'Not Required' && !p.fasting);
        return matchCat && matchFast;
      });
      if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.offer - b.offer);
      if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.offer - a.offer);
      if (sortBy === 'params') list = [...list].sort((a, b) => b.params - a.params);
      return list;
    }, [cat, fastingFilter, sortBy]);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">Health Packages</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white rounded-2xl border border-[#DCEAED] p-5 space-y-5 sticky top-28">
              <div className="flex items-center gap-2 font-bold text-[#0E2A47]">
                <Filter className="w-4 h-4 text-[#009EA6]" /> Filter Packages
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Category</p>
                <div className="space-y-1.5">
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCat(c)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition ${
                        cat === c ? 'bg-[#009EA6] text-white' : 'bg-[#F4FAFB] text-[#0E2A47] hover:bg-[#ECF8F9]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Fasting Requirement</p>
                <div className="space-y-1.5">
                  {['Any', 'Required', 'Not Required'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFastingFilter(f)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        fastingFilter === f ? 'bg-[#ECF8F9] text-[#00868D] border border-[#009EA6]' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Sort By</p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold border border-[#DCEAED] rounded-xl bg-white"
                >
                  <option value="popular">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="params">Most Parameters</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Right Package Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5">
              <h1 className="text-2xl font-extrabold text-[#0E2A47]">All Health Packages ({filtered.length})</h1>
              <span className="text-xs font-semibold text-[#00868D]">Showing prices for {locality}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 7. PAGE 3: PACKAGE DETAIL PAGE
  // ============================================================================
  const PackageDetailPage = () => {
    const pkg = PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[3];
    const members = getMembers(pkg.id);
    const pricing = getMemberPricing(pkg.offer, pkg.mrp, members);
    const [openProfile, setOpenProfile] = useState(0);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-5 flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button type="button" onClick={() => navigate('packages')} className="hover:text-[#009EA6]">Health Packages</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">{pkg.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Detailed Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl border border-[#DCEAED] p-6">
              <span className="text-xs font-bold uppercase bg-[#ECF8F9] text-[#00868D] px-3 py-1 rounded-full">{pkg.tag}</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mt-3">{pkg.name}</h1>
              <p className="text-sm text-slate-600 mt-2">{pkg.summary}</p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                <div className="p-3 rounded-xl bg-[#F4FAFB] border border-[#DCEAED]">
                  <p className="text-[11px] text-slate-500">Parameters</p>
                  <p className="text-sm font-bold text-[#0E2A47]">{pkg.params} Tests</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4FAFB] border border-[#DCEAED]">
                  <p className="text-[11px] text-slate-500">Fasting</p>
                  <p className="text-sm font-bold text-[#0E2A47]">{pkg.fastingText}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4FAFB] border border-[#DCEAED]">
                  <p className="text-[11px] text-slate-500">Report Time</p>
                  <p className="text-sm font-bold text-[#00868D]">{pkg.tat}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4FAFB] border border-[#DCEAED]">
                  <p className="text-[11px] text-slate-500">Sample Type</p>
                  <p className="text-sm font-bold text-[#0E2A47]">{pkg.sample}</p>
                </div>
              </div>

              {/* 1/2/3 Member Pricing Cards */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-[#0E2A47] mb-3">Choose Number of Family Members</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[1, 2, 3].map((m) => {
                    const p = getMemberPricing(pkg.offer, pkg.mrp, m);
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMembers(pkg.id, m)}
                        className={`p-4 rounded-xl border-2 text-left transition ${
                          members === m ? 'border-[#009EA6] bg-[#ECF8F9]' : 'border-[#DCEAED] bg-white hover:border-[#009EA6]/50'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-[#0E2A47]">{m} {m === 1 ? 'Member' : 'Members'}</span>
                          {p.extraDiscount > 0 && <span className="text-[10px] font-bold bg-[#E8F8EE] text-[#16A34A] px-2 py-0.5 rounded-full">Extra {p.extraDiscount}% Off</span>}
                        </div>
                        <p className="text-lg font-extrabold text-[#00868D] mt-1">₹{p.offer.toLocaleString('en-IN')}</p>
                        <p className="text-xs text-slate-400 line-through">₹{p.mrp.toLocaleString('en-IN')}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Expandable Test Parameters Accordion */}
            <div className="bg-white rounded-2xl border border-[#DCEAED] p-6">
              <h2 className="text-lg font-extrabold text-[#0E2A47] mb-4">Included Test Parameters ({pkg.params})</h2>
              <div className="space-y-2.5">
                {pkg.profiles.map((prof, idx) => (
                  <div key={prof.title} className="border border-[#DCEAED] rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenProfile(openProfile === idx ? -1 : idx)}
                      className="w-full px-4 py-3 bg-[#F4FAFB] flex items-center justify-between text-left font-bold text-sm text-[#0E2A47]"
                    >
                      <span>{prof.title}</span>
                      {openProfile === idx ? <ChevronUp className="w-4 h-4 text-[#009EA6]" /> : <ChevronDown className="w-4 h-4 text-[#009EA6]" />}
                    </button>
                    {openProfile === idx && (
                      <ul className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 bg-white">
                        {prof.tests.map((t) => (
                          <li key={t} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#16A34A] shrink-0" /> {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Package FAQs */}
            <div className="bg-white rounded-2xl border border-[#DCEAED] p-6">
              <h2 className="text-lg font-extrabold text-[#0E2A47] mb-3">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {pkg.faqs.map((f) => (
                  <div key={f.q} className="p-3.5 rounded-xl bg-[#F4FAFB] border border-[#DCEAED]">
                    <p className="text-sm font-bold text-[#0E2A47]">{f.q}</p>
                    <p className="text-xs text-slate-600 mt-1">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-2xl border border-[#DCEAED] p-6 shadow-md sticky top-28 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Total Price ({members} {members === 1 ? 'Member' : 'Members'})</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-[#0E2A47]">₹{pricing.offer.toLocaleString('en-IN')}</span>
                  <span className="text-sm text-slate-400 line-through">₹{pricing.mrp.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-xs font-bold text-[#16A34A] mt-1">You save ₹{(pricing.mrp - pricing.offer).toLocaleString('en-IN')}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart({ ...pkg, isPackage: true, typeLabel: 'Package' }, members);
                  setCartOpen(true);
                }}
                className="w-full py-3 bg-[#F57C00] hover:bg-[#FF6B00] text-white font-bold text-sm rounded-xl shadow-md transition"
              >
                Add to Cart &amp; Book Now
              </button>

              <a
                href={waLink(`Hi Vera Care Diagnostics, I want to book "${pkg.name}" for ${members} member(s) at ₹${pricing.offer} in ${locality}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#16A34A] hover:bg-green-700 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Book Directly on WhatsApp
              </a>

              <div className="pt-4 border-t border-slate-100">
                <CallbackFormBox compact />
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 8. PAGE 4: POPULAR TESTS A–Z PAGE
  // ============================================================================
  const TestsAZPage = () => {
    const [letter, setLetter] = useState('ALL');
    const [q, setQ] = useState('');
    const alphabet = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

    const filtered = INDIVIDUAL_TESTS.filter((t) => {
      const matchLetter = letter === 'ALL' || t.name.toUpperCase().startsWith(letter);
      const matchQ = !q.trim() || t.name.toLowerCase().includes(q.toLowerCase());
      return matchLetter && matchQ;
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">Popular Lab Tests A–Z</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">Popular Lab Tests A–Z</h1>
            <p className="text-sm text-slate-600">Book individual blood &amp; urine tests with free home collection in {locality}.</p>
          </div>
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter tests (e.g., Thyroid, HbA1c, Dengue)..."
            className="w-full md:w-72 px-4 py-2.5 text-sm border border-[#DCEAED] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009EA6]"
          />
        </div>

        {/* Alphabetical Bar */}
        <div className="flex flex-wrap gap-1.5 mb-6 bg-white p-3 rounded-2xl border border-[#DCEAED]">
          {alphabet.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLetter(l)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                letter === l ? 'bg-[#009EA6] text-white' : 'text-slate-600 hover:bg-[#ECF8F9]'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((t) => (
            <div key={t.id} className="bg-white p-5 rounded-2xl border border-[#DCEAED] flex flex-col justify-between hover:shadow-md transition">
              <div>
                <h3 className="font-bold text-[#0E2A47] text-base">{t.name}</h3>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="text-[11px] bg-[#F4FAFB] text-slate-600 px-2 py-0.5 rounded-md border border-[#DCEAED]">Sample: {t.sample}</span>
                  <span className="text-[11px] bg-[#ECF8F9] text-[#00868D] px-2 py-0.5 rounded-md font-semibold">{t.fasting}</span>
                  <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">TAT: {t.tat}</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-lg font-extrabold text-[#0E2A47]">₹{t.offer}</span>
                  <span className="text-xs text-slate-400 line-through ml-1.5">₹{t.mrp}</span>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart({ ...t, isPackage: false, typeLabel: 'Lab Test' }, 1)}
                  className="px-4 py-2 bg-[#009EA6] hover:bg-[#00868D] text-white text-xs font-bold rounded-xl transition"
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 9. PAGE 5: SCANS, CARDIOLOGY & IMAGING PAGE
  // ============================================================================
  const ScansPage = () => {
    const [tab, setTab] = useState('All');
    const filtered = SCANS.filter((s) => tab === 'All' || s.type === tab);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">Scans &amp; Imaging</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">Scans, Cardiology &amp; Imaging in Ravet</h1>
        <p className="text-sm text-slate-600 mt-1 mb-6">In-house ECG, TMT, PFT &amp; Audiometry at 97 Sonigara Bizz + Partner Radiology Imaging.</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {['All', 'In-House at Ravet Center', 'Partner Imaging'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                tab === t ? 'bg-[#009EA6] text-white' : 'bg-white border border-[#DCEAED] text-[#0E2A47] hover:bg-[#ECF8F9]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-[#DCEAED] p-6 flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${s.type.includes('In-House') ? 'bg-[#E8F8EE] text-[#16A34A]' : 'bg-[#ECF8F9] text-[#00868D]'}`}>
                    {s.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Duration: {s.duration}</span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0E2A47]">{s.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">{s.desc}</p>
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <strong>Preparation Tip:</strong> {s.prep}
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-extrabold text-[#0E2A47]">₹{s.offer.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-slate-400 line-through ml-2">₹{s.mrp.toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart({ ...s, isPackage: false, typeLabel: 'Scan' }, 1);
                    setCartOpen(true);
                  }}
                  className="px-5 py-2.5 bg-[#F57C00] hover:bg-[#FF6B00] text-white text-xs font-bold rounded-xl transition"
                >
                  Book Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 10. PAGE 6: TESTS BY HEALTH RISKS PAGE
  // ============================================================================
  const HealthRisksPage = () => {
    const activeRisk = HEALTH_RISKS.find((r) => r.id === selectedRiskId) || HEALTH_RISKS[0];
    const matchingPkgs = PACKAGES.filter((p) => p.risks.includes(activeRisk.id));
    const matchingTests = INDIVIDUAL_TESTS.filter((t) => t.risk === activeRisk.id);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">Tests by Health Risks</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mb-4">Tests by Health Risks</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {HEALTH_RISKS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRiskId(r.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                selectedRiskId === r.id ? 'bg-[#009EA6] text-white border-[#009EA6]' : 'bg-white text-[#0E2A47] border-[#DCEAED] hover:bg-[#ECF8F9]'
              }`}
            >
              <span>{r.icon}</span> {r.name}
            </button>
          ))}
        </div>

        {/* Clinical Summary */}
        <div className="bg-[#ECF8F9] border border-[#009EA6]/40 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-extrabold text-[#0E2A47] flex items-center gap-2">
            <span>{activeRisk.icon}</span> {activeRisk.name} Screening &amp; Prevention
          </h2>
          <p className="text-sm text-slate-700 mt-2"><strong>Common Symptoms:</strong> {activeRisk.symptoms}</p>
          <p className="text-sm text-[#00868D] font-medium mt-1"><strong>Why Test Early:</strong> {activeRisk.why}</p>
        </div>

        <h3 className="text-lg font-extrabold text-[#0E2A47] mb-4">Recommended Packages for {activeRisk.name}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {(matchingPkgs.length ? matchingPkgs : PACKAGES.slice(1, 4)).map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {matchingTests.length > 0 && (
          <>
            <h3 className="text-lg font-extrabold text-[#0E2A47] mb-4">Individual {activeRisk.name} Tests</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchingTests.map((t) => (
                <div key={t.id} className="bg-white p-4 rounded-xl border border-[#DCEAED] flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-[#0E2A47]">{t.name}</p>
                    <p className="text-xs text-[#00868D] font-bold mt-0.5">₹{t.offer} <span className="line-through text-slate-400 font-normal">₹{t.mrp}</span></p>
                  </div>
                  <button type="button" onClick={() => addToCart({ ...t, isPackage: false, typeLabel: 'Lab Test' }, 1)} className="px-3 py-1.5 bg-[#009EA6] text-white text-xs font-bold rounded-lg">+ Add</button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  // ============================================================================
  // 11. PAGE 7: TESTS BY UNHEALTHY HABITS PAGE
  // ============================================================================
  const UnhealthyHabitsPage = () => {
    const activeHabit = UNHEALTHY_HABITS.find((h) => h.id === selectedHabitId) || UNHEALTHY_HABITS[0];
    const matchingPkgs = PACKAGES.filter((p) => p.habits.includes(activeHabit.id));

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">Tests by Unhealthy Habits</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mb-4">Tests by Unhealthy Habits</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {UNHEALTHY_HABITS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedHabitId(h.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                selectedHabitId === h.id ? 'bg-[#0E2A47] text-white border-[#0E2A47]' : 'bg-white text-[#0E2A47] border-[#DCEAED] hover:bg-[#ECF8F9]'
              }`}
            >
              <span>{h.icon}</span> {h.name}
            </button>
          ))}
        </div>

        <div className="bg-[#0E2A47] text-white rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <span>{activeHabit.icon}</span> Impact of {activeHabit.name}
          </h2>
          <p className="text-sm text-teal-200 mt-2"><strong>Primary Organs Impacted:</strong> {activeHabit.organs}</p>
          <p className="text-sm text-white/90 mt-1">{activeHabit.advice}</p>
        </div>

        <h3 className="text-lg font-extrabold text-[#0E2A47] mb-4">Recommended Checkups</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(matchingPkgs.length ? matchingPkgs : PACKAGES.slice(3, 6)).map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 12. PAGE 8: INTERACTIVE HEALTH SCORE QUIZ PAGE
  // ============================================================================
  const HealthScorePage = () => {
    const [answers, setAnswers] = useState({
      age: '26–40',
      gender: 'Male',
      sleep: '6–7 hrs',
      diet: 'Moderate',
      exercise: '1–2 days/wk',
      stress: 'Moderate',
      smokeAlcohol: 'Occasionally',
      symptoms: 'Fatigue / Low Energy'
    });
    const [result, setResult] = useState(null);

    const calculateScore = (e) => {
      e.preventDefault();
      let score = 88;
      if (answers.age === '41–55') score -= 8;
      if (answers.age === '55+') score -= 14;
      if (answers.sleep === '< 6 hrs') score -= 12;
      if (answers.diet === 'Frequent Junk / Outside') score -= 12;
      if (answers.exercise === 'Zero Exercise') score -= 12;
      if (answers.stress === 'High Stress') score -= 12;
      if (answers.smokeAlcohol === 'Regularly') score -= 16;
      if (answers.smokeAlcohol === 'Occasionally') score -= 6;
      if (answers.symptoms !== 'None') score -= 10;
      score = Math.max(25, Math.min(96, score));

      let recPkg = PACKAGES[3]; // Advance
      if (answers.age === '55+') recPkg = PACKAGES[9]; // Senior
      else if (answers.smokeAlcohol === 'Regularly') recPkg = PACKAGES[6]; // Life Maximiser with ECG & PFT
      else if (score < 60) recPkg = PACKAGES[5]; // Prime with ECG

      setResult({ score, recPkg });
    };

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#009EA6]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0E2A47]">Know Your Health Score</span>
        </div>

        <div className="bg-white rounded-3xl border border-[#DCEAED] shadow-lg p-6 sm:p-8">
          <span className="text-xs font-extrabold uppercase bg-[#F57C00] text-white px-3 py-1 rounded-full">Free Lifestyle Assessment</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mt-3">Calculate Your Health Risk Score</h1>
          <p className="text-sm text-slate-600 mt-1">Takes 60 seconds. Get an instant 0–100 score and personalized Vera Care test recommendations.</p>

          {!result ? (
            <form onSubmit={calculateScore} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {[
                { key: 'age', label: 'Age Group', opts: ['18–25', '26–40', '41–55', '55+'] },
                { key: 'gender', label: 'Gender', opts: ['Male', 'Female', 'Other'] },
                { key: 'sleep', label: 'Daily Sleep', opts: ['7–8+ hrs', '6–7 hrs', '< 6 hrs'] },
                { key: 'diet', label: 'Diet Quality', opts: ['Mostly Home-Cooked', 'Moderate', 'Frequent Junk / Outside'] },
                { key: 'exercise', label: 'Weekly Exercise', opts: ['4+ days/wk', '1–2 days/wk', 'Zero Exercise'] },
                { key: 'stress', label: 'Work / Life Stress', opts: ['Low', 'Moderate', 'High Stress'] },
                { key: 'smokeAlcohol', label: 'Smoking / Alcohol', opts: ['Never', 'Occasionally', 'Regularly'] },
                { key: 'symptoms', label: 'Any Current Symptoms?', opts: ['None', 'Fatigue / Low Energy', 'Chest / BP Concern', 'Frequent Acidity / Weight Gain'] }
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-bold text-[#0E2A47] mb-1.5">{field.label}</label>
                  <select
                    value={answers[field.key]}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [field.key]: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl bg-[#F4FAFB] focus:outline-none focus:ring-2 focus:ring-[#009EA6]"
                  >
                    {field.opts.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <div className="sm:col-span-2 pt-2">
                <button type="submit" className="w-full py-3.5 bg-[#009EA6] hover:bg-[#00868D] text-white font-bold text-base rounded-xl shadow-md transition">
                  Calculate My Health Score
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-6 space-y-6">
              <div className="bg-[#ECF8F9] border border-[#009EA6] rounded-2xl p-6 text-center">
                <p className="text-xs font-bold uppercase text-[#00868D]">Your Personalized Health Score</p>
                <div className={`text-5xl font-extrabold mt-2 ${result.score >= 75 ? 'text-[#16A34A]' : result.score >= 55 ? 'text-[#F57C00]' : 'text-red-600'}`}>
                  {result.score} / 100
                </div>
                <div className="w-full max-w-md mx-auto h-3 bg-white rounded-full overflow-hidden mt-3 border border-[#DCEAED]">
                  <div
                    className={`h-full ${result.score >= 75 ? 'bg-[#16A34A]' : result.score >= 55 ? 'bg-[#F57C00]' : 'bg-red-600'}`}
                    style={{ width: `${result.score}%` }}
                  />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 mt-3">
                  {result.score >= 75
                    ? 'Good baseline! Annual preventive blood & vitamin screening keeps you on track.'
                    : 'Moderate to elevated lifestyle risk detected. Preventive organ + cardiac screening is recommended.'}
                </p>
                <button type="button" onClick={() => setResult(null)} className="mt-3 text-xs font-bold text-[#00868D] underline">
                  Retake Assessment
                </button>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#0E2A47] mb-3">Tailored Package Recommendation</h3>
                <PackageCard pkg={result.recPkg} />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================================================
  // 13. PAGE 9: CORPORATE HEALTH & TPA PAGE
  // ============================================================================
  const CorporatePage = () => {
    const [form, setForm] = useState({ company: '', employees: '50–200', services: 'Annual Employee Checkup + ECG/PFT', contact: '', phone: '' });
    const [sent, setSent] = useState(false);

    const submitCorp = (e) => {
      e.preventDefault();
      setSent(true);
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="bg-[#0E2A47] text-white rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-extrabold uppercase bg-[#009EA6] px-3 py-1 rounded-full">B2B Wellness &amp; Cashless TPAs</span>
            <h1 className="text-2xl sm:text-4xl font-extrabold">Corporate Health Checkups &amp; TPA Empanelment</h1>
            <p className="text-sm sm:text-base text-teal-100">
              Serving PCMC, Hinjewadi IT Park, Chakan &amp; Talegaon MIDC with Pre-Employment Medicals, Annual Checkups, Vertigo, Audiometry &amp; PFT Occupational Screening.
            </p>
            <div className="pt-2">
              <p className="text-xs uppercase font-bold text-teal-300 mb-2">Empanelled TPAs &amp; LIC Medicals</p>
              <div className="flex flex-wrap gap-2">
                {['Ericson TPA (LIC)', 'Visit Health', 'Health Route', 'Health Sphere 360', 'MDIndia TPA'].map((tpa) => (
                  <span key={tpa} className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-bold">{tpa}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-[#0E2A47] rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-extrabold mb-3">Request Corporate Proposal</h2>
            {sent ? (
              <div className="p-4 bg-[#E8F8EE] border border-[#16A34A] rounded-xl text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#16A34A] mx-auto" />
                <p className="text-sm font-bold text-[#0E2A47]">Proposal Request Ready!</p>
                <a
                  href={waLink(`Corporate Wellness Inquiry:\nCompany: ${form.company}\nEmployees: ${form.employees}\nServices: ${form.services}\nContact: ${form.contact}\nPhone: ${form.phone}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full py-2.5 bg-[#16A34A] text-white text-xs font-bold rounded-xl"
                >
                  Send on WhatsApp Now
                </a>
              </div>
            ) : (
              <form onSubmit={submitCorp} className="space-y-3">
                <input required placeholder="Company Name *" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
                <select value={form.employees} onChange={(e) => setForm({ ...form, employees: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl bg-white">
                  <option>10–50 Employees</option>
                  <option>50–200 Employees</option>
                  <option>200–500 Employees</option>
                  <option>500+ Employees</option>
                </select>
                <input required placeholder="Services Needed (e.g., Pre-Employment, PFT, Audio)" value={form.services} onChange={(e) => setForm({ ...form, services: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
                <input required placeholder="HR / Contact Person *" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
                <input required type="tel" placeholder="Mobile / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
                <button type="submit" className="w-full py-3 bg-[#F57C00] hover:bg-[#FF6B00] text-white font-bold text-sm rounded-xl transition">
                  Request Custom Proposal
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 14. PAGE 10: ABOUT US & CONTACT PAGE
  // ============================================================================
  const ContactPage = () => {
    const [faqTab, setFaqTab] = useState('Booking');

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-extrabold uppercase bg-[#ECF8F9] text-[#00868D] px-3 py-1 rounded-full">About Vera Care Diagnostics</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">Accurate Diagnostics, Compassionate Care in Ravet, Pune</h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Located at <strong>97 Sonigara Bizz on Aundh–Ravet BRTS Road</strong>, Vera Care Diagnostics is a women-owned, 5.0★ Google-rated diagnostic center built to give Ravet, Kiwale, Punawale, and PCMC families hospital-grade accuracy without hospital queues.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F4FAFB] border border-[#DCEAED]">
                <p className="text-xs font-bold text-[#00868D] uppercase">Center Address</p>
                <p className="text-sm text-[#0E2A47] font-medium mt-1">{BRAND.address}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F4FAFB] border border-[#DCEAED]">
                <p className="text-xs font-bold text-[#00868D] uppercase">Timings &amp; Contact</p>
                <p className="text-sm text-[#0E2A47] font-medium mt-1">{BRAND.hoursWeekday}<br />{BRAND.hoursSunday}</p>
                <p className="text-sm font-bold text-[#00868D] mt-1">{BRAND.phoneDisplay}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Women-Owned Business', 'Free Parking at Sonigara Bizz', 'Google Pay / UPI Accepted', '5.0★ Google Rating'].map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-full bg-[#E8F8EE] text-[#16A34A] text-xs font-bold">✓ {b}</span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <CallbackFormBox />
          </div>
        </div>

        {/* Categorized Healthians-style FAQs */}
        <div className="bg-white rounded-3xl border border-[#DCEAED] p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-[#0E2A47] mb-4">Frequently Asked Questions</h2>
          <div className="flex flex-wrap gap-2 mb-5">
            {Object.keys(CATEGORIZED_FAQS).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFaqTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  faqTab === cat ? 'bg-[#009EA6] text-white' : 'bg-[#F4FAFB] text-[#0E2A47] hover:bg-[#ECF8F9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {CATEGORIZED_FAQS[faqTab].map((item) => (
              <div key={item.q} className="p-4 rounded-xl bg-[#F4FAFB] border border-[#DCEAED]">
                <p className="font-bold text-sm text-[#0E2A47]">{item.q}</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 15. PAGE ROUTER SWITCH
  // ============================================================================
  const renderPage = () => {
    switch (page) {
      case 'packages': return <AllPackagesPage />;
      case 'package-detail': return <PackageDetailPage />;
      case 'tests': return <TestsAZPage />;
      case 'scans': return <ScansPage />;
      case 'risks': return <HealthRisksPage />;
      case 'habits': return <UnhealthyHabitsPage />;
      case 'health-score': return <HealthScorePage />;
      case 'corporate': return <CorporatePage />;
      case 'contact': return <ContactPage />;
      case 'home':
      default: return <HomePage />;
    }
  };

  // ============================================================================
  // 16. CART DRAWER COMPONENT
  // ============================================================================
  const CartDrawer = () => {
    const [mode, setMode] = useState('Free Home Collection');
    const [slotDate, setSlotDate] = useState(new Date().toISOString().split('T')[0]);
    const [slotTime, setSlotTime] = useState('7:00 AM – 8:00 AM');
    const [patientName, setPatientName] = useState('');
    const [patientPhone, setPatientPhone] = useState('');
    const [receipt, setReceipt] = useState(null);

    const totalOffer = cart.reduce((s, i) => s + i.offer, 0);
    const totalMrp = cart.reduce((s, i) => s + i.mrp, 0);

    const confirmBooking = (e) => {
      e.preventDefault();
      const summary = cart.map((c) => `${c.name} (${c.members}M) - ₹${c.offer}`).join('\n');
      const text = `Hello Vera Care Diagnostics, Booking Confirmation:\n\nPatient: ${patientName}\nMobile: ${patientPhone}\nMode: ${mode}\nLocality: ${locality}\nDate & Slot: ${slotDate}, ${slotTime}\n\nSelected Tests:\n${summary}\n\nTotal Payable: ₹${totalOffer}`;
      const url = waLink(text);
      setReceipt({ url, totalOffer, patientName, slotDate, slotTime, mode });
      window.open(url, '_blank', 'noopener');
    };

    if (!cartOpen) return null;

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end">
        <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
          <div className="px-5 py-4 border-b border-[#DCEAED] flex items-center justify-between bg-[#0E2A47] text-white">
            <h3 className="font-extrabold text-base">Your Booking Cart ({cart.length})</h3>
            <button type="button" onClick={() => setCartOpen(false)} className="p-1 hover:bg-white/10 rounded-lg"><X className="w-5 h-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="font-bold text-[#0E2A47]">Your cart is empty</p>
                <p className="text-xs text-slate-500 mt-1">Add a Full Body Package, Lab Test, or Scan to book.</p>
              </div>
            ) : (
              <>
                <div className="space-y-2.5">
                  {cart.map((item) => (
                    <div key={item.id} className="p-3.5 rounded-xl bg-[#F4FAFB] border border-[#DCEAED] flex justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-[#0E2A47]">{item.name}</p>
                        <p className="text-[11px] text-slate-500">{item.type} • {item.members} {item.members > 1 ? 'Members' : 'Member'}</p>
                        <p className="text-sm font-extrabold text-[#00868D] mt-0.5">₹{item.offer.toLocaleString('en-IN')}</p>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 self-start">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-[#ECF8F9] border border-[#009EA6]/40 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-slate-600">Total Payable</p>
                    <p className="text-xl font-extrabold text-[#0E2A47]">₹{totalOffer.toLocaleString('en-IN')}</p>
                  </div>
                  <span className="text-xs font-bold bg-[#E8F8EE] text-[#16A34A] px-2.5 py-1 rounded-full">
                    Save ₹{(totalMrp - totalOffer).toLocaleString('en-IN')}
                  </span>
                </div>

                {receipt ? (
                  <div className="p-4 rounded-xl bg-[#E8F8EE] border border-[#16A34A] text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#16A34A] mx-auto" />
                    <p className="font-bold text-sm text-[#0E2A47]">Booking Receipt Generated!</p>
                    <p className="text-xs text-slate-700">{receipt.patientName} • {receipt.slotDate} ({receipt.slotTime}) • {receipt.mode}</p>
                    <a href={receipt.url} target="_blank" rel="noopener noreferrer" className="block w-full py-2.5 bg-[#16A34A] text-white text-xs font-bold rounded-xl">
                      Open WhatsApp Confirmation
                    </a>
                  </div>
                ) : (
                  <form onSubmit={confirmBooking} className="space-y-3 pt-2 border-t border-slate-100">
                    <div className="grid grid-cols-2 gap-2">
                      {['Free Home Collection', 'Visit Ravet Center'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMode(m)}
                          className={`py-2 px-2 text-xs font-bold rounded-xl border ${mode === m ? 'border-[#009EA6] bg-[#ECF8F9] text-[#00868D]' : 'border-[#DCEAED] text-slate-600'}`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input type="date" required value={slotDate} onChange={(e) => setSlotDate(e.target.value)} className="px-3 py-2 text-xs border border-[#DCEAED] rounded-xl" />
                      <select value={slotTime} onChange={(e) => setSlotTime(e.target.value)} className="px-3 py-2 text-xs border border-[#DCEAED] rounded-xl bg-white">
                        {['6:00 AM – 7:00 AM', '7:00 AM – 8:00 AM', '8:00 AM – 9:30 AM', '9:30 AM – 11:00 AM', '11:00 AM – 2:00 PM', '4:00 PM – 8:00 PM'].map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <input required placeholder="Patient Full Name *" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
                    <input required type="tel" placeholder="Mobile Number *" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
                    <button type="submit" className="w-full py-3 bg-[#16A34A] hover:bg-green-700 text-white font-bold text-sm rounded-xl shadow-md transition">
                      Confirm Booking on WhatsApp
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 17. UPLOAD PRESCRIPTION MODAL
  // ============================================================================
  const RxModal = () => {
    const [fileName, setFileName] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    if (!rxModalOpen) return null;

    const handleSend = (e) => {
      e.preventDefault();
      window.open(waLink(`Hi Vera Care Diagnostics, I am uploading my doctor's prescription for a quote.\nPatient: ${name}\nPhone: ${phone}\nLocality: ${locality}\nFile: ${fileName || 'Attaching photo'}`), '_blank', 'noopener');
      setRxModalOpen(false);
      showToast('Opening WhatsApp — attach your prescription photo there.');
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-extrabold text-lg text-[#0E2A47]">Upload Prescription</h3>
            <button type="button" onClick={() => setRxModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
          </div>
          <p className="text-xs text-slate-600 mb-4">Our Ravet diagnostic team will decode your prescription &amp; call you in 10 minutes with discounted pricing.</p>
          <form onSubmit={handleSend} className="space-y-3">
            <label className="block border-2 border-dashed border-[#009EA6] bg-[#ECF8F9] rounded-xl p-5 text-center cursor-pointer">
              <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
              <Upload className="w-6 h-6 text-[#009EA6] mx-auto mb-1" />
              <span className="text-xs font-bold text-[#00868D]">{fileName || 'Select Prescription Image / PDF'}</span>
            </label>
            <input required placeholder="Patient Name *" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
            <input required type="tel" placeholder="WhatsApp Number *" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#DCEAED] rounded-xl" />
            <button type="submit" className="w-full py-3 bg-[#F57C00] hover:bg-[#FF6B00] text-white font-bold text-sm rounded-xl">
              Send Prescription on WhatsApp
            </button>
          </form>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 18. MAIN SHELL (TOP STRIP, HEADER, MEGA MENU, PAGE, FOOTER, WIDGETS)
  // ============================================================================
  return (
    <div className="min-h-screen flex flex-col bg-[#F4FAFB] text-[#0E2A47] font-sans">
      {/* Top Announcement Strip */}
      <div className="bg-gradient-to-r from-[#F57C00] via-[#009EA6] to-[#0E2A47] text-white text-[11px] sm:text-xs font-semibold py-2 px-4 text-center">
        Flat Up to 75% OFF on Full Body Checkups in Ravet &amp; PCMC | Free Home Sample Collection in 60 Mins | Reports Within 6–10 Hours
      </div>

      {/* Healthians-Style Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#DCEAED] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Logo + Locality Selector */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-lg border border-[#DCEAED]">
              <Menu className="w-5 h-5 text-[#0E2A47]" />
            </button>
            <button type="button" onClick={() => navigate('home')} className="flex items-center gap-2 text-left">
              <div className="w-9 h-9 rounded-xl bg-[#009EA6] text-white flex items-center justify-center font-extrabold text-sm shadow-xs">
                VC
              </div>
              <div>
                <span className="block font-extrabold text-base sm:text-lg leading-none text-[#0E2A47]">Vera Care</span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#00868D]">Diagnostics • Ravet</span>
              </div>
            </button>

            <div className="hidden sm:flex items-center gap-1 bg-[#F4FAFB] border border-[#DCEAED] rounded-xl px-2.5 py-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#009EA6]" />
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#0E2A47] focus:outline-none"
              >
                {LOCALITIES.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          {/* Global Live Search Bar */}
          <div className="order-3 lg:order-2 w-full lg:w-[380px] xl:w-[440px] relative">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => { setSearchQuery(e.target.value); setSearchOpen(true); }}
                placeholder="Search Full Body, Thyroid, ECG, TMT, Fever..."
                className="w-full pl-10 pr-8 py-2 text-xs sm:text-sm bg-[#F4FAFB] border border-[#DCEAED] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009EA6] focus:bg-white"
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {searchOpen && searchQuery && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#DCEAED] rounded-xl shadow-xl z-50 overflow-hidden">
                {searchResults.length === 0 ? (
                  <p className="p-3 text-xs text-slate-500">No direct match. Try uploading your prescription.</p>
                ) : (
                  searchResults.map((r) => (
                    <button
                      key={`${r.kind}-${r.id}`}
                      type="button"
                      onClick={r.action}
                      className="w-full text-left px-4 py-2.5 hover:bg-[#ECF8F9] border-b border-slate-100 last:border-0 flex justify-between items-center"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#00868D]">{r.kind}</span>
                        <p className="text-xs font-bold text-[#0E2A47]">{r.name}</p>
                      </div>
                      <span className="text-xs font-extrabold text-[#009EA6]">₹{r.price}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right Header Actions */}
          <div className="order-2 lg:order-3 flex items-center gap-2">
            <a href={`tel:${BRAND.phoneRaw}`} className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-[#0E2A47] hover:text-[#009EA6]">
              <Phone className="w-4 h-4 text-[#F57C00]" /> {BRAND.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setRxModalOpen(true)}
              className="px-3 py-2 text-xs font-bold text-[#00868D] bg-[#ECF8F9] hover:bg-[#009EA6] hover:text-white rounded-xl border border-[#009EA6]/30 transition flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Upload Rx</span>
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-3.5 py-2 text-xs font-bold text-white bg-[#F57C00] hover:bg-[#FF6B00] rounded-xl shadow-xs flex items-center gap-1.5 transition"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Cart</span>
              <span className="bg-white text-[#F57C00] px-1.5 rounded-full text-[11px] font-extrabold">{cart.length}</span>
            </button>
          </div>
        </div>

        {/* Secondary Mega-Menu Bar (Desktop) */}
        <nav className="hidden lg:block bg-[#0E2A47] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 text-xs font-bold">
            <button type="button" onClick={() => navigate('home')} className={`px-3.5 py-3 hover:text-[#009EA6] ${page === 'home' ? 'text-[#009EA6]' : ''}`}>Home</button>

            {/* Blood Tests Dropdown */}
            <div className="relative" onMouseEnter={() => setOpenDropdown('blood')} onMouseLeave={() => setOpenDropdown(null)}>
              <button type="button" onClick={() => navigate('packages')} className="px-3.5 py-3 hover:text-[#009EA6] flex items-center gap-1">
                Blood Tests <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === 'blood' && (
                <div className="absolute left-0 top-full w-60 bg-white text-[#0E2A47] rounded-b-xl shadow-xl border border-[#DCEAED] py-2 z-50">
                  <button type="button" onClick={() => navigate('packages')} className="w-full text-left px-4 py-2 hover:bg-[#ECF8F9]">All Full Body Packages</button>
                  <button type="button" onClick={() => navigate('tests')} className="w-full text-left px-4 py-2 hover:bg-[#ECF8F9]">Popular Tests A–Z</button>
                  <button type="button" onClick={() => navigate('risks', { riskId: 'fever' })} className="w-full text-left px-4 py-2 hover:bg-[#ECF8F9]">Fever &amp; Seasonal Profiles</button>
                  <button type="button" onClick={() => navigate('risks')} className="w-full text-left px-4 py-2 hover:bg-[#ECF8F9]">Tests by Health Risks</button>
                  <button type="button" onClick={() => navigate('habits')} className="w-full text-left px-4 py-2 hover:bg-[#ECF8F9]">Tests by Unhealthy Habits</button>
                </div>
              )}
            </div>

            {/* Scans & Imaging Dropdown */}
            <div className="relative" onMouseEnter={() => setOpenDropdown('scans')} onMouseLeave={() => setOpenDropdown(null)}>
              <button type="button" onClick={() => navigate('scans')} className="px-3.5 py-3 hover:text-[#009EA6] flex items-center gap-1">
                Scans &amp; Imaging <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === 'scans' && (
                <div className="absolute left-0 top-full w-60 bg-white text-[#0E2A47] rounded-b-xl shadow-xl border border-[#DCEAED] py-2 z-50">
                  {SCANS.map((s) => (
                    <button key={s.id} type="button" onClick={() => navigate('scans')} className="w-full text-left px-4 py-2 hover:bg-[#ECF8F9]">{s.name}</button>
                  ))}
                </div>
              )}
            </div>

            <button type="button" onClick={() => navigate('risks')} className={`px-3.5 py-3 hover:text-[#009EA6] ${page === 'risks' ? 'text-[#009EA6]' : ''}`}>Health Risks</button>
            <button type="button" onClick={() => navigate('habits')} className={`px-3.5 py-3 hover:text-[#009EA6] ${page === 'habits' ? 'text-[#009EA6]' : ''}`}>Unhealthy Habits</button>
            <button type="button" onClick={() => navigate('health-score')} className={`px-3.5 py-3 hover:text-[#009EA6] flex items-center gap-1.5 ${page === 'health-score' ? 'text-[#009EA6]' : ''}`}>
              Health Score <span className="bg-[#F57C00] text-white text-[9px] px-1.5 py-0.5 rounded-full">FREE</span>
            </button>
            <button type="button" onClick={() => navigate('corporate')} className={`px-3.5 py-3 hover:text-[#009EA6] ${page === 'corporate' ? 'text-[#009EA6]' : ''}`}>Corporate &amp; TPA</button>
            <button type="button" onClick={() => navigate('contact')} className={`px-3.5 py-3 hover:text-[#009EA6] ${page === 'contact' ? 'text-[#009EA6]' : ''}`}>About &amp; Contact</button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex">
          <div className="w-72 bg-white h-full p-5 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#DCEAED]">
                <span className="font-extrabold text-[#0E2A47]">Vera Care Menu</span>
                <button type="button" onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5" /></button>
              </div>
              <div className="py-3 space-y-1 text-sm font-bold text-[#0E2A47]">
                {[
                  ['Home', 'home'],
                  ['All Health Packages', 'packages'],
                  ['Popular Tests A–Z', 'tests'],
                  ['Scans, ECG, TMT & PFT', 'scans'],
                  ['Tests by Health Risks', 'risks'],
                  ['Tests by Unhealthy Habits', 'habits'],
                  ['Health Score Quiz (FREE)', 'health-score'],
                  ['Corporate & TPA', 'corporate'],
                  ['About & Contact', 'contact']
                ].map(([label, target]) => (
                  <button key={target} type="button" onClick={() => navigate(target)} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#ECF8F9]">
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <a href={`tel:${BRAND.phoneRaw}`} className="py-3 bg-[#009EA6] text-white text-center font-bold text-xs rounded-xl">
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-1">{renderPage()}</main>

      {/* Healthians-Style Deep Navy SEO Footer */}
      <footer className="bg-[#0E2A47] text-slate-300 pt-12 pb-8 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10 text-xs">
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-base">{BRAND.name}</h4>
            <p className="text-slate-400 leading-relaxed">{BRAND.address}</p>
            <p className="text-teal-300 font-semibold">{BRAND.hoursWeekday} | {BRAND.hoursSunday}</p>
            <p className="text-white font-bold">{BRAND.phoneDisplay} • {BRAND.email}</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider">Quick Links</h4>
            {[['Home', 'home'], ['Full Body Packages', 'packages'], ['Popular Tests A–Z', 'tests'], ['Scans & Cardiology', 'scans'], ['Health Score Quiz', 'health-score'], ['Corporate & TPA', 'corporate'], ['About & Contact', 'contact']].map(([l, p]) => (
              <button key={p} type="button" onClick={() => navigate(p)} className="block hover:text-white">{l}</button>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider">Popular Health Risks</h4>
            <div className="flex flex-wrap gap-1.5">
              {HEALTH_RISKS.slice(0, 10).map((r) => (
                <button key={r.id} type="button" onClick={() => navigate('risks', { riskId: r.id })} className="px-2 py-1 bg-white/5 hover:bg-white/15 rounded-md">
                  {r.name}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider">PCMC Home Collection</h4>
            <div className="flex flex-wrap gap-1.5">
              {LOCALITIES.map((loc) => (
                <span key={loc} className="px-2.5 py-1 bg-white/5 rounded-md">{loc}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
          <p>© 2026 Vera Care Diagnostics, Ravet, Pune. All rights reserved.</p>
          <p>Women-Owned • 5.0★ Google Rated • Free Parking • GPay Accepted</p>
        </div>
      </footer>

      {/* Floating Bottom-Right "Talk to our Health Expert in 10 Minutes" Button & Drawer */}
      <div className="fixed bottom-5 right-5 z-40">
        {expertDrawerOpen ? (
          <div className="w-80 sm:w-96 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setExpertDrawerOpen(false)}
              className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#0E2A47] text-white flex items-center justify-center shadow-md z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <CallbackFormBox compact />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setExpertDrawerOpen(true)}
            className="bg-[#F57C00] hover:bg-[#FF6B00] text-white px-4 py-3 rounded-full shadow-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition"
          >
            <Phone className="w-4 h-4" />
            <span>Talk to Health Expert (10 Mins)</span>
          </button>
        )}
      </div>

      {/* Blog Reader Modal */}
      {activeBlog && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start gap-3">
              <div>
                <span className="text-xs font-bold text-[#00868D]">{activeBlog.tag} • {activeBlog.readTime}</span>
                <h3 className="text-lg font-extrabold text-[#0E2A47] mt-1">{activeBlog.title}</h3>
              </div>
              <button type="button" onClick={() => setActiveBlog(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{activeBlog.content}</p>
            <button type="button" onClick={() => { setActiveBlog(null); navigate('packages'); }} className="w-full py-2.5 bg-[#009EA6] text-white font-bold text-xs rounded-xl">
              Explore Related Health Packages
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer, Rx Modal & Toast */}
      <CartDrawer />
      <RxModal />

      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#0E2A47] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}