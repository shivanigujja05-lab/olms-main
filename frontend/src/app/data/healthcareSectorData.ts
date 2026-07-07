// ─── Healthcare & Medical Sector Hierarchical Data ───────────────────────────
// Structure: Healthcare → Domain → Job Role → Career Level → SMART suggestions

// ─── Domain → Job Roles Map ──────────────────────────────────────────────────
export const HC_DOMAIN_ROLE_MAP: Record<string, string[]> = {
  // Clinical Services
  'Medicine':                 ['MBBS Doctor', 'Resident Doctor', 'General Physician', 'Consultant', 'Specialist Doctor', 'Surgeon'],
  'Nursing':                  ['Staff Nurse', 'Registered Nurse', 'Nursing Officer', 'ICU Nurse', 'Senior Nurse'],
  'Pharmacy':                 ['Pharmacist', 'Clinical Pharmacist', 'Pharmacy Manager'],
  'Physiotherapy':            ['Physiotherapist'],
  'Dental Services':          ['MBBS Doctor', 'Specialist Doctor', 'Consultant'],
  'Radiology & Imaging':      ['Radiologist', 'Radiographer'],
  'Laboratory Sciences':      ['Lab Technician', 'Medical Laboratory Scientist'],
  'Emergency & Trauma Care':  ['MBBS Doctor', 'Resident Doctor', 'Staff Nurse'],

  // Hospital Operations
  'Hospital Administration':  ['Hospital Administrator', 'Medical Superintendent', 'Healthcare Manager'],
  'Healthcare Management':    ['Healthcare Manager', 'Hospital Administrator'],
  'Medical Records Management': ['Medical Records Officer'],
  'Patient Relations':        ['Patient Coordinator'],
  'Quality & Accreditation':  ['Healthcare Manager'],
  'Healthcare Compliance':    ['Regulatory Affairs Specialist'],

  // Research & Development
  'Clinical Research':        ['Clinical Research Associate', 'Clinical Research Coordinator', 'Research Scientist'],
  'Medical Research':         ['Research Scientist', 'Clinical Research Coordinator'],
  'Biotechnology':            ['Research Scientist'],
  'Drug Development':         ['Research Scientist', 'Regulatory Affairs Specialist'],
  'Regulatory Affairs':       ['Regulatory Affairs Specialist'],

  // Public Health
  'Community Healthcare':     ['MBBS Doctor', 'Staff Nurse', 'Patient Coordinator'],
  'Epidemiology':             ['Research Scientist'],
  'Public Health Programs':   ['Healthcare Manager', 'Research Scientist'],
  'Health Education':         ['Patient Coordinator'],

  // Allied Healthcare
  'Nutrition & Dietetics':    ['Dietician'],
  'Occupational Therapy':     ['Occupational Therapist'],
  'Speech Therapy':           ['Occupational Therapist'],
  'Medical Equipment Technology': ['Biomedical Engineer'],
  'Biomedical Engineering':   ['Biomedical Engineer'],
};

export const HC_DOMAINS: string[] = Object.keys(HC_DOMAIN_ROLE_MAP);

export const HC_LEVELS: string[] = [
  'Entry Level',
  'Mid Level',
  'Senior Level',
  'Leadership Level',
  'Executive Level',
];

/** All unique job roles */
export const HC_ALL_JOB_ROLES: string[] = [
  'MBBS Doctor',
  'Resident Doctor',
  'General Physician',
  'Consultant',
  'Specialist Doctor',
  'Surgeon',
  'Staff Nurse',
  'Registered Nurse',
  'Nursing Officer',
  'ICU Nurse',
  'Senior Nurse',
  'Pharmacist',
  'Clinical Pharmacist',
  'Pharmacy Manager',
  'Radiologist',
  'Radiographer',
  'Lab Technician',
  'Medical Laboratory Scientist',
  'Hospital Administrator',
  'Medical Superintendent',
  'Healthcare Manager',
  'Patient Coordinator',
  'Medical Records Officer',
  'Clinical Research Associate',
  'Clinical Research Coordinator',
  'Research Scientist',
  'Regulatory Affairs Specialist',
  'Physiotherapist',
  'Occupational Therapist',
  'Dietician',
  'Biomedical Engineer',
];

