import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { 
  Search, X, ChevronDown, Check, Grid3X3, List, Sparkles, FileText,
  Briefcase, Zap,
  Code, Globe, Smartphone, Shield, Skull, Cloud, Cpu, Brain, 
  BarChart4, Terminal, Workflow, Database, Settings, HelpCircle,
  Stethoscope, HeartPulse, Pill, Activity, Smile, Scan, FlaskConical,
  Ambulance, BriefcaseMedical, Microscope, Dna, TestTube, Landmark,
  Calculator, CreditCard, GraduationCap, Leaf, ShoppingCart, Truck,
  Hammer, Palette, Scale, Hotel
} from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { TemplateThumbnail } from '../components/templates/TemplateThumbnail';
import type { Template } from '../types/editor';
import { SECTOR_KEYS, getSector, getSectorLabel } from '../data/sectorRegistry';

const STYLES = ['Modern', 'Professional', 'Corporate', 'Simple', 'Minimalist', 'Clean', 'Creative'];


// ─── Colour palette (for domain/level cards) ──────────────────────────────
const CARD_COLORS = [
  { border: '#3B82F6', bg: '#EFF6FF', text: '#1D4ED8' },
  { border: '#8B5CF6', bg: '#F5F3FF', text: '#6D28D9' },
  { border: '#10B981', bg: '#ECFDF5', text: '#047857' },
  { border: '#F59E0B', bg: '#FFFBEB', text: '#B45309' },
  { border: '#EF4444', bg: '#FEF2F2', text: '#B91C1C' },
  { border: '#06B6D4', bg: '#ECFEFF', text: '#0891B2' },
  { border: '#F472B6', bg: '#FDF2F8', text: '#BE185D' },
  { border: '#6366F1', bg: '#EEF2FF', text: '#4338CA' },
];

function getColor(index: number) {
  return CARD_COLORS[index % CARD_COLORS.length];
}

// ─── Domain icon mapping ──────────────────────────────────────────────────────
const DOMAIN_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'Software Development': Code,
  'Web Development': Globe,
  'Mobile App Dev': Smartphone,
  'Cybersecurity': Shield,
  'Ethical Hacking': Skull,
  'Cloud Computing': Cloud,
  'Artificial Intel...': Cpu,
  'Machine Learn...': Brain,
  'Data Science': BarChart4,
  'Data Analytics': Terminal,
  'DevOps': Workflow,
  'Blockchain': Settings,
  'IoT': Globe,
  'Network Engine...': Workflow,
  'Database Admi...': Database,
  'QA & Testing': Check,
  'IT Support & Se...': HelpCircle,
  'ERP / CRM / SAP': FileText,

  // Refined domain icons mapping for generic fallbacks
  'Medicine': Stethoscope,
  'Nursing': HeartPulse,
  'Pharmacy': Pill,
  'Physiotherapy': Activity,
  'Dental Services': Smile,
  'Radiology & Imaging': Scan,
  'Laboratory Sciences': FlaskConical,
  'Emergency & Trauma Care': Ambulance,
  'Hospital Administration': BriefcaseMedical,
  'Healthcare Management': BriefcaseMedical,
  'Clinical Research': Microscope,
  'Medical Research': Microscope,
  'Biotechnology': Dna,
  'Drug Development': TestTube,
  'Banking & Investment': Landmark,
  'Accounting & Tax': Calculator,
  'FinTech': CreditCard,
  'K-12 & Higher Education': GraduationCap,
  'Renewable Energy': Leaf,
  'E-Commerce': ShoppingCart,
  'Supply Chain': Truck,
  'Construction & Civil Engineering': Hammer,
  'Design & UI/UX': Palette,
  'Legal': Scale,
  'Hotels & Guest Relations': Hotel,
};

