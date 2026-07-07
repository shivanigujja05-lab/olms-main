// src/data/sectorRegistry.ts
import { HC_DOMAINS, HC_DOMAIN_ROLE_MAP, HC_LEVELS } from './healthcareSectorData';
import { IT_DOMAINS, IT_DOMAIN_ROLE_MAP, IT_LEVELS } from './itSectorData';

// ─── New sectors (extracted from HTML) ──────────────────────────────────────
// We'll build the full registry including healthcare and IT.

// 1. Healthcare (already defined, we just reference the existing maps)
// 2. IT (already defined)

// 3. Technology & AI
const TECH_DOMAINS = [
  'Software Engineering',
  'Artificial Intelligence & Data Science',
  'Cybersecurity',
  'Cloud & IT Infrastructure',
  'Product Management',
];
const TECH_ROLE_MAP: Record<string, string[]> = {
  'Software Engineering': [
    'Junior Software Engineer',
    'Associate Frontend/Backend Developer',
    'QA Tester',
    'Software Engineer',
    'Full Stack Developer',
    'Frontend/Backend Developer',
    'QA Engineer',
    'Lead Software Engineer',
    'VP of Engineering',
  ],
  'Artificial Intelligence & Data Science': [
    'Junior Data Analyst',
    'Prompt Engineer',
    'Machine Learning Intern',
    'Data Scientist',
    'ML Engineer',
    'AI Engineer',
    'Data Analyst',
    'Head of AI',
    'Director of Data Science',
    'Lead AI Architect',
  ],
  'Cybersecurity': [
    'Junior Security Analyst',
    'SOC Analyst (Tier 1)',
    'Cybersecurity Analyst',
    'Penetration Tester',
    'VP of Information Security',
    'Lead Security Architect',
  ],
  'Cloud & IT Infrastructure': [
    'IT Support Specialist',
    'Junior System Administrator',
    'Cloud Engineer',
    'DevOps Engineer',
    'System Administrator',
    'Director of IT Infrastructure',
    'Lead Cloud Architect',
  ],
  'Product Management': [
    'Associate Product Manager',
    'Product Manager',
    'VP of Product',
    'Head of Product',
  ],
};

// 4. Finance & FinTech
const FINANCE_DOMAINS = [
  'Banking & Investment',
  'Accounting & Tax',
  'FinTech',
  'Risk, Compliance & Insurance',
];
const FINANCE_ROLE_MAP: Record<string, string[]> = {
  'Banking & Investment': [
    'Junior Investment Analyst',
    'Banking Associate',
    'Investment Analyst',
    'Portfolio Manager',
    'Head of Investment Banking',
    'VP of Banking Operations',
  ],
  'Accounting & Tax': [
    'Junior Accountant',
    'Tax Associate',
    'Audit Assistant',
    'Accountant',
    'Auditor',
    'Tax Consultant',
    'VP of Finance',
    'Audit Director',
  ],
  'FinTech': [
    'FinTech Data Associate',
    'Junior FinTech Analyst',
    'FinTech Analyst',
    'Blockchain Developer',
    'Head of FinTech Innovation',
    'Director of Blockchain Strategy',
  ],
  'Risk, Compliance & Insurance': [
    'Junior Risk Analyst',
    'Claims Associate',
    'Risk Analyst',
    'Compliance Officer',
    'Insurance Specialist',
    'Head of Risk Management',
    'Director of Compliance',
  ],
};

// 5. Healthcare & Life Sciences (already imported, but we'll combine)
// 6. Education & Research
const EDU_DOMAINS = ['K-12 & Higher Education', 'EdTech, Corporate Training & Research'];
const EDU_ROLE_MAP: Record<string, string[]> = {
  'K-12 & Higher Education': [
    'Teaching Assistant',
    'Substitute Teacher',
    'Academic Tutor',
    'Teacher',
    'Lecturer',
    'Professor',
    'School Principal',
    'University Dean',
  ],
  'EdTech, Corporate Training & Research': [
    'Junior Instructional Designer',
    'Research Assistant',
    'Instructional Designer',
    'Corporate Trainer',
    'Research Scientist',
    'Head of Learning and Development',
    'Head of Research',
  ],
};