// ─── Domain group labels (for display) ───────────────────────────────────────
export const HC_DOMAIN_GROUPS: Record<string, string[]> = {
  'Clinical Services':      ['Medicine', 'Nursing', 'Pharmacy', 'Physiotherapy', 'Dental Services', 'Radiology & Imaging', 'Laboratory Sciences', 'Emergency & Trauma Care'],
  'Hospital Operations':    ['Hospital Administration', 'Healthcare Management', 'Medical Records Management', 'Patient Relations', 'Quality & Accreditation', 'Healthcare Compliance'],
  'Research & Development': ['Clinical Research', 'Medical Research', 'Biotechnology', 'Drug Development', 'Regulatory Affairs'],
  'Public Health':          ['Community Healthcare', 'Epidemiology', 'Public Health Programs', 'Health Education'],
  'Allied Healthcare':      ['Nutrition & Dietetics', 'Occupational Therapy', 'Speech Therapy', 'Medical Equipment Technology', 'Biomedical Engineering'],
};

// ─── Domain visual metadata ───────────────────────────────────────────────────
export const HC_DOMAIN_META: Record<string, { icon: string; accent: string; light: string; group: string }> = {
  'Medicine':                   { icon: '🩺', accent: '#0D9488', light: '#F0FDFA', group: 'Clinical Services' },
  'Nursing':                    { icon: '💉', accent: '#059669', light: '#ECFDF5', group: 'Clinical Services' },
  'Pharmacy':                   { icon: '💊', accent: '#0891B2', light: '#ECFEFF', group: 'Clinical Services' },
  'Physiotherapy':              { icon: '🦴', accent: '#7C3AED', light: '#F5F3FF', group: 'Clinical Services' },
  'Dental Services':            { icon: '🦷', accent: '#2563EB', light: '#EFF6FF', group: 'Clinical Services' },
  'Radiology & Imaging':        { icon: '🔬', accent: '#6D28D9', light: '#EDE9FE', group: 'Clinical Services' },
  'Laboratory Sciences':        { icon: '🧪', accent: '#0369A1', light: '#E0F2FE', group: 'Clinical Services' },
  'Emergency & Trauma Care':    { icon: '🚨', accent: '#DC2626', light: '#FEF2F2', group: 'Clinical Services' },

  'Hospital Administration':    { icon: '🏥', accent: '#1D4ED8', light: '#EFF6FF', group: 'Hospital Operations' },
  'Healthcare Management':      { icon: '📋', accent: '#1E40AF', light: '#EFF6FF', group: 'Hospital Operations' },
  'Medical Records Management': { icon: '🗂️', accent: '#475569', light: '#F8FAFC', group: 'Hospital Operations' },
  'Patient Relations':          { icon: '🤝', accent: '#0369A1', light: '#E0F2FE', group: 'Hospital Operations' },
  'Quality & Accreditation':    { icon: '✅', accent: '#15803D', light: '#F0FDF4', group: 'Hospital Operations' },
  'Healthcare Compliance':      { icon: '⚖️', accent: '#92400E', light: '#FFFBEB', group: 'Hospital Operations' },

  'Clinical Research':          { icon: '🔭', accent: '#7C3AED', light: '#F5F3FF', group: 'Research & Development' },
  'Medical Research':           { icon: '🧬', accent: '#6D28D9', light: '#EDE9FE', group: 'Research & Development' },
  'Biotechnology':              { icon: '🧫', accent: '#A21CAF', light: '#FDF4FF', group: 'Research & Development' },
  'Drug Development':           { icon: '💉', accent: '#7C2D12', light: '#FFF7ED', group: 'Research & Development' },
  'Regulatory Affairs':         { icon: '📜', accent: '#1F2937', light: '#F9FAFB', group: 'Research & Development' },

  'Community Healthcare':       { icon: '🌍', accent: '#16A34A', light: '#F0FDF4', group: 'Public Health' },
  'Epidemiology':               { icon: '📊', accent: '#0891B2', light: '#ECFEFF', group: 'Public Health' },
  'Public Health Programs':     { icon: '🏛️', accent: '#1D4ED8', light: '#EFF6FF', group: 'Public Health' },
  'Health Education':           { icon: '📚', accent: '#059669', light: '#ECFDF5', group: 'Public Health' },

  'Nutrition & Dietetics':      { icon: '🥗', accent: '#16A34A', light: '#F0FDF4', group: 'Allied Healthcare' },
  'Occupational Therapy':       { icon: '🖐️', accent: '#D97706', light: '#FFFBEB', group: 'Allied Healthcare' },
  'Speech Therapy':             { icon: '🗣️', accent: '#DB2777', light: '#FDF2F8', group: 'Allied Healthcare' },
  'Medical Equipment Technology': { icon: '⚙️', accent: '#374151', light: '#F9FAFB', group: 'Allied Healthcare' },
  'Biomedical Engineering':     { icon: '🔩', accent: '#0369A1', light: '#E0F2FE', group: 'Allied Healthcare' },
};

