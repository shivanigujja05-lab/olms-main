import type { Template } from '../types/editor';

type ConstructionSpec = {
  id: string;
  name: string;
  domain: string;
  jobRole: string;
  accent: string;
  light: string;
  tag: string;
  body: string;
  designation: string;
  department: string;
  joiningDate: string;
  salary: string;
  workMode: string;
  benefits: string;
  closing: string;
};

function buildConstructionTemplate(spec: ConstructionSpec): Template {
  return {
    id: spec.id,
    name: spec.name,
    category: 'Letter',
    style: ['Professional', 'Modern'],
    description: `Uptoskills offer letter template for ${spec.jobRole} in ${spec.domain}.`,
    accentColor: spec.accent,
    domain: spec.domain,
    jobRole: spec.jobRole,
    elements: [
      { id: 'bg', type: 'rect', x: 0, y: 0, width: 794, height: 1123, fill: '#F8FAFC', zIndex: 0 },
      { id: 'hdr', type: 'rect', x: 0, y: 0, width: 794, height: 148, fill: spec.accent, zIndex: 1 },
      { id: 'hbar', type: 'rect', x: 0, y: 148, width: 794, height: 4, fill: spec.light, zIndex: 2 },
      { id: 'logo', type: 'image', x: 36, y: 30, width: 68, height: 68, isPlaceholder: true, fill: 'rgba(255,255,255,0.15)', borderRadius: 10, zIndex: 5 },
      { id: 'co', type: 'text', x: 122, y: 40, width: 450, height: 28, content: 'Uptoskills', fontSize: 18, fontWeight: '700', color: '#FFFFFF', fontFamily: 'Inter', zIndex: 5 },
      { id: 'cotag', type: 'text', x: 122, y: 74, width: 400, height: 18, content: 'Construction & Real Estate • Built for Growth', fontSize: 10, color: 'rgba(255,255,255,0.78)', fontFamily: 'Inter', zIndex: 5 },
      { id: 'badge', type: 'rect', x: 624, y: 34, width: 130, height: 24, fill: spec.light, borderRadius: 12, zIndex: 4 },
      { id: 'badge-t', type: 'text', x: 624, y: 41, width: 130, height: 12, content: spec.tag, fontSize: 9, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'date', type: 'text', x: 40, y: 184, width: 200, height: 18, content: 'June 18, 2026', fontSize: 11, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'rname', type: 'text', x: 40, y: 214, width: 440, height: 26, content: 'Mr. Rohan Mehta', fontSize: 15, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'raddr', type: 'text', x: 40, y: 242, width: 440, height: 18, content: 'Plot 12, Sector 18, Gurugram 122001', fontSize: 11, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'div', type: 'line', x: 40, y: 278, width: 714, height: 1, stroke: '#E5E7EB', strokeWidth: 1, zIndex: 3 },
      { id: 'title', type: 'text', x: 40, y: 296, width: 714, height: 30, content: `Offer of Employment — ${spec.jobRole}`, fontSize: 17, fontWeight: '700', color: '#111827', fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'pbg', type: 'rect', x: 177, y: 336, width: 440, height: 28, fill: spec.light, borderRadius: 14, zIndex: 3 },
      { id: 'pt', type: 'text', x: 177, y: 344, width: 440, height: 14, content: `${spec.domain} · ${spec.jobRole}`, fontSize: 10, fontWeight: '600', color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'dear', type: 'text', x: 40, y: 384, width: 500, height: 20, content: 'Dear Rohan,', fontSize: 12, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'body', type: 'text', x: 40, y: 416, width: 714, height: 64, content: spec.body, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'th', type: 'text', x: 40, y: 494, width: 300, height: 22, content: 'Employment Terms', fontSize: 13, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tbar', type: 'rect', x: 40, y: 520, width: 36, height: 3, fill: spec.accent, zIndex: 3 },
      { id: 'tl1', type: 'text', x: 40, y: 536, width: 190, height: 18, content: 'Designation:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv1', type: 'text', x: 250, y: 536, width: 504, height: 18, content: spec.designation, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl2', type: 'text', x: 40, y: 562, width: 190, height: 18, content: 'Department:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv2', type: 'text', x: 250, y: 562, width: 504, height: 18, content: spec.department, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl3', type: 'text', x: 40, y: 588, width: 190, height: 18, content: 'Joining Date:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv3', type: 'text', x: 250, y: 588, width: 504, height: 18, content: spec.joiningDate, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl4', type: 'text', x: 40, y: 614, width: 190, height: 18, content: 'Annual CTC:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv4', type: 'text', x: 250, y: 614, width: 504, height: 18, content: spec.salary, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'tl5', type: 'text', x: 40, y: 640, width: 190, height: 18, content: 'Work Mode:', fontSize: 11, fontWeight: '600', color: '#374151', fontFamily: 'Inter', zIndex: 5 },
      { id: 'tv5', type: 'text', x: 250, y: 640, width: 504, height: 18, content: spec.workMode, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'bh', type: 'text', x: 40, y: 680, width: 300, height: 22, content: 'Benefits', fontSize: 13, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'bbar', type: 'rect', x: 40, y: 706, width: 36, height: 3, fill: spec.accent, zIndex: 3 },
      { id: 'btxt', type: 'text', x: 40, y: 722, width: 714, height: 52, content: spec.benefits, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'close', type: 'text', x: 40, y: 790, width: 714, height: 44, content: spec.closing, fontSize: 11, color: '#374151', fontFamily: 'Open Sans', lineHeight: 1.8, zIndex: 5 },
      { id: 'sl1', type: 'line', x: 40, y: 874, width: 180, height: 1, stroke: '#D1D5DB', strokeWidth: 1, zIndex: 3 },
      { id: 'sn1', type: 'text', x: 40, y: 882, width: 200, height: 18, content: 'Priyanka Sharma', fontSize: 11, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'st1', type: 'text', x: 40, y: 900, width: 260, height: 16, content: 'HR Manager, Uptoskills', fontSize: 10, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'sl2', type: 'line', x: 494, y: 874, width: 180, height: 1, stroke: '#D1D5DB', strokeWidth: 1, zIndex: 3 },
      { id: 'sn2', type: 'text', x: 494, y: 882, width: 200, height: 18, content: 'Rohan Mehta', fontSize: 11, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'sd2', type: 'text', x: 494, y: 900, width: 180, height: 16, content: 'Date: _______________', fontSize: 10, color: '#6B7280', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'fbg', type: 'rect', x: 0, y: 1074, width: 794, height: 49, fill: spec.light, zIndex: 1 },
      { id: 'fbar', type: 'rect', x: 0, y: 1074, width: 794, height: 3, fill: spec.accent, zIndex: 2 },
      { id: 'ftxt', type: 'text', x: 40, y: 1088, width: 714, height: 18, content: 'Uptoskills • Gurugram Real Estate Hub • hr@uptoskills.in', fontSize: 9, color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
    ],
  };
}

export const CONSTRUCTION_TEMPLATES: Template[] = [
  buildConstructionTemplate({
    id: 'construction-site-engineer',
    name: 'CR · Construction & Civil Engineering',
    domain: 'Construction & Civil Engineering',
    jobRole: 'Site Engineer',
    accent: '#0F766E',
    light: '#CCFBF1',
    tag: '🏗 Site',
    body: 'Uptoskills is pleased to offer you the position of Site Engineer in our Construction & Civil Engineering division. Your practical experience in site execution, quality control, and contractor coordination makes you a strong fit for our delivery team.',
    designation: 'Site Engineer',
    department: 'Construction & Civil Engineering',
    joiningDate: 'July 10, 2026',
    salary: '₹8,40,000 per annum',
    workMode: 'On-site, project-based schedule',
    benefits: 'Medical insurance • PF • Site travel allowance • Annual performance bonus • Skill development stipend',
    closing: 'Please confirm your acceptance by June 28, 2026. We are excited to welcome you to Uptoskills and support your growth in construction delivery.',
  }),
  buildConstructionTemplate({
    id: 'construction-project-engineer',
    name: 'CR · Construction & Civil Engineering',
    domain: 'Construction & Civil Engineering',
    jobRole: 'Project Engineer',
    accent: '#2563EB',
    light: '#DBEAFE',
    tag: '📋 Project',
    body: 'Uptoskills is pleased to offer you the position of Project Engineer in our Construction & Civil Engineering team. Your ability to manage timelines, monitor budgets, and coordinate with architects and vendors aligns well with our project execution goals.',
    designation: 'Project Engineer',
    department: 'Construction & Civil Engineering',
    joiningDate: 'July 15, 2026',
    salary: '₹10,20,000 per annum',
    workMode: 'Hybrid site and office schedule',
    benefits: 'Medical coverage • PF • Project allowance • Paid leave • Leadership development programme',
    closing: 'Please confirm your acceptance by June 30, 2026. We look forward to welcoming you to Uptoskills and helping you build strong project outcomes.',
  }),
  buildConstructionTemplate({
    id: 'construction-architect',
    name: 'CR · Architecture & Property Management',
    domain: 'Architecture & Property Management',
    jobRole: 'Architect',
    accent: '#7C3AED',
    light: '#EDE9FE',
    tag: '🏛 Design',
    body: 'Uptoskills is pleased to offer you the position of Architect in our Architecture & Property Management function. Your creative design thinking, technical detailing, and customer-focused approach make you a valuable addition to our real estate portfolio team.',
    designation: 'Architect',
    department: 'Architecture & Property Management',
    joiningDate: 'July 12, 2026',
    salary: '₹11,50,000 per annum',
    workMode: 'Hybrid studio and client site schedule',
    benefits: 'Medical insurance • PF • Design software allowance • Annual learning budget • Performance bonus',
    closing: 'Please confirm your acceptance by June 29, 2026. We are excited to welcome you to Uptoskills and shape inspiring built environments.',
  }),
  buildConstructionTemplate({
    id: 'construction-property-manager',
    name: 'CR · Architecture & Property Management',
    domain: 'Architecture & Property Management',
    jobRole: 'Property Manager',
    accent: '#C2410C',
    light: '#FFEDD5',
    tag: '🏢 Property',
    body: 'Uptoskills is pleased to offer you the position of Property Manager in our Architecture & Property Management team. Your experience in tenant relations, property operations, and facility oversight will help us deliver excellent asset performance.',
    designation: 'Property Manager',
    department: 'Architecture & Property Management',
    joiningDate: 'July 18, 2026',
    salary: '₹9,80,000 per annum',
    workMode: 'On-site property operations schedule',
    benefits: 'Medical coverage • PF • Housing allowance • Travel reimbursement • Quarterly incentives',
    closing: 'Please confirm your acceptance by July 2, 2026. We look forward to welcoming you to Uptoskills and supporting your growth in property operations.',
  }),
];