// 7. Manufacturing & Industrial
const MANUFACTURING_DOMAINS = ['Production & Quality', 'Industrial Engineering & Automation'];
const MANUFACTURING_ROLE_MAP: Record<string, string[]> = {
  'Production & Quality': [
    'Production Trainee',
    'Junior Quality Inspector',
    'Production Engineer',
    'Quality Engineer',
    'Production Manager',
    'Director of Quality Assurance',
  ],
  'Industrial Engineering & Automation': [
    'Junior Process Engineer',
    'Robotics Technician',
    'Manufacturing Engineer',
    'Process Engineer',
    'Robotics Engineer',
    'Automation Engineer',
    'Plant Manager',
    'Head of Industrial Automation',
  ],
};

// 8. Energy & Environment
const ENERGY_DOMAINS = ['Renewable Energy & Sustainability', 'Oil, Gas & Utilities'];
const ENERGY_ROLE_MAP: Record<string, string[]> = {
  'Renewable Energy & Sustainability': [
    'Junior Renewable Analyst',
    'Sustainability Coordinator',
    'Renewable Energy Engineer',
    'Sustainability Analyst',
    'Sustainability Manager',
    'Head of Sustainability',
    'Director of Renewable Projects',
  ],
  'Oil, Gas & Utilities': [
    'Junior Energy Analyst',
    'Field Technician',
    'Energy Analyst',
    'Petroleum Engineer',
    'Environmental Engineer',
    'VP of Energy Operations',
    'Head of Environmental Affairs',
  ],
};

// 9. Agriculture & Food Systems
const AGRI_DOMAINS = ['AgTech & Agricultural Science', 'Food Processing & Farm Operations'];
const AGRI_ROLE_MAP: Record<string, string[]> = {
  'AgTech & Agricultural Science': [
    'AgTech Field Assistant',
    'Junior Agronomist',
    'Agronomist',
    'Agricultural Analyst',
    'AgTech Specialist',
    'Head of AgTech',
    'Director of Agricultural Science',
  ],
  'Food Processing & Farm Operations': [
    'Food Quality Assistant',
    'Farm Operations Trainee',
    'Food Scientist',
    'Farm Operations Manager',
    'VP of Food Production',
    'Director of Farm Operations',
  ],
};

// 10. Retail & Consumer Goods
const RETAIL_DOMAINS = ['E-Commerce & Merchandising', 'Retail Operations & Consumer Products'];
const RETAIL_ROLE_MAP: Record<string, string[]> = {
  'E-Commerce & Merchandising': [
    'E-Commerce Coordinator',
    'Merchandising Assistant',
    'E-commerce Executive',
    'Merchandiser',
    'Category Manager',
    'VP of E-Commerce',
    'Head of Merchandising',
  ],
  'Retail Operations & Consumer Products': [
    'Retail Sales Associate',
    'Junior Brand Coordinator',
    'Store Manager',
    'Brand Manager',
    'Product Manager (CPG)',
    'District Retail Director',
    'Head of Marketing (CPG)',
  ],
};

// 11. Telecommunications & Networking
const TELECOM_DOMAINS = ['Network Engineering', 'Telecom Operations & Wireless'];
const TELECOM_ROLE_MAP: Record<string, string[]> = {
  'Network Engineering': [
    'NOC Analyst (Tier 1)',
    'Junior Network Engineer',
    'Network Engineer',
    'Network Architect',
    'Director of Network Engineering',
    'VP of Infrastructure',
  ],
  'Telecom Operations & Wireless': [
    'Field Operations Trainee',
    'Junior RF Engineer',
    'Telecom Engineer',
    'RF Engineer',
    'VP of Telecom Operations',
    'Head of Wireless Strategy',
  ],
};

// 12. Transportation & Logistics
const TRANSPORT_DOMAINS = ['Supply Chain & Procurement', 'Logistics, Warehousing & Fleet'];
const TRANSPORT_ROLE_MAP: Record<string, string[]> = {
  'Supply Chain & Procurement': [
    'Procurement Assistant',
    'Junior Supply Chain Analyst',
    'Supply Chain Analyst',
    'Procurement Specialist',
    'VP of Supply Chain',
    'Head of Global Procurement',
  ],
  'Logistics, Warehousing & Fleet': [
    'Logistics Coordinator',
    'Warehouse Supervisor',
    'Logistics Manager',
    'Warehouse Manager',
    'Fleet Operations Manager',
    'Director of Logistics',
    'VP of Fleet Operations',
  ],
};

