import type { Template } from '../types/editor';

type BusinessSpec = {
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

function buildBusinessTemplate(spec: BusinessSpec): Template {
  return {
    id: spec.id,
    name: spec.name,
    category: 'Letter',
    style: ['Professional', 'Corporate'],
    description: `Uptoskills offer letter template for ${spec.jobRole} in ${spec.domain}.`,
    accentColor: spec.accent,
    domain: spec.domain,
    jobRole: spec.jobRole,
    elements: [
      { id: 'bg', type: 'rect', x: 0, y: 0, width: 794, height: 1123, fill: '#F8FAFC', zIndex: 0 },
      { id: 'hdr', type: 'rect', x: 0, y: 0, width: 794, height: 148, fill: spec.accent, zIndex: 1 },
      { id: 'hbar', type: 'rect', x: 0, y: 148, width: 794, height: 4, fill: spec.light, zIndex: 2 },
      { id: 'logo', type: 'image', x: 36, y: 30, width: 68, height: 68, isPlaceholder: true, fill: 'rgba(255,255,255,0.16)', borderRadius: 10, zIndex: 5 },
      { id: 'co', type: 'text', x: 122, y: 40, width: 450, height: 28, content: 'Uptoskills', fontSize: 18, fontWeight: '700', color: '#FFFFFF', fontFamily: 'Inter', zIndex: 5 },
      { id: 'cotag', type: 'text', x: 122, y: 74, width: 400, height: 18, content: 'Business & Professional Services • Career-ready roles', fontSize: 10, color: 'rgba(255,255,255,0.78)', fontFamily: 'Inter', zIndex: 5 },
      { id: 'badge', type: 'rect', x: 624, y: 34, width: 130, height: 24, fill: spec.light, borderRadius: 12, zIndex: 4 },
      { id: 'badge-t', type: 'text', x: 624, y: 41, width: 130, height: 12, content: spec.tag, fontSize: 9, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'date', type: 'text', x: 40, y: 184, width: 200, height: 18, content: 'June 26, 2026', fontSize: 11, color: '#64748B', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'rname', type: 'text', x: 40, y: 214, width: 440, height: 26, content: 'Ms. Isha Menon', fontSize: 15, fontWeight: '700', color: '#111827', fontFamily: 'Inter', zIndex: 5 },
      { id: 'raddr', type: 'text', x: 40, y: 242, width: 440, height: 18, content: 'Gurugram, Haryana 122002', fontSize: 11, color: '#64748B', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'div', type: 'line', x: 40, y: 278, width: 714, height: 1, stroke: '#E2E8F0', strokeWidth: 1, zIndex: 3 },
      { id: 'title', type: 'text', x: 40, y: 296, width: 714, height: 30, content: `Offer of Employment — ${spec.jobRole}`, fontSize: 17, fontWeight: '700', color: '#111827', fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'pbg', type: 'rect', x: 177, y: 336, width: 440, height: 28, fill: spec.light, borderRadius: 14, zIndex: 3 },
      { id: 'pt', type: 'text', x: 177, y: 344, width: 440, height: 14, content: `${spec.domain} · ${spec.jobRole}`, fontSize: 10, fontWeight: '600', color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
      { id: 'dear', type: 'text', x: 40, y: 384, width: 500, height: 20, content: 'Dear Isha,', fontSize: 12, color: '#374151', fontFamily: 'Open Sans', zIndex: 5 },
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
      { id: 'sl1', type: 'line', x: 40, y: 874, width: 180, height: 1, stroke: '#CBD5E1', strokeWidth: 1, zIndex: 3 },
      { id: 'sn1', type: 'text', x: 40, y: 882, width: 200, height: 18, content: 'Aarav Mehta', fontSize: 11, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'st1', type: 'text', x: 40, y: 900, width: 260, height: 16, content: 'HR Manager, Uptoskills', fontSize: 10, color: '#64748B', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'sl2', type: 'line', x: 494, y: 874, width: 180, height: 1, stroke: '#CBD5E1', strokeWidth: 1, zIndex: 3 },
      { id: 'sn2', type: 'text', x: 494, y: 882, width: 200, height: 18, content: 'Isha Menon', fontSize: 11, fontWeight: '700', color: spec.accent, fontFamily: 'Inter', zIndex: 5 },
      { id: 'sd2', type: 'text', x: 494, y: 900, width: 180, height: 16, content: 'Date: _______________', fontSize: 10, color: '#64748B', fontFamily: 'Open Sans', zIndex: 5 },
      { id: 'fbg', type: 'rect', x: 0, y: 1074, width: 794, height: 49, fill: spec.light, zIndex: 1 },
      { id: 'fbar', type: 'rect', x: 0, y: 1074, width: 794, height: 3, fill: spec.accent, zIndex: 2 },
      { id: 'ftxt', type: 'text', x: 40, y: 1088, width: 714, height: 18, content: 'Uptoskills • Business Growth Hub • hr@uptoskills.in', fontSize: 9, color: spec.accent, fontFamily: 'Inter', textAlign: 'center', zIndex: 5 },
    ],
  };
}

export const BUSINESS_TEMPLATES: Template[] = [
  buildBusinessTemplate({
    id: 'business-consulting-business-analyst',
    name: 'BS · Consulting & Operations',
    domain: 'Consulting & Operations',
    jobRole: 'Business Analyst',
    accent: '#2563EB',
    light: '#DBEAFE',
    tag: '📊 Ops',
    body: 'Uptoskills is pleased to offer you the position of Business Analyst in our Consulting & Operations team. Your ability to translate business needs into actionable insights and improve process efficiency makes you a strong fit for our growth initiatives.',
    designation: 'Business Analyst',
    department: 'Consulting & Operations',
    joiningDate: 'July 14, 2026',
    salary: '₹9,60,000 per annum',
    workMode: 'Hybrid work model',
    benefits: 'Health insurance • PF • Quarterly bonus • Learning stipend',
    closing: 'Please confirm your acceptance by July 1, 2026. We are excited to welcome you to Uptoskills and support your career in consulting and operations.',
  }),
  buildBusinessTemplate({
    id: 'business-hr-manager',
    name: 'BS · Human Resources & Administration',
    domain: 'Human Resources & Administration',
    jobRole: 'HR Manager',
    accent: '#7C3AED',
    light: '#EDE9FE',
    tag: '👥 People',
    body: 'Uptoskills is pleased to offer you the position of HR Manager in our Human Resources & Administration function. Your experience in talent operations, policy design, and employee engagement makes you an excellent fit for our people-first culture.',
    designation: 'HR Manager',
    department: 'Human Resources & Administration',
    joiningDate: 'July 16, 2026',
    salary: '₹11,20,000 per annum',
    workMode: 'Hybrid work model',
    benefits: 'Medical coverage • PF • Team wellness allowance • Leadership development',
    closing: 'Please confirm your acceptance by July 3, 2026. We look forward to welcoming you to Uptoskills and strengthening our HR leadership.',
  }),
  buildBusinessTemplate({
    id: 'business-legal-associate',
    name: 'BS · Legal',
    domain: 'Legal',
    jobRole: 'Legal Associate',
    accent: '#0F766E',
    light: '#CCFBF1',
    tag: '⚖️ Legal',
    body: 'Uptoskills is pleased to offer you the position of Legal Associate in our Legal team. Your attention to detail, contract review expertise, and sound judgment make you a strong addition to our business operations practice.',
    designation: 'Legal Associate',
    department: 'Legal',
    joiningDate: 'July 20, 2026',
    salary: '₹8,40,000 per annum',
    workMode: 'Hybrid work model',
    benefits: 'Health insurance • PF • Legal research stipend • Professional growth support',
    closing: 'Please confirm your acceptance by July 6, 2026. We are excited to welcome you to Uptoskills and support your legal career journey.',
  }),
  buildBusinessTemplate({
    id: 'business-sales-account-executive',
    name: 'BS · Sales & Business Development',
    domain: 'Sales & Business Development',
    jobRole: 'Account Executive',
    accent: '#DC2626',
    light: '#FEE2E2',
    tag: '💼 Sales',
    body: 'Uptoskills is pleased to offer you the position of Account Executive in our Sales & Business Development team. Your client engagement skills, commercial awareness, and execution mindset make you a strong fit for our revenue growth goals.',
    designation: 'Account Executive',
    department: 'Sales & Business Development',
    joiningDate: 'July 22, 2026',
    salary: '₹10,80,000 per annum',
    workMode: 'Hybrid client-facing schedule',
    benefits: 'Medical coverage • PF • Sales incentive • Travel allowance',
    closing: 'Please confirm your acceptance by July 8, 2026. We look forward to welcoming you to Uptoskills and driving new business together.',
  }),
  buildBusinessTemplate({
    id: 'business-customer-success-manager',
    name: 'BS · Customer Success & Support',
    domain: 'Customer Success & Support',
    jobRole: 'Customer Success Manager',
    accent: '#BE185D',
    light: '#FCE7F3',
    tag: '🤝 Success',
    body: 'Uptoskills is pleased to offer you the position of Customer Success Manager in our Customer Success & Support team. Your ability to build trusted client relationships, resolve issues proactively, and drive adoption makes you an excellent fit for our customer-first approach.',
    designation: 'Customer Success Manager',
    department: 'Customer Success & Support',
    joiningDate: 'July 24, 2026',
    salary: '₹10,20,000 per annum',
    workMode: 'Hybrid support and client engagement schedule',
    benefits: 'Health insurance • PF • Customer retention bonus • Career growth support',
    closing: 'Please confirm your acceptance by July 10, 2026. We are excited to welcome you to Uptoskills and strengthen our customer success practice.',
  }),
];