export const HC_LEVEL_META: Record<string, { color: string; bg: string; border: string; dot: string }> = {
  'Entry Level':      { color: '#059669', bg: '#ECFDF5', border: '#6EE7B7', dot: '#10B981' },
  'Mid Level':        { color: '#0891B2', bg: '#ECFEFF', border: '#67E8F9', dot: '#06B6D4' },
  'Senior Level':     { color: '#7C3AED', bg: '#F5F3FF', border: '#C4B5FD', dot: '#8B5CF6' },
  'Leadership Level': { color: '#B45309', bg: '#FFFBEB', border: '#FCD34D', dot: '#F59E0B' },
  'Executive Level':  { color: '#DC2626', bg: '#FEF2F2', border: '#FCA5A5', dot: '#EF4444' },
};

// ─── SMART Content Engine ─────────────────────────────────────────────────────
// Returns auto-suggested content sections based on domain + role + level
export interface SmartContent {
  responsibilities: string[];
  requiredSkills: string[];
  qualifications: string[];
  termsConditions: string[];
  complianceClauses: string[];
  benefits: string[];
}

// Fallback suggestions per role
const ROLE_SMART_BASE: Record<string, Partial<SmartContent>> = {
  'MBBS Doctor': {
    responsibilities: [
      'Conduct patient consultations, examinations, and diagnoses',
      'Prescribe medications and treatment plans in accordance with clinical protocols',
      'Maintain accurate medical records and patient documentation (EMR/HIS)',
      'Collaborate with nursing staff, specialists, and allied health professionals',
      'Participate in ward rounds, case discussions, and multi-disciplinary team (MDT) meetings',
      'Adhere to clinical guidelines, SOPs, and evidence-based medicine practices',
      'Respond to emergency cases and Code Blue situations as required',
    ],
    requiredSkills: [
      'Clinical diagnosis and patient assessment', 'Prescription management',
      'EMR/HIS system proficiency', 'Clinical communication (patient & team)',
      'Emergency response and ACLS/BLS certification', 'Medical ethics and patient confidentiality',
    ],
    qualifications: [
      'MBBS from a recognized medical institution', 'Valid registration with State Medical Council / National Medical Commission',
      'Completion of internship (1 year)', 'ACLS/BLS certification preferred',
    ],
    complianceClauses: [
      'Employee must maintain valid registration with the Medical Council of India (MCI/NMC) at all times',
      'Subject to Clinical Establishment Act, 2010 and applicable state regulations',
      'Compliance with NABH Standards and Hospital Infection Control Protocols mandatory',
      'Medical records confidentiality per DPDP Act 2023 and hospital policy',
      'Any research or publication requires prior institutional approval and ethics committee clearance',
    ],
    benefits: [
      'Professional indemnity insurance (malpractice cover)', 'CME/CPD conference attendance allowance',
      'Group health insurance (employee + family)', 'Provident Fund (PF) and Gratuity',
      'On-call allowance and night duty incentives', 'Hospital accommodation (if applicable)',
    ],
  },

  'Resident Doctor': {
    responsibilities: [
      'Assist senior consultants and surgeons in patient care and clinical procedures',
      'Conduct daily ward rounds and document patient progress notes',
      'Perform clinical procedures under supervision (IV lines, dressings, minor procedures)',
      'Respond to emergency calls and stabilize patients in critical conditions',
      'Present cases in academic rounds and departmental teaching sessions',
      'Maintain duty rosters and ensure seamless handover between shifts',
    ],
    requiredSkills: [
      'Clinical assessment and history taking', 'Basic procedural skills (IV cannulation, NG tube, etc.)',
      'Emergency triage', 'Patient documentation', 'Team coordination', 'BLS/ACLS certification',
    ],
    qualifications: [
      'MBBS from a recognized institution', 'Completion of compulsory rotating internship',
      'Valid MCI/NMC registration', 'PG Entrance qualification (if pursuing specialization)',
    ],
    complianceClauses: [
      'Duty hours to comply with Medical Council guidelines (max 48 hrs/week on duty)',
      'Supervised practice only — no independent clinical decision-making without senior oversight',
      'NABH patient safety protocols mandatory', 'Reporting of adverse events and near-misses compulsory',
    ],
    benefits: [
      'Stipend as per institutional norms', 'Accommodation in hospital campus',
      'Group health insurance', 'PG seat sponsorship consideration based on performance',
      'Access to medical library and research databases',
    ],
  },

  'Staff Nurse': {
    responsibilities: [
      'Administer medications, injections, and IV fluids as per physician orders',
      'Monitor and record patient vital signs, intake/output, and clinical progress',
      'Prepare patients for diagnostic procedures, surgeries, and clinical interventions',
      'Maintain aseptic technique and infection control protocols at all times',
      'Provide patient and family education on treatment, medications, and discharge planning',
      'Document nursing care plans and patient records in the EMR system',
      'Collaborate with the interdisciplinary care team for holistic patient management',
      'Respond to emergency situations and cardiac/respiratory arrests per hospital protocol',
    ],
    requiredSkills: [
      'Clinical nursing skills (vital monitoring, IV therapy, wound care)', 'Medication administration',
      'EMR/nursing documentation', 'Infection control & hand hygiene', 'Patient safety protocols',
      'Communication with patients, families, and medical team', 'BLS certification',
    ],
    qualifications: [
      'BSc Nursing / GNM / Post Basic BSc Nursing from a recognized institution',
      'Valid registration with State Nursing Council / Indian Nursing Council',
      'BLS certification (ACLS preferred for ICU/Emergency)',
      'Hospital-specific orientation and competency assessment',
    ],
    complianceClauses: [
      'Nursing practice to comply with Indian Nursing Council (INC) Act and guidelines',
      'Strict adherence to NABH Nursing Standards and Nursing Process documentation',
      'Medication administration only with valid physician orders — no self-prescribing',
      'Patient confidentiality and DPDP Act 2023 compliance mandatory',
      'Mandatory reporting of medication errors, patient falls, and adverse events',
    ],
    benefits: [
      'Uniform allowance and footwear allowance', 'Group health insurance (employee + 2 dependents)',
      'PF and Gratuity as per statutory norms', 'Night duty and holiday allowances',
      'Annual competency training and CPD support', 'Canteen subsidy and transportation facility',
    ],
  },

  'Pharmacist': {
    responsibilities: [
      'Dispense medications accurately as per valid prescriptions and hospital formulary',
      'Review prescriptions for dosage, drug interactions, and contraindications',
      'Maintain drug inventory, expiry management, and cold-chain compliance',
      'Counsel patients on medication usage, side effects, and storage',
      'Coordinate with physicians for therapeutic drug monitoring and substitutions',
      'Ensure compliance with CDSCO, Drugs & Cosmetics Act, and hospital pharmacy policies',
      'Maintain narcotic/controlled substance register and schedule H/H1 drug records',
    ],
    requiredSkills: [
      'Drug dispensing and compounding', 'Pharmacovigilance', 'Drug interaction screening',
      'Inventory & supply chain management', 'Patient counseling', 'Pharmacy software proficiency',
      'Knowledge of Drugs & Cosmetics Act and CDSCO regulations',
    ],
    qualifications: [
      'B.Pharm / M.Pharm from a recognized institution',
      'Valid Pharmacist registration with State Pharmacy Council',
      'M.Pharm or Pharm.D preferred for Clinical Pharmacist roles',
    ],
    complianceClauses: [
      'Pharmacy practice to adhere to the Pharmacy Act 1948 and Drugs & Cosmetics Act 1940',
      'Narcotic drug registers to be maintained per NDPS Act 1985 requirements',
      'No dispensing without valid prescription — Schedule H/H1/X drugs require mandatory documentation',
      'Adverse Drug Reaction (ADR) reporting to PvPI (Pharmacovigilance Programme of India) mandatory',
    ],
    benefits: [
      'Group health insurance', 'PF and Gratuity', 'Annual professional development budget',
      'Uniform and equipment allowance', 'Shift allowance for round-the-clock pharmacy operations',
    ],
  },

  'Clinical Research Associate': {
    responsibilities: [
      'Monitor clinical trial sites to ensure protocol compliance and GCP adherence',
      'Review and verify source documents, case report forms (CRFs), and investigational data',
      'Conduct site initiation visits (SIV), monitoring visits (MV), and close-out visits (COV)',
      'Identify and follow up on protocol deviations, adverse events, and SAEs',
      'Liaise with Principal Investigators, IRBs, and regulatory bodies',
      'Maintain study-specific files and essential documents per ICH E6 (R2)',
      'Prepare monitoring reports and site status updates for study management',
    ],
    requiredSkills: [
      'GCP (ICH E6 R2) knowledge', 'Clinical trial monitoring', 'Source data verification (SDV)',
      'CRF/eCRF review', 'Regulatory submissions', 'Protocol review and understanding',
      'Communication with investigators and sites', 'MS Office and CTMS proficiency',
    ],
    qualifications: [
      'MBBS / BPharm / BSc Life Sciences or related field',
      'Certification in GCP (ICH/WHO)', 'Prior internship or training in clinical research preferred',
    ],
    complianceClauses: [
      'Strict compliance with ICH E6 (R2) Good Clinical Practice guidelines mandatory',
      'All study activities subject to CDSCO New Drugs and Clinical Trials Rules 2019',
      'Data privacy to comply with 21 CFR Part 11 / EU GDPR (for international studies)',
      'Mandatory reporting of serious adverse events (SAEs) within 24 hours to sponsor',
      'Confidentiality of investigational product and trial data per NDA/CDA agreement',
    ],
    benefits: [
      'Travel reimbursement for site visits (business class for international travel)',
      'GCP certification and training support', 'Group health insurance',
      'Performance-linked bonuses', 'Remote work flexibility for non-site-visit days',
    ],
  },

  'Hospital Administrator': {
    responsibilities: [
      'Oversee daily hospital operations including clinical, administrative, and support services',
      'Develop and implement hospital policies, SOPs, and quality frameworks (NABH/JCI)',
      'Manage department heads, clinical staff, and administrative personnel',
      'Drive operational efficiency, patient throughput, and bed occupancy optimization',
      'Coordinate with finance for budgeting, billing, and revenue cycle management',
      'Lead accreditation and compliance activities with NABH, NABL, and regulatory bodies',
      'Implement patient safety initiatives and risk management programs',
    ],
    requiredSkills: [
      'Hospital operations management', 'Healthcare administration', 'NABH/JCI accreditation',
      'Financial management and budgeting', 'HR and workforce planning', 'Quality management systems',
      'Healthcare laws and compliance', 'Stakeholder management',
    ],
    qualifications: [
      'MHA (Master of Hospital Administration) / MBA Healthcare / MD Hospital Administration',
      'NABH empanelled assessor qualification preferred',
      '5+ years of hospital administration experience (for senior roles)',
    ],
    complianceClauses: [
      'Hospital operations subject to Clinical Establishments (Registration and Regulation) Act 2010',
      'NABH Standards and National Patient Safety Goals compliance mandatory',
      'Waste management per Bio-Medical Waste Management Rules 2016',
      'Workforce compliance with Minimum Wages Act, ESI, PF, and labor laws',
      'Data security and patient privacy per DPDP Act 2023',
    ],
    benefits: [
      'Executive health insurance (family floater ₹15L+)', 'Performance bonus (15–30%)',
      'Leadership development and executive MBA sponsorship consideration',
      'Company vehicle / transport allowance', 'PF, Gratuity, and NPS (National Pension Scheme)',
      'Club membership and wellness allowance',
    ],
  },

  'Biomedical Engineer': {
    responsibilities: [
      'Maintain, calibrate, and repair all biomedical equipment (ventilators, monitors, defibrillators, imaging systems)',
      'Conduct planned preventive maintenance (PPM) schedules for all medical devices',
      'Evaluate and recommend new medical equipment acquisitions and technology upgrades',
      'Liaise with vendors, AMC partners, and CDSCO for equipment validation and regulatory compliance',
      'Train clinical and nursing staff on proper equipment usage and safety protocols',
      'Maintain equipment logs, maintenance records, and incident reports',
      'Ensure radiation safety and AERB compliance for imaging equipment',
    ],
    requiredSkills: [
      'Medical device maintenance and troubleshooting', 'Equipment calibration and validation',
      'Knowledge of CDSCO MDR 2017 and international standards (IEC 60601)',
      'Radiation safety and AERB compliance', 'Vendor and AMC management',
      'HIS integration for connected medical devices',
    ],
    qualifications: [
      'B.E./B.Tech in Biomedical Engineering or related field',
      'CBET (Certified Biomedical Equipment Technician) certification preferred',
      'Radiation safety officer certification (for imaging departments)',
    ],
    complianceClauses: [
      'Equipment standards to comply with CDSCO Medical Devices Rules 2017',
      'Radiation safety per AERB (Atomic Energy Regulatory Board) regulations',
      'IEC 60601 standards for electrical safety of medical devices mandatory',
      'All equipment maintenance records to be audit-ready for NABH/JCI inspections',
    ],
    benefits: [
      'Group health insurance', 'Technical training and certification budget',
      'PF and Gratuity', 'Tool and equipment allowance',
      'On-call allowance for emergency equipment breakdown support',
    ],
  },

  'Radiologist': {
    responsibilities: [
      'Interpret and report diagnostic imaging studies (X-ray, CT, MRI, Ultrasound, PET-CT)',
      'Provide real-time consultation and teleradiology reporting for emergency cases',
      'Perform image-guided interventional procedures under imaging guidance',
      'Ensure image quality, protocol optimization, and equipment calibration',
      'Collaborate with clinicians to guide differential diagnosis and treatment planning',
      'Oversee radiation safety and AERB compliance within the imaging department',
      'Mentor radiology residents and radiographers in clinical practice',
    ],
    requiredSkills: [
      'Radiology interpretation (X-ray, CT, MRI, USG)', 'PACS/RIS systems',
      'Interventional radiology techniques', 'Radiation safety and AERB regulations',
      'Teleradiology platforms', 'Clinical communication and report writing',
    ],
    qualifications: [
      'MBBS + MD/DNB Radiology / DMRD from a recognized institution',
      'Valid MCI/NMC registration', 'Fellowship in subspecialty radiology preferred',
      'AERB radiation user license',
    ],
    complianceClauses: [
      'Radiation safety and AERB (Atomic Energy Regulatory Board) compliance mandatory',
      'PC-PNDT Act compliance for all ultrasound examinations',
      'Reporting turnaround time (TAT) to comply with departmental KPIs',
      'Teleradiology practice subject to Telemedicine Practice Guidelines (MCI 2020)',
    ],
    benefits: [
      'Professional indemnity and malpractice insurance', 'CME conference attendance',
      'Group health insurance (family floater)', 'Performance-based reading volume incentive',
      'Teleradiology assignment flexibility', 'PF and Gratuity',
    ],
  },

  'Dietician': {
    responsibilities: [
      'Conduct nutritional assessments and develop individualized diet plans for patients',
      'Provide medical nutrition therapy (MNT) for diabetes, renal disease, oncology, and GI disorders',
      'Monitor nutritional status, anthropometric measurements, and lab values',
      'Educate patients and families on therapeutic diets, portion control, and lifestyle modification',
      'Collaborate with the clinical team for enteral and parenteral nutrition management',
      'Participate in ICU nutritional support rounds and malnourishment screening',
      'Contribute to hospital food service quality and menu planning compliance',
    ],
    requiredSkills: [
      'Clinical nutrition assessment', 'Therapeutic diet planning (MNT)',
      'Enteral and parenteral nutrition', 'Nutritional counseling', 'Anthropometry',
      'Hospital dietary management software', 'Patient communication and education',
    ],
    qualifications: [
      'B.Sc / M.Sc Dietetics / Clinical Nutrition / Food & Nutrition',
      'RD (Registered Dietitian) credential from Indian Dietetic Association (IDA) preferred',
      'Internship in a clinical setting mandatory',
    ],
    complianceClauses: [
      'Diet prescriptions to be in line with FSSAI standards and hospital formulary',
      'Medical Nutrition Therapy to adhere to ADA and IDA clinical practice guidelines',
      'Patient nutritional data subject to DPDP Act 2023 confidentiality requirements',
    ],
    benefits: [
      'Group health insurance', 'PF and Gratuity', 'CME support',
      'Uniform allowance', 'Annual skills development budget',
    ],
  },
};