// 13. Construction & Real Estate
const CONSTRUCTION_DOMAINS = ['Construction & Civil Engineering', 'Architecture & Property Management'];
const CONSTRUCTION_ROLE_MAP: Record<string, string[]> = {
  'Construction & Civil Engineering': [
    'Site Assistant',
    'Junior Project Engineer',
    'Civil Engineer',
    'Project Engineer',
    'Site Engineer',
    'Construction Manager',
    'Lead Civil Engineer',
    'Director of Construction',
  ],
  'Architecture & Property Management': [
    'Junior Architect',
    'Assistant Property Manager',
    'Architect',
    'Property Manager',
    'Real Estate Analyst',
    'Lead Architect',
    'VP of Real Estate',
  ],
};

// 14. Media & Creative Industries
const MEDIA_DOMAINS = ['Design & UI/UX', 'Content, Film & Digital Marketing'];
const MEDIA_ROLE_MAP: Record<string, string[]> = {
  'Design & UI/UX': [
    'Junior Graphic Designer',
    'Junior UI/UX Designer',
    'Graphic Designer',
    'UI Designer',
    'UI/UX Designer',
    'Design Director',
    'Head of UI/UX',
  ],
  'Content, Film & Digital Marketing': [
    'Content Writing Assistant',
    'Video Production Assistant',
    'Junior SEO Analyst',
    'Content Writer',
    'Journalist',
    'Video Editor',
    'Producer',
    'Digital Marketing Specialist',
    'SEO/Social Media Manager',
    'Head of Content',
    'Executive Producer',
    'Director of Digital Marketing',
  ],
};

// 15. Business & Professional Services
const BUSINESS_DOMAINS = [
  'Consulting & Operations',
  'Human Resources & Administration',
  'Legal',
  'Sales & Business Development',
  'Customer Success & Support',
];
const BUSINESS_ROLE_MAP: Record<string, string[]> = {
  'Consulting & Operations': [
    'Junior Business Analyst',
    'Operations Assistant',
    'Business Analyst',
    'Consultant',
    'Business Operations Manager',
    'Director of Consulting',
    'VP of Operations',
  ],
  'Human Resources & Administration': [
    'HR Executive',
    'Recruiter',
    'Administrative Assistant',
    'HR Manager',
    'Administrative Officer',
    'VP of Human Resources',
    'Head of Administration',
  ],
  'Legal': [
    'Paralegal',
    'Legal Assistant',
    'Legal Associate',
    'Corporate Counsel',
    'Head of Legal',
    'VP of Legal Affairs',
  ],
  'Sales & Business Development': [
    'Sales Associate (B2B)',
    'SDR (Sales Development Representative)',
    'Business Development Associate',
    'Account Executive',
    'Sales Manager',
    'Business Development Manager',
    'Head of Sales',
    'VP Sales',
  ],
  'Customer Success & Support': [
    'Customer Support Associate',
    'Client Success Associate',
    'Customer Success Manager',
    'Account Manager',
    'Director of Customer Success',
    'Head of Customer Experience',
  ],
};

// 16. Government & Public Sector
const GOV_DOMAINS = ['Public Administration & Policy', 'Public Safety'];
const GOV_ROLE_MAP: Record<string, string[]> = {
  'Public Administration & Policy': [
    'Administrative Officer (Junior)',
    'Policy Assistant',
    'Public Administrator',
    'Policy Analyst',
    'Director of Public Policy',
    'Head of Public Administration',
  ],
  'Public Safety': [
    'Police Officer',
    'Fire Officer Trainee',
    'Police Detective',
    'Fire Officer',
    'Intelligence Analyst',
    'Director of Public Safety',
    'Head of Intelligence',
  ],
};

// 17. Hospitality & Tourism
const HOSPITALITY_DOMAINS = ['Hotels & Guest Relations', 'Food Services & Travel'];
const HOSPITALITY_ROLE_MAP: Record<string, string[]> = {
  'Hotels & Guest Relations': [
    'Front Office Executive',
    'Guest Relations Associate',
    'Hotel Manager',
    'Guest Relations Manager',
    'Hotel Director',
    'VP of Guest Experience',
  ],
  'Food Services & Travel': [
    'Junior Chef/Line Cook',
    'Travel Coordinator',
    'Chef',
    'Restaurant Manager',
    'Travel Consultant',
    'Head Chef',
    'Director of Travel Operations',
  ],
};

