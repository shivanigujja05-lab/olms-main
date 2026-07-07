import type { Template } from '../types/editor';
import { HC_DOMAIN_META, HC_DOMAIN_ROLE_MAP, HC_DOMAINS, HC_LEVELS, getSmartContent } from './healthcareSectorData';

const COMPANY_NAME = 'Uptoskills';
const COMPANY_EMAIL = 'healthcare.hr@uptoskills.in';

const ROLE_BY_DOMAIN: Record<string, string> = {
  'Medicine': 'MBBS Doctor',
  'Nursing': 'Staff Nurse',
  'Pharmacy': 'Pharmacist',
  'Physiotherapy': 'Physiotherapist',
  'Dental Services': 'Consultant',
  'Radiology & Imaging': 'Radiologist',
  'Laboratory Sciences': 'Lab Technician',
  'Emergency & Trauma Care': 'Resident Doctor',
  'Hospital Administration': 'Hospital Administrator',
  'Healthcare Management': 'Healthcare Manager',
  'Medical Records Management': 'Medical Records Officer',
  'Patient Relations': 'Patient Coordinator',
  'Quality & Accreditation': 'Healthcare Manager',
  'Healthcare Compliance': 'Regulatory Affairs Specialist',
  'Clinical Research': 'Clinical Research Associate',
  'Medical Research': 'Research Scientist',
  'Biotechnology': 'Research Scientist',
  'Drug Development': 'Research Scientist',
  'Regulatory Affairs': 'Regulatory Affairs Specialist',
  'Community Healthcare': 'MBBS Doctor',
  'Epidemiology': 'Research Scientist',
  'Public Health Programs': 'Healthcare Manager',
  'Health Education': 'Patient Coordinator',
  'Nutrition & Dietetics': 'Dietician',
  'Occupational Therapy': 'Occupational Therapist',
  'Speech Therapy': 'Occupational Therapist',
  'Medical Equipment Technology': 'Biomedical Engineer',
  'Biomedical Engineering': 'Biomedical Engineer',
};

const CANDIDATE_BY_DOMAIN: Record<string, string> = {
  'Medicine': 'Dr. Aditi Sharma',
  'Nursing': 'Ms. Sneha Pillai',
  'Pharmacy': 'Mr. Karan Deshmukh',
  'Physiotherapy': 'Ms. Riya Menon',
  'Dental Services': 'Dr. Arjun Rao',
  'Radiology & Imaging': 'Dr. Meera Nair',
  'Laboratory Sciences': 'Ms. Ananya Joshi',
  'Emergency & Trauma Care': 'Dr. Vikram Iyer',
  'Hospital Administration': 'Mr. Rahul Kapoor',
  'Healthcare Management': 'Ms. Priyanka Nair',
  'Medical Records Management': 'Mr. Sandeep Verma',
  'Patient Relations': 'Ms. Kavya Reddy',
  'Quality & Accreditation': 'Mr. Aditya Menon',
  'Healthcare Compliance': 'Ms. Sneha Rao',
  'Clinical Research': 'Mr. Rohit Joshi',
  'Medical Research': 'Dr. Sonia Arora',
  'Biotechnology': 'Ms. Isha Patel',
  'Drug Development': 'Mr. Naveen Bhat',
  'Regulatory Affairs': 'Ms. Nisha Kulkarni',
  'Community Healthcare': 'Ms. Shalini Das',
  'Epidemiology': 'Dr. Arjun Menon',
  'Public Health Programs': 'Ms. Priya Menon',
  'Health Education': 'Mr. Amit Sethi',
  'Nutrition & Dietetics': 'Ms. Kavita Singh',
  'Occupational Therapy': 'Ms. Ritu Nair',
  'Speech Therapy': 'Mr. Dev Kapoor',
  'Medical Equipment Technology': 'Ms. Asha Rao',
  'Biomedical Engineering': 'Mr. Nikhil Sharma',
};

const GROUP_SETTINGS: Record<string, { city: string; workMode: string; hirer: string; hirerTitle: string; campus: string; focus: string }> = {
  'Clinical Services': {
    city: 'Hyderabad 500033',
    workMode: 'Hospital-based rotating shifts',
    hirer: 'Dr. Arvind Nair',
    hirerTitle: 'Clinical Hiring Lead, Uptoskills',
    campus: 'Clinical Care Campus',
    focus: 'patient care',
  },
  'Hospital Operations': {
    city: 'Chennai 600040',
    workMode: 'Day shift with on-call support',
    hirer: 'Mr. Rohan Mehta',
    hirerTitle: 'Operations Hiring Lead, Uptoskills',
    campus: 'Operations Hub',
    focus: 'hospital operations',
  },
  'Research & Development': {
    city: 'Bengaluru 560045',
    workMode: 'Hybrid research campus schedule',
    hirer: 'Dr. Sonia Arora',
    hirerTitle: 'Research Hiring Lead, Uptoskills',
    campus: 'Research Center',
    focus: 'research excellence',
  },
  'Public Health': {
    city: 'Delhi 110001',
    workMode: 'Hybrid field and office schedule',
    hirer: 'Ms. Priya Menon',
    hirerTitle: 'Public Health Hiring Lead, Uptoskills',
    campus: 'Public Health Office',
    focus: 'community health impact',
  },
  'Allied Healthcare': {
    city: 'Pune 411014',
    workMode: 'Day shift outpatient schedule',
    hirer: 'Mr. Nikhil Sharma',
    hirerTitle: 'Allied Care Hiring Lead, Uptoskills',
    campus: 'Allied Care Center',
    focus: 'rehabilitation and support',
  },
};