// Level modifiers — add level-specific content layers
const LEVEL_MODIFIERS: Record<string, { responsibilities?: string[]; benefits?: string[]; qualifications?: string[] }> = {
  'Entry Level': {
    responsibilities: ['Perform tasks under close supervision of senior staff', 'Attend mandatory orientation and department induction programs'],
    benefits: ['Mentorship program enrollment', 'Probation support and structured onboarding'],
    qualifications: ['Fresh graduates or candidates with up to 1 year of clinical/professional experience'],
  },
  'Mid Level': {
    responsibilities: ['Work independently on routine tasks with supervisory oversight for complex cases', 'Contribute to team training and knowledge sharing initiatives'],
    benefits: ['Mid-career upskilling support', 'Annual performance review with increment'],
    qualifications: ['2–5 years of relevant clinical/professional experience required'],
  },
  'Senior Level': {
    responsibilities: ['Lead clinical teams and mentor junior staff', 'Drive quality improvement initiatives and clinical audits', 'Act as a resource person for department training and protocol development'],
    benefits: ['Senior role allowance', 'CME/conference sponsorship (domestic + 1 international)', 'Research grant support'],
    qualifications: ['5–10 years of relevant experience', 'Post-graduate qualification preferred', 'Demonstrated leadership in clinical/departmental settings'],
  },
  'Leadership Level': {
    responsibilities: ['Manage department P&L, staffing, and operational KPIs', 'Lead accreditation drives and NABH/JCI preparation', 'Build strategic partnerships with government bodies and clinical networks'],
    benefits: ['Executive health insurance (family floater ₹20L+)', 'Leadership coaching program', 'Annual bonus 20–40% of CTC', 'Company car or transport policy'],
    qualifications: ['Post-graduate degree (MD/MHA/MBA Healthcare) mandatory', '10+ years of progressive experience', 'Prior department head or HOD role preferred'],
  },
  'Executive Level': {
    responsibilities: ['Define organizational healthcare strategy and long-term vision', 'Represent the organization to government, media, and industry bodies', 'Drive M&A, JV, and expansion decisions in the healthcare vertical'],
    benefits: ['Executive health insurance ₹50L+ (family)', 'ESOPs / equity participation', 'D&O insurance', 'Business class travel policy', 'Executive housing allowance or company accommodation', 'Unlimited PTO policy'],
    qualifications: ['Post-graduate degree + Executive MBA or equivalent', '15+ years of progressive leadership in healthcare', 'Board-level healthcare governance experience preferred'],
  },
};