function getDomainIcon(domainName: string) {
  const exactMatch = Object.keys(DOMAIN_ICONS).find(
    key => domainName.toLowerCase() === key.toLowerCase()
  );
  if (exactMatch) return DOMAIN_ICONS[exactMatch];

  const match = Object.keys(DOMAIN_ICONS).find(key => {
    const keyLower = key.toLowerCase();
    const domainLower = domainName.toLowerCase();
    if (key.includes('...')) {
      const cleanKey = key.replace('...', '');
      return domainLower.startsWith(cleanKey.toLowerCase());
    }
    return domainLower.startsWith(keyLower);
  });
  return match ? DOMAIN_ICONS[match] : FileText;
}

// ─── Dropdown filter (unchanged) ────────────────────────────────────────────
function DropdownFilter({
  label,
  options,
  selected,
  onSelect,
  onClear,
  multiSelect = true,
}: {
  label: string;
  options: string[];
  selected: string[];
  onSelect: (val: string) => void;
  onClear: () => void;
  multiSelect?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasSelection = selected.length > 0;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleOptionClick = (opt: string) => {
    onSelect(opt);
    if (!multiSelect) {
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-all border-2"
        style={{
          borderColor: hasSelection ? '#2563EB' : '#E5E7EB',
          backgroundColor: hasSelection ? '#EFF6FF' : 'white',
          color: hasSelection ? '#2563EB' : '#374151',
        }}
      >
        {label}
        {hasSelection && (
          <span
            className="w-5 h-5 rounded-full text-white text-[10px] flex items-center justify-center font-bold"
            style={{ backgroundColor: '#2563EB' }}
          >
            {selected.length}
          </span>
        )}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute top-full mt-2 left-0 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 overflow-hidden">
          {hasSelection && (
            <button
              className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-red-50 transition-colors border-b border-gray-100 mb-1"
              onClick={onClear}
            >
              <X className="w-3 h-3" /> Clear all
            </button>
          )}
          <div className="py-1 max-h-64 overflow-y-auto">
            {options.map((opt) => {
              const isSelected = selected.includes(opt);
              return (
                <button
                  key={opt}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm text-left hover:bg-gray-50 transition-colors"
                  onClick={() => handleOptionClick(opt)}
                >
                  <span className={isSelected ? 'text-blue-600 font-semibold' : 'text-gray-700'}>
                    {opt}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Template preview card (unchanged) ──────────────────────────────────────
function TemplatePreviewCard({ template }: { template: Template }) {
  const [hovered, setHovered] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    hoverTimer.current = setTimeout(() => setHovered(true), 300);
  };
  const handleMouseLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setHovered(false);
  };

  return (
    <div className="relative group" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <Link
        to={`/editor/${template.id}`}
        className="block rounded-2xl overflow-hidden border-2 border-transparent hover:border-blue-400 transition-all hover:shadow-xl bg-white"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
      >
        <div className="relative bg-gray-50 overflow-hidden" style={{ height: 220 }}>
          <div className="absolute inset-0 flex items-start justify-center overflow-hidden">
            <TemplateThumbnail template={template} scale={0.265} />
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
              <div
                className="px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-xl"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
              >
                Use template
              </div>
            </div>
          </div>
          <div className="absolute top-2.5 left-2.5">
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
              style={{ backgroundColor: template.accentColor + 'CC' }}
            >
              {template.category}
            </span>
          </div>
        </div>
        <div className="p-3 bg-white">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-gray-900 truncate">{template.name}</h3>
              <div className="flex flex-wrap gap-1 mt-1">
                {template.style.map((s) => (
                  <span key={s} className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-md">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>

      {hovered && (
        <div
          className="absolute left-full top-0 ml-3 z-50 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden pointer-events-none"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
        >
          <div className="relative bg-gray-50 overflow-hidden" style={{ height: 300 }}>
            <div className="absolute inset-0 flex items-start justify-center overflow-hidden">
              <TemplateThumbnail template={template} scale={0.31} />
            </div>
          </div>
          <div className="p-3">
            <div className="font-bold text-sm text-gray-900 mb-1">{template.name}</div>
            <p className="text-xs text-gray-500 leading-relaxed">{template.description}</p>
            <div className="mt-2 flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: template.accentColor }}
              />
              <span className="text-[10px] text-gray-400">{template.pageSize ?? 'A4'} · {template.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function Templates() {
  const [search, setSearch] = useState('');
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'recommended' | 'az' | 'newest'>('recommended');
  const [sectorFilter, setSectorFilter] = useState<'all' | string>('all');
  const [domainFilter, setDomainFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');

  // ─── Dynamic sector data from registry ──────────────────────────────────────
  const sectorKeys = SECTOR_KEYS; // all sector keys
  const sectorOptions = ['All', ...sectorKeys.map(key => getSectorLabel(key))];
  const sectorSelected = sectorFilter === 'all' ? ['All'] : [getSectorLabel(sectorFilter)];

  const currentSector = sectorFilter !== 'all' ? getSector(sectorFilter) : null;
  const domains = currentSector ? currentSector.domains : [];
  const roleMap = currentSector ? currentSector.roleMap : {};
  // const levels = currentSector ? currentSector.levels || [] : []; // if your registry has levels, else empty

  const roles = domainFilter ? roleMap[domainFilter] || [] : [];

  const handleSectorSelect = (val: string) => {
    if (val === 'All') {
      setSectorFilter('all');
    } else {
      const key = sectorKeys.find(k => getSectorLabel(k) === val);
      setSectorFilter(key || 'all');
    }
    setDomainFilter('');
    setRoleFilter('');
    setLevelFilter('');
  };

  const handleSectorClear = () => {
    setSectorFilter('all');
    setDomainFilter('');
    setRoleFilter('');
    setLevelFilter('');
  };

  const toggleFilter = (val: string, selected: string[], setSelected: (v: string[]) => void) => {
    setSelected(selected.includes(val) ? selected.filter((x) => x !== val) : [...selected, val]);
  };

  const filteredTemplates = TEMPLATES.filter((t) => {
    const matchSearch =
      !search ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.style.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    if (sectorFilter !== 'all' && t.sector !== sectorFilter) return false;
    if (domainFilter && t.domain !== domainFilter) return false;
    if (roleFilter && t.jobRole !== roleFilter) return false;
    if (levelFilter && t.level !== levelFilter) return false;
    const matchStyle = selectedStyles.length === 0 || t.style.some((s) => selectedStyles.includes(s));
    return matchSearch && matchStyle;
  }).slice().sort((a, b) => {
    if (sortBy === 'az') return a.name.localeCompare(b.name);
    if (sortBy === 'newest') return b.id.localeCompare(a.id);
    return 0;
  });

  const hasActiveFilters = selectedStyles.length > 0;
  const templateCount = TEMPLATES.length;
  const sectorCount = SECTOR_KEYS.length;

  const clearAll = () => {
    setSelectedStyles([]);
    setSearch('');
    setSortBy('recommended');
    setSectorFilter('all');
    setDomainFilter('');
    setRoleFilter('');
    setLevelFilter('');
  };

  const activeFilters = [];
  if (sectorFilter !== 'all') activeFilters.push(getSectorLabel(sectorFilter));
  if (domainFilter) activeFilters.push(domainFilter);
  if (roleFilter) activeFilters.push(roleFilter);
  if (levelFilter) activeFilters.push(levelFilter);

  const sectorLabel = sectorFilter !== 'all' ? getSectorLabel(sectorFilter) : '';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC', fontFamily: 'Inter, sans-serif' }}>
      {/* Upper Hero Section */}
      <div 
        className="relative overflow-hidden border-b border-gray-100 py-20 md:py-24" 
        style={{ background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #EEF2FF 100%)' }}
      >
        {/* Subtle decorative dot pattern overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{ 
            backgroundImage: 'radial-gradient(#2563EB 0.75px, transparent 0.75px)', 
            backgroundSize: '16px 16px' 
          }}
        />

        {/* Decorative background shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute -top-12 -right-12 w-80 h-80 rounded-full opacity-20 filter blur-3xl"
            style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
          />
          <div 
            className="absolute -bottom-8 left-1/3 w-64 h-64 rounded-full opacity-15 filter blur-2xl"
            style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left side: content & stats */}
            <div className="max-w-3xl flex-1">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-3">
                Templates
              </h1>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-2xl mb-8" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Browse and customize professional, industry-specific offer letter templates designed for every role and organization.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
                <div className="bg-white/75 backdrop-blur-sm p-5 rounded-2xl border border-blue-100/50 shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900 leading-tight">{sectorCount}</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Sectors</div>
                  </div>
                </div>

                <div className="bg-white/75 backdrop-blur-sm p-5 rounded-2xl border border-purple-100/50 shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900 leading-tight">{templateCount}</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Templates</div>
                  </div>
                </div>

                <div className="bg-white/75 backdrop-blur-sm p-5 rounded-2xl border border-amber-100/50 shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-gray-900 leading-tight">Ready</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">To Customize</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: premium mockup illustration */}
            <div className="hidden lg:flex items-center justify-center flex-1 max-w-sm">
              <div 
                className="relative w-64 h-85 bg-white rounded-2xl border border-gray-100/80 shadow-2xl p-5 overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500"
                style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08)' }}
              >
                {/* Top accent bar */}
                <div className="w-full h-1.5 rounded-full mb-6" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }} />
                
                {/* Document lines */}
                <div className="w-2/3 h-3 bg-gray-100 rounded-md mb-4" />
                <div className="w-full h-2 bg-gray-50 rounded-md mb-2" />
                <div className="w-5/6 h-2 bg-gray-50 rounded-md mb-2" />
                <div className="w-full h-2 bg-gray-50 rounded-md mb-6" />
                
                <div className="w-1/2 h-3 bg-gray-100 rounded-md mb-4" />
                <div className="w-full h-2 bg-gray-50 rounded-md mb-2" />
                <div className="w-4/5 h-2 bg-gray-50 rounded-md mb-8" />
                
                {/* Signature block */}
                <div className="flex justify-between items-end mt-auto">
                  <div className="space-y-1.5">
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full" />
                    <div className="w-20 h-0.5 bg-gray-200/80 rounded-full" />
                  </div>
                  {/* Signed check badge */}
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100 shadow-sm">
                    <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Sticky header (logo, search, view toggles, sector dropdown, filter pills) ─── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-3.5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Search and Main Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto flex-1">
              <div className="relative flex-1 max-w-md w-full min-w-[200px]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search templates..."
                  className="w-full pl-10 pr-10 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <DropdownFilter
                label="Sector"
                options={sectorOptions}
                selected={sectorSelected}
                onSelect={handleSectorSelect}
                onClear={handleSectorClear}
                multiSelect={false}
              />

              <DropdownFilter
                label="Style"
                options={STYLES}
                selected={selectedStyles}
                onSelect={(v) => toggleFilter(v, selectedStyles, setSelectedStyles)}
                onClear={() => setSelectedStyles([])}
              />

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="font-medium">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-400 text-gray-700 font-medium"
                >
                  <option value="recommended">Recommended</option>
                  <option value="az">A–Z</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Layout Toggles */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl flex-shrink-0 w-full lg:w-auto justify-center lg:justify-end">
              <button onClick={() => setViewMode('grid')} className="p-1.5 rounded-lg transition-all" style={{ backgroundColor: viewMode === 'grid' ? 'white' : 'transparent', color: viewMode === 'grid' ? '#2563EB' : '#6B7280', boxShadow: viewMode === 'grid' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('list')} className="p-1.5 rounded-lg transition-all" style={{ backgroundColor: viewMode === 'list' ? 'white' : 'transparent', color: viewMode === 'list' ? '#2563EB' : '#6B7280', boxShadow: viewMode === 'list' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active chips row */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-2.5 border-t border-gray-100">
              <span className="text-xs font-semibold text-gray-500">Active:</span>
              {activeFilters.map((filter) => (
                <span key={filter} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
                  {filter}
                  <button
                    onClick={() => {
                      if (filter === getSectorLabel(sectorFilter)) {
                        setSectorFilter('all');
                        setDomainFilter('');
                        setRoleFilter('');
                        setLevelFilter('');
                      } else if (filter === domainFilter) {
                        setDomainFilter('');
                        setRoleFilter('');
                        setLevelFilter('');
                      } else if (filter === roleFilter) {
                        setRoleFilter('');
                        setLevelFilter('');
                      } else if (filter === levelFilter) {
                        setLevelFilter('');
                      }
                    }}
                    className="hover:text-blue-800"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </span>
              ))}
              <button onClick={clearAll} className="text-xs text-red-500 hover:underline">Clear all</button>
            </div>
          )}
        </div>
      </div>

      {/* ─── Main content area (banner + templates) ───────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* ─── Purple sector banner (now scrolls away) ────────────────────── */}
        {sectorFilter !== 'all' && domains.length > 0 && (
          <div className="mb-8 bg-[#FAF9FE] border border-purple-100/70 rounded-2xl overflow-hidden shadow-xs">
            {/* Header with purple gradient */}
            <div className="bg-gradient-to-r from-[#6366F1] to-[#4F46E5] text-white px-5 py-3.5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold tracking-wide flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-200" />
                  {sectorLabel} — Find Your Template
                </h2>
                <div className="text-[11px] text-purple-100/90 font-medium mt-0.5 flex items-center gap-1">
                  <span>{domainFilter || 'Pick a Domain'}</span>
                  {domainFilter && (
                    <>
                      <span>›</span>
                      <span className="text-white font-semibold">Step 2: Pick a job role</span>
                    </>
                  )}
                </div>
              </div>
              <button onClick={clearAll} className="text-xs font-semibold bg-white/10 hover:bg-white/25 border border-white/20 px-3 py-1 rounded-lg transition-all">
                ✕ Reset
              </button>
            </div>

            {/* Inner content */}
            <div className="p-5 space-y-6">
              {/* Step 1: Domain */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">1</span>
                  <span className="text-xs font-extrabold text-gray-600 tracking-wider uppercase">Select Domain</span>
                  {domainFilter && (
                    <span className="text-[11px] font-bold text-cyan-700 bg-cyan-50 border border-cyan-200 rounded-md px-2 py-0.5 flex items-center gap-1">
                      <Cloud className="w-3 h-3 text-cyan-600" /> {domainFilter} <Check className="w-3 h-3 text-cyan-600" />
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                  {domains.map((domain, index) => {
                    const isSelected = domain === domainFilter;
                    const Icon = getDomainIcon(domain);
                    const color = getColor(index);
                    return (
                      <button
                        key={domain}
                        onClick={() => {
                          setDomainFilter(isSelected ? '' : domain);
                          setRoleFilter('');
                          setLevelFilter('');
                        }}
                        className={`relative p-3.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all h-[115px] ${
                          isSelected 
                            ? `border-${color.border} bg-${color.bg} text-${color.text} shadow-sm z-10`
                            : 'border-gray-200/60 bg-white hover:border-gray-300 text-gray-700 hover:shadow-xs'
                        }`}
                        style={{
                          borderColor: isSelected ? color.border : '#E5E7EB',
                          backgroundColor: isSelected ? color.bg : 'white',
                          color: isSelected ? color.text : '#374151',
                        }}
                      >
                        <Icon 
                          className={`w-6 h-6 mb-3 ${isSelected ? '' : 'text-gray-400'}`}
                          style={{ color: isSelected ? color.text : undefined }}
                        />
                        <span className={`text-sm font-semibold tracking-tight block w-full line-clamp-2 whitespace-normal ${isSelected ? '' : 'text-gray-700'}`}>
                          {domain}
                        </span>
                        {isSelected && (
                          <div className="absolute top-1 right-1 bg-white rounded-full p-0.5 shadow-sm">
                            <Check className="w-2.5 h-2.5 text-blue-600 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Job Role (pill style) */}
              {domainFilter && roles.length > 0 && (
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-purple-500 text-white font-bold text-[10px] flex items-center justify-center">2</span>
                    <span className="text-xs font-extrabold text-gray-600 tracking-wider uppercase">Select Job Role</span>
                    <span className="text-[11px] text-gray-400 font-medium">— within {domainFilter}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {roles.map((role, index) => {
                      const isSelected = role === roleFilter;
                      const color = getColor(index + domains.length);
                      return (
                        <button
                          key={role}
                          onClick={() => {
                            setRoleFilter(isSelected ? '' : role);
                            setLevelFilter('');
                          }}
                          className={`px-4 py-1.5 rounded-full border text-xs font-semibold tracking-tight transition-all ${
                            isSelected
                              ? 'border-purple-500 bg-purple-50 text-purple-700 font-bold ring-1 ring-purple-400'
                              : 'border-purple-300 bg-white hover:bg-purple-50/50 text-purple-600'
                          }`}
                          style={{
                            borderColor: isSelected ? color.border : '#D8B4FE',
                            backgroundColor: isSelected ? color.bg : 'white',
                            color: isSelected ? color.text : '#6D28D9',
                          }}
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-500 mr-2" />
                          {role}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Career Level (grid cards) – commented out as per your request */}
              {/* ... (commented) ... */}
            </div>

            {/* Active indicator bar */}
            <div className="bg-[#EFF2FE]/60 border-t border-purple-100/50 px-5 py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-gray-600 font-medium text-[11px]">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>ACTIVE:</span>
                <span className="bg-blue-600 text-white font-bold px-2.5 py-0.5 rounded-md text-[10px] tracking-tight uppercase">
                  {domainFilter || 'None Selected'}
                </span>
                {roleFilter && (
                  <span className="bg-purple-600 text-white font-bold px-2.5 py-0.5 rounded-md text-[10px] tracking-tight uppercase">
                    {roleFilter}
                  </span>
                )}
                {levelFilter && (
                  <span className="bg-indigo-600 text-white font-bold px-2.5 py-0.5 rounded-md text-[10px] tracking-tight uppercase">
                    {levelFilter}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── Template results ────────────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <h2 className="text-base font-bold text-gray-900">
              Showing {filteredTemplates.length} Template{filteredTemplates.length !== 1 ? 's' : ''}
              {activeFilters.length > 0 && (
                <span className="text-gray-500 font-normal ml-1">
                  for {activeFilters.join(' · ')}
                </span>
              )}
              {(search || hasActiveFilters) && (
                <span className="text-gray-500 font-normal ml-1">
                  {search ? `matching "${search}"` : 'after filters'}
                </span>
              )}
            </h2>
          </div>
        </div>

        {filteredTemplates.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #EFF6FF, #F5F3FF)' }}>
              <Search className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">No templates found</h3>
            <p className="text-sm text-gray-500 max-w-xs mb-4">Try different search terms or clear your filters to see all templates.</p>
            <button onClick={clearAll} className="px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
              Clear all filters
            </button>
          </div>
        )}

        {viewMode === 'grid' && filteredTemplates.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filteredTemplates.map((template) => (
              <TemplatePreviewCard key={template.id} template={template} />
            ))}
          </div>
        )}

        {viewMode === 'list' && filteredTemplates.length > 0 && (
          <div className="space-y-3">
            {filteredTemplates.map((template) => (
              <Link
                key={template.id}
                to={`/editor/${template.id}`}
                className="flex items-center gap-5 bg-white rounded-2xl border border-gray-100 p-4 hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="w-24 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0 border border-gray-100 relative">
                  <div className="absolute inset-0 flex items-start justify-center overflow-hidden">
                    <TemplateThumbnail template={template} scale={0.12} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-bold text-gray-900 truncate">{template.name}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white flex-shrink-0" style={{ backgroundColor: template.accentColor }}>
                      {template.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{template.description}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">{template.pageSize ?? 'A4'}</span>
                    {template.style.map((s) => (
                      <span key={s} className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full flex-shrink-0 border-2 border-white shadow-md" style={{ backgroundColor: template.accentColor }} />
                <div className="px-4 py-2 rounded-xl text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  Use →
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}