const SALARY_BY_LEVEL: Record<string, string> = {
  'Entry Level': '₹4,80,000 per annum',
  'Mid Level': '₹9,60,000 per annum',
  'Senior Level': '₹18,00,000 per annum',
  'Leadership Level': '₹28,00,000 per annum',
  'Executive Level': '₹42,00,000 per annum',
};

const JOINING_DATES = ['July 1, 2026', 'July 5, 2026', 'July 8, 2026', 'July 10, 2026', 'July 15, 2026'];
const ACCEPTANCE_DATES = ['June 20, 2026', 'June 22, 2026', 'June 25, 2026', 'June 28, 2026', 'July 1, 2026'];

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function joinPreview(values: string[], count: number): string {
  return values.slice(0, count).join(' · ');
}

function buildTemplate(domain: string, index: number): Template {
  const meta = HC_DOMAIN_META[domain];
  const group = meta.group;
  const groupSettings = GROUP_SETTINGS[group];
  const role = ROLE_BY_DOMAIN[domain] ?? HC_DOMAIN_ROLE_MAP[domain]?.[0] ?? 'Healthcare Professional';
  const level = HC_LEVELS[index % HC_LEVELS.length];
  const smart = getSmartContent(domain, role, level);
  const candidate = CANDIDATE_BY_DOMAIN[domain] ?? `Uptoskills ${role}`;
  const title = `Offer of Employment — ${role}${level === 'Entry Level' ? '' : ` (${level})`}`;
  const bodySummary = joinPreview(smart.requiredSkills, 3);
  const benefitsSummary = joinPreview(smart.benefits, 4);
  const complianceSummary = joinPreview(smart.complianceClauses, 2);
  const joiningDate = JOINING_DATES[index % JOINING_DATES.length];
  const acceptanceDate = ACCEPTANCE_DATES[index % ACCEPTANCE_DATES.length];
  const annualCtc = SALARY_BY_LEVEL[level];

  return {
    id: `hc-${slugify(domain)}-${slugify(role)}-${slugify(level)}`,
    name: `HC · ${domain}`,
    category: 'Letter',
    style: ['Modern', 'Professional'],
    description: `${meta.icon} Uptoskills offer letter for ${level} ${role} roles in ${domain}.`,
    accentColor: meta.accent,
    domain,
    jobRole: role,
    elements: [
      { id: 'bg', type: 'rect', x: 0, y: 0, width: 794, height: 1123, fill: meta.light, zIndex: 0 },
      { id: 'hdr', type: 'rect', x: 0, y: 0, width: 794, height: 148, fill: meta.accent, zIndex: 1 },
      { id: 'hdr-bar', type: 'rect', x: 0, y: 148, width: 794, height: 4, fill: meta.accent, zIndex: 2 },
      { id: 'logo', type: 'image', x: 36, y: 30, width: 68, height: 68, isPlaceholder: true, fill: 'rgba(255,255,255,0.18)', borderRadius: 12, zIndex: 5 },
      { id: 'co', type: 'text', x: 122, y: 40, width: 460, height: 28, content: COMPANY_NAME, fontSize: 19, fontWeight: '700', color: '#FFFFFF', fontFamily: 'Inter', zIndex: 5 },
      { id: 'co-tag', type: 'text', x: 122, y: 74, width: 440, height: 18, content: `${meta.group} · ${meta.icon} ${domain}`, fontSize: 10, color: '#E0F2FE', fontFamily: 'Inter', zIndex: 5 },
      { id: 'badge', type: 'rect', x: 626, y: 34, width: 128, height: 24, fill: '#FFFFFF', borderRadius: 12, zIndex: 4 },
      { id: 'badge-t', type: 'text', x: 626, y: 41, width: 128, height: 12, content: `${meta.icon} ${level}`, fontSize: 9, fontWeight: '700', color: meta.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'date', type: 'text', x: 40, y: 184, width: 200, height: 18, content: 'June 30, 2026', fontSize: 11, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'rname', type: 'text', x: 40, y: 214, width: 440, height: 26, content: candidate, fontSize: 16, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'raddr', type: 'text', x: 40, y: 242, width: 440, height: 18, content: `${groupSettings.campus}, ${groupSettings.city}`, fontSize: 11, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'div', type: 'line', x: 40, y: 276, width: 714, height: 1, stroke: '#E5E7EB', strokeWidth: 1, zIndex: 3 },
      { id: 'title', type: 'text', x: 40, y: 294, width: 714, height: 30, content: title, fontSize: 18, fontWeight: '700', color: '#111827', fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'pos-bg', type: 'rect', x: 177, y: 334, width: 440, height: 28, fill: '#FFFFFF', borderRadius: 14, zIndex: 3 },
      { id: 'pos-t', type: 'text', x: 177, y: 342, width: 440, height: 14, content: `${meta.icon} ${domain} · ${role} · ${level}`, fontSize: 10, fontWeight: '600', color: meta.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'dear', type: 'text', x: 40, y: 382, width: 500, height: 20, content: `Dear ${candidate.replace(/^(Dr\.|Mr\.|Ms\.)\s+/, '').split(' ')[0]},`, fontSize: 12, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'body', type: 'text', x: 40, y: 414, width: 714, height: 62, content: `Uptoskills is pleased to offer you the position of ${role} in our ${domain} team. Your background in ${bodySummary} and your commitment to ${groupSettings.focus} make you a strong fit for our ${group.toLowerCase()} function.`, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'th', type: 'text', x: 40, y: 494, width: 300, height: 22, content: 'Employment Terms', fontSize: 13, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tbar', type: 'rect', x: 40, y: 520, width: 36, height: 3, fill: meta.accent, zIndex: 3 },
      { id: 'tl1', type: 'text', x: 40, y: 536, width: 190, height: 18, content: 'Designation:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv1', type: 'text', x: 250, y: 536, width: 504, height: 18, content: `${role} (${level})`, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl2', type: 'text', x: 40, y: 562, width: 190, height: 18, content: 'Department:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv2', type: 'text', x: 250, y: 562, width: 504, height: 18, content: domain, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl3', type: 'text', x: 40, y: 588, width: 190, height: 18, content: 'Joining Date:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv3', type: 'text', x: 250, y: 588, width: 504, height: 18, content: joiningDate, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl4', type: 'text', x: 40, y: 614, width: 190, height: 18, content: 'Annual CTC:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv4', type: 'text', x: 250, y: 614, width: 504, height: 18, content: annualCtc, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl5', type: 'text', x: 40, y: 640, width: 190, height: 18, content: 'Work Mode:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv5', type: 'text', x: 250, y: 640, width: 504, height: 18, content: groupSettings.workMode, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'bh', type: 'text', x: 40, y: 680, width: 300, height: 22, content: 'Benefits', fontSize: 13, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'bbar', type: 'rect', x: 40, y: 706, width: 36, height: 3, fill: meta.accent, zIndex: 3 },
      { id: 'btxt', type: 'text', x: 40, y: 722, width: 714, height: 52, content: benefitsSummary, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'comp-bg', type: 'rect', x: 40, y: 792, width: 714, height: 44, fill: '#FFFFFF', borderRadius: 8, zIndex: 2 },
      { id: 'comp-bar', type: 'rect', x: 40, y: 792, width: 4, height: 44, fill: meta.accent, zIndex: 3 },
      { id: 'comp-t', type: 'text', x: 56, y: 800, width: 686, height: 30, content: `Compliance: ${complianceSummary}.`, fontSize: 9.5, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.5, zIndex: 5 },
      { id: 'close', type: 'text', x: 40, y: 854, width: 714, height: 38, content: `Please confirm acceptance by ${acceptanceDate}. We look forward to welcoming you to ${COMPANY_NAME} and supporting your growth in ${domain}.`, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'sl1', type: 'line', x: 40, y: 934, width: 180, height: 1, stroke: '#D1D5DB', strokeWidth: 1, zIndex: 3 },
      { id: 'sn1', type: 'text', x: 40, y: 942, width: 220, height: 18, content: groupSettings.hirer, fontSize: 11, fontWeight: '700', color: meta.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'st1', type: 'text', x: 40, y: 960, width: 260, height: 15, content: groupSettings.hirerTitle, fontSize: 9, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'sl2', type: 'line', x: 490, y: 934, width: 180, height: 1, stroke: '#D1D5DB', strokeWidth: 1, zIndex: 3 },
      { id: 'sn2', type: 'text', x: 490, y: 942, width: 200, height: 18, content: candidate, fontSize: 11, fontWeight: '700', color: meta.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'sd2', type: 'text', x: 490, y: 960, width: 180, height: 15, content: 'Date: _______________', fontSize: 9, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'fbg', type: 'rect', x: 0, y: 1074, width: 794, height: 49, fill: meta.light, zIndex: 1 },
      { id: 'fbar', type: 'rect', x: 0, y: 1074, width: 794, height: 3, fill: meta.accent, zIndex: 2 },
      { id: 'ftxt', type: 'text', x: 40, y: 1088, width: 714, height: 18, content: `${COMPANY_NAME} · ${groupSettings.campus}, ${groupSettings.city} · ${COMPANY_EMAIL}`, fontSize: 9, color: meta.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
    ],
  };
}

export const HC_TEMPLATES: Template[] = HC_DOMAINS.map((domain, index) => buildTemplate(domain, index));