/** SMART Content Engine — returns auto-suggested content for any domain+role+level */
export function getSmartContent(domain: string, role: string, level: string): SmartContent {
  const base = ROLE_SMART_BASE[role] ?? {};
  const modifier = LEVEL_MODIFIERS[level] ?? {};

  const domainMeta = HC_DOMAIN_META[domain];
  const groupName = domainMeta?.group ?? 'Healthcare';

  // Default fallbacks if role not explicitly defined
  const defaultContent: SmartContent = {
    responsibilities: [
      `Perform core ${role} duties within the ${domain} department`,
      'Maintain accurate records and documentation per hospital/organization standards',
      'Collaborate with interdisciplinary teams for integrated patient/client care',
      'Follow all applicable clinical protocols, SOPs, and compliance guidelines',
      'Participate in quality improvement, training, and departmental activities',
    ],
    requiredSkills: [
      `Core ${role} clinical/professional competencies`,
      'Communication and teamwork skills',
      'Healthcare documentation and HIS/EMR proficiency',
      'Patient safety awareness', 'Regulatory and compliance knowledge',
    ],
    qualifications: [
      `Relevant degree in ${groupName} or related discipline`,
      'Valid professional registration/licensure (if applicable)',
      'Compliance with institutional credentialing requirements',
    ],
    termsConditions: [
      `Designation: ${role}`,
      `Department: ${domain}`,
      `Career Level: ${level}`,
      'Work Mode: On-site (hospital / clinic)',
      'Notice Period: 30 days (negotiable based on role criticality)',
      'Shift Pattern: As per departmental roster (including nights/weekends if applicable)',
    ],
    complianceClauses: [
      'Clinical practice to comply with all applicable Indian healthcare regulations and hospital policies',
      'Patient data confidentiality per DPDP Act 2023 and institutional privacy policy',
      'NABH Standards compliance mandatory for all clinical and administrative roles',
      'Bio-Medical Waste Management Rules 2016 compliance for relevant roles',
      'Mandatory incident reporting and near-miss documentation per hospital safety policy',
    ],
    benefits: [
      'Group health insurance (employee + family)',
      'Provident Fund (PF) and Gratuity as per statutory norms',
      'Uniform and equipment allowance (where applicable)',
      'Annual leave: 12 earned leave + 12 casual/sick leave per year',
      'Professional development and CPD support',
    ],
  };

  return {
    responsibilities: [
      ...(base.responsibilities ?? defaultContent.responsibilities),
      ...(modifier.responsibilities ?? []),
    ],
    requiredSkills: base.requiredSkills ?? defaultContent.requiredSkills,
    qualifications: [
      ...(base.qualifications ?? defaultContent.qualifications),
      ...(modifier.qualifications ?? []),
    ],
    termsConditions: defaultContent.termsConditions,
    complianceClauses: base.complianceClauses ?? defaultContent.complianceClauses,
    benefits: [
      ...(base.benefits ?? defaultContent.benefits),
      ...(modifier.benefits ?? []),
    ],
  };
}