// ─── Combine all sectors ──────────────────────────────────────────────────────
// We'll use the existing HC and IT mappings directly.
// Note: In healthcareSectorData we have HC_DOMAINS, HC_DOMAIN_ROLE_MAP, HC_LEVELS (we ignore levels).
// In itSectorData we have IT_DOMAINS, IT_DOMAIN_ROLE_MAP, IT_LEVELS.

// For simplicity, we'll create a combined registry object.
type SectorKey = string; // We'll use strings for keys, but we can enforce later.

export const SECTOR_DATA: Record<
  string,
  { label: string; domains: string[]; roleMap: Record<string, string[]> }
> = {
  healthcare: {
    label: 'Healthcare',
    domains: HC_DOMAINS,
    roleMap: HC_DOMAIN_ROLE_MAP,
  },
  it: {
    label: 'IT',
    domains: IT_DOMAINS,
    roleMap: IT_DOMAIN_ROLE_MAP,
  },
  'Finance & FinTech': {
    label: 'Finance & FinTech',
    domains: FINANCE_DOMAINS,
    roleMap: FINANCE_ROLE_MAP,
  },
  'Education & Research': {
    label: 'Education & Research',
    domains: EDU_DOMAINS,
    roleMap: EDU_ROLE_MAP,
  },
  'Manufacturing & Industrial': {
    label: 'Manufacturing & Industrial',
    domains: MANUFACTURING_DOMAINS,
    roleMap: MANUFACTURING_ROLE_MAP,
  },
  'Energy & Environment': {
    label: 'Energy & Environment',
    domains: ENERGY_DOMAINS,
    roleMap: ENERGY_ROLE_MAP,
  },
  'Agriculture & Food Systems': {
    label: 'Agriculture & Food Systems',
    domains: AGRI_DOMAINS,
    roleMap: AGRI_ROLE_MAP,
  },
  'Retail & Consumer Goods': {
    label: 'Retail & Consumer Goods',
    domains: RETAIL_DOMAINS,
    roleMap: RETAIL_ROLE_MAP,
  },
  'Telecommunications & Networking': {
    label: 'Telecommunications & Networking',
    domains: TELECOM_DOMAINS,
    roleMap: TELECOM_ROLE_MAP,
  },
  'Transportation & Logistics': {
    label: 'Transportation & Logistics',
    domains: TRANSPORT_DOMAINS,
    roleMap: TRANSPORT_ROLE_MAP,
  },
  'Construction & Real Estate': {
    label: 'Construction & Real Estate',
    domains: CONSTRUCTION_DOMAINS,
    roleMap: CONSTRUCTION_ROLE_MAP,
  },
  'Media & Creative Industries': {
    label: 'Media & Creative Industries',
    domains: MEDIA_DOMAINS,
    roleMap: MEDIA_ROLE_MAP,
  },
  'Business & Professional Services': {
    label: 'Business & Professional Services',
    domains: BUSINESS_DOMAINS,
    roleMap: BUSINESS_ROLE_MAP,
  },
  'Government & Public Sector': {
    label: 'Government & Public Sector',
    domains: GOV_DOMAINS,
    roleMap: GOV_ROLE_MAP,
  },
  'Hospitality & Tourism': {
    label: 'Hospitality & Tourism',
    domains: HOSPITALITY_DOMAINS,
    roleMap: HOSPITALITY_ROLE_MAP,
  },
};

// All sector keys (for use in dropdown)
export const SECTOR_KEYS = Object.keys(SECTOR_DATA);

// Helper to get sector by key
export function getSector(key: string) {
  return SECTOR_DATA[key];
}

// Helper to get domains for a sector
export function getSectorDomains(key: string) {
  return SECTOR_DATA[key]?.domains || [];
}

// Helper to get role map for a sector
export function getSectorRoleMap(key: string) {
  return SECTOR_DATA[key]?.roleMap || {};
}

// Helper to get sector label
export function getSectorLabel(key: string) {
  return SECTOR_DATA[key]?.label || key;
}