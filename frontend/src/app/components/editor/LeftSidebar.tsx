import { useState, useRef } from 'react';
import {
  LayoutTemplate, Square, Type, Star, Upload,
  Wrench, Grid3x3, Image, Plus,
  Search, ChevronRight, ClipboardList, FileStack,
  Hash, Mail, Phone, MapPin, Globe, User, Building,
  Calendar, DollarSign,
} from 'lucide-react';
import { Template, CanvasElement } from '../../types/editor';
import { TEMPLATES } from '../../data/templates';
import { TemplateThumbnail } from '../templates/TemplateThumbnail';
import { FillPanel } from './FillPanel';
import { LayersPanel } from './LayersPanel';

type Tab = 'templates' | 'elements' | 'text' | 'brand' | 'uploads' | 'tools' | 'apps' | 'fill' | 'layers';

interface Props {
  currentTemplateId: string;
  onSwitchTemplate: (template: Template) => void;
  onAddElement: (el: Partial<CanvasElement>) => void;
  onUploadImage: (src: string) => void;
  elements: CanvasElement[];
  selectedId: string | null;
  multiSelectedIds: string[];
  onUpdateElement: (id: string, changes: Partial<CanvasElement>) => void;
  onSelectElement: (id: string) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onMoveForward: (id: string) => void;
  onMoveBack: (id: string) => void;
}



const TEXT_PRESETS = [
  { label: 'Add a heading', fontSize: 28, fontWeight: '700', color: '#111827', fontFamily: 'Inter', height: 44, content: 'Add a heading' },
  { label: 'Add a subheading', fontSize: 18, fontWeight: '600', color: '#374151', fontFamily: 'Inter', height: 32, content: 'Add a subheading' },
  { label: 'Add a little bit of body text', fontSize: 12, fontWeight: '400', color: '#374151', fontFamily: 'Open Sans', height: 60, lineHeight: 1.8, content: 'Add body text here' },
];

const SMART_FIELDS = [
  { icon: User,        label: 'Candidate Name', content: '[Candidate Full Name]' },
  { icon: Building,    label: 'Company Name',   content: '[Company Name]' },
  { icon: Hash,        label: 'Job Title',       content: '[Job Title]' },
  { icon: Calendar,    label: 'Start Date',      content: '[Start Date]' },
  { icon: DollarSign,  label: 'Salary',          content: '$[Annual Salary] per annum' },
  { icon: Mail,        label: 'HR Email',        content: 'hr@company.com' },
  { icon: Phone,       label: 'HR Phone',        content: '+1 (555) 123-4567' },
  { icon: MapPin,      label: 'Address',         content: '123 Main Street, City, State' },
  { icon: Globe,       label: 'Website',         content: 'www.company.com' },
];



const STYLE_FILTERS = ['All', 'Modern', 'Professional', 'Corporate', 'Minimalist', 'Creative'];

// Left icon rail tab definitions (Canva-style)
const PRIMARY_TABS = [
  { id: 'templates' as Tab, icon: LayoutTemplate, label: 'Templates' },
  { id: 'elements'  as Tab, icon: Square,         label: 'Elements'  },
  { id: 'text'      as Tab, icon: Type,            label: 'Text'      },
  { id: 'brand'     as Tab, icon: Star,            label: 'Brand'     },
  { id: 'uploads'   as Tab, icon: Upload,          label: 'Uploads'   },
];

const SECONDARY_TABS = [
  { id: 'fill'    as Tab, icon: ClipboardList, label: 'Offer Details'    },
  { id: 'layers'  as Tab, icon: FileStack,     label: 'Layers'  },
  { id: 'apps'    as Tab, icon: Grid3x3,       label: 'Apps'    },
];

export function LeftSidebar({
  currentTemplateId, onSwitchTemplate, onAddElement, onUploadImage,
  elements, selectedId, multiSelectedIds, onUpdateElement, onSelectElement,
  onDeleteElement, onDuplicateElement, onMoveForward, onMoveBack,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('fill');
  const [panelOpen, setPanelOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [styleFilter, setStyleFilter] = useState('All');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [brandInfo, setBrandInfo] = useState({ companyName: '', hrContact: '', hrEmail: '', website: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allTabs = [...PRIMARY_TABS, ...SECONDARY_TABS];

  const handleTabClick = (tab: Tab) => {
    if (activeTab === tab) setPanelOpen(!panelOpen);
    else { setActiveTab(tab); setPanelOpen(true); }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedImages(p => [url, ...p]);
    onUploadImage(url);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const filteredTemplates = TEMPLATES.filter(t => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.style.some(s => s.toLowerCase().includes(q));
    const matchStyle = styleFilter === 'All' || t.style.includes(styleFilter);
    return matchSearch && matchStyle;
  });

  return (
    <div className="flex h-full flex-shrink-0" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* ── Icon Rail ── */}
      <div
        className="w-[76px] flex flex-col items-center py-2 overflow-y-auto flex-shrink-0"
        style={{ backgroundColor: '#fff', borderRight: '1px solid #e5e7eb' }}
      >
        {/* Primary tabs */}
        <div className="w-full flex flex-col items-center gap-0.5 mb-3">
          {PRIMARY_TABS.map(({ id, icon: Icon, label }) => {
            const isActive = activeTab === id && panelOpen;
            return (
              <button
                key={id}
                onClick={() => handleTabClick(id)}
                className="w-[60px] flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-all"
                style={{
                  backgroundColor: isActive ? '#EFF6FF' : 'transparent',
                  color: isActive ? '#2563EB' : '#4B5563',
                }}
                title={label}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
                <span className="text-[10px] font-medium leading-none">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-10 h-px bg-gray-200 mb-3" />

        {/* Secondary tabs */}
        <div className="w-full flex flex-col items-center gap-0.5">
          {SECONDARY_TABS.map(({ id, icon: Icon, label }) => {
            const isActive = activeTab === id && panelOpen;
            return (
              <button
                key={id}
                onClick={() => handleTabClick(id)}
                className="w-[60px] flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-all"
                style={{
                  backgroundColor: isActive ? '#EFF6FF' : 'transparent',
                  color: isActive ? '#2563EB' : '#4B5563',
                }}
                title={label}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
                <span className="text-[10px] font-medium leading-none">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Slide-out Panel ── */}
      {panelOpen && (
        <div
          className="flex flex-col h-full bg-white overflow-hidden flex-shrink-0"
          style={{ width: 290, borderRight: '1px solid #e5e7eb' }}
        >
          {/* Panel header */}
          <div className="px-3 py-3 border-b border-gray-100 flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-bold text-gray-900">
                {activeTab === 'templates' && 'Templates'}
                {activeTab === 'elements'  && 'Elements'}
                {activeTab === 'text'      && 'Text'}
                {activeTab === 'brand'     && 'Brand'}
                {activeTab === 'uploads'   && 'Uploads'}
                {activeTab === 'fill'      && 'Offer Details'}
                {activeTab === 'layers'    && 'Layers'}
                {activeTab === 'apps'      && 'Apps'}
              </span>
              <button onClick={() => setPanelOpen(false)} className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Templates: search + filters */}
            {activeTab === 'templates' && (
              <div className="space-y-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search templates…"
                    className="w-full pl-8 pr-3 py-1.5 text-[12px] border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:bg-white"
                  />
                </div>
                <div className="flex gap-1 overflow-x-auto pb-0.5 scrollbar-hide">
                  {STYLE_FILTERS.map(f => (
                    <button
                      key={f}
                      onClick={() => setStyleFilter(f)}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap transition-all flex-shrink-0"
                      style={{
                        backgroundColor: styleFilter === f ? '#2563EB' : '#F3F4F6',
                        color: styleFilter === f ? '#fff' : '#6B7280',
                      }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Text: add button */}
            {activeTab === 'text' && (
              <button
                onClick={() => onAddElement({ type: 'text', x: 40, y: 400, width: 400, height: 30, content: 'Click to edit', fontSize: 14, fontWeight: '400', color: '#374151', fontFamily: 'Inter' })}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-[13px] font-semibold text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
              >
                <Plus className="w-4 h-4" /> Add a text box
              </button>
            )}

            {/* Uploads: upload button */}
            {activeTab === 'uploads' && (
              <>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-[13px] font-semibold text-gray-700 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all"
                >
                  <Upload className="w-4 h-4" /> Upload files
                </button>
              </>
            )}
          </div>

          {/* Panel body */}
          <div className="flex-1 overflow-y-auto">

            {/* TEMPLATES */}
            {activeTab === 'templates' && (
              <div className="p-2 space-y-2">
                {filteredTemplates.length === 0 ? (
                  <div className="text-center py-10 text-[12px] text-gray-400">No templates found</div>
                ) : filteredTemplates.map(tmpl => {
                  const isActive = currentTemplateId === tmpl.id;
                  return (
                    <button
                      key={tmpl.id}
                      onClick={() => onSwitchTemplate(tmpl)}
                      className="w-full text-left rounded-xl overflow-hidden border-2 transition-all hover:shadow-md group"
                      style={{ borderColor: isActive ? tmpl.accentColor : '#E5E7EB', boxShadow: isActive ? `0 0 0 2px ${tmpl.accentColor}33` : undefined }}
                    >
                      <div className="relative overflow-hidden bg-gray-50" style={{ height: 90 }}>
                        <div className="absolute inset-0 flex items-start justify-center overflow-hidden">
                          <TemplateThumbnail template={tmpl} scale={0.24} />
                        </div>
                        {!isActive && (
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-[11px] font-bold bg-blue-500 px-3 py-1 rounded-lg shadow">Use template</span>
                          </div>
                        )}
                        {isActive && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center shadow">
                            <svg viewBox="0 0 10 8" className="w-2.5 h-2.5" fill="none">
                              <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        )}
                        <div className="absolute top-2 left-2">
                          <span className="px-1.5 py-0.5 rounded text-[8px] font-bold text-white" style={{ backgroundColor: tmpl.accentColor + 'CC' }}>
                            {tmpl.style[0]}
                          </span>
                        </div>
                      </div>
                      <div className="px-2.5 py-2 bg-white flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: tmpl.accentColor }} />
                        <span className="text-[11px] font-medium text-gray-800 truncate">{tmpl.name}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* ELEMENTS */}
            {activeTab === 'elements' && (
              <div className="p-3 space-y-5">
                {/* Lines */}
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Lines</p>
                  <div className="space-y-1">
                    {[{ sw: 1 }, { sw: 2 }, { sw: 4 }, { sw: 2, color: '#2563EB' }].map((l, i) => (
                      <button
                        key={i}
                        onClick={() => onAddElement({ type: 'line', x: 40, y: 400, width: 400, height: l.sw, stroke: l.color ?? '#9CA3AF', strokeWidth: l.sw })}
                        className="w-full px-3 py-2 flex items-center gap-3 rounded-lg border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all"
                      >
                        <div className="w-8 flex items-center flex-shrink-0">
                          <div className="w-full" style={{ height: Math.min(l.sw, 4), backgroundColor: l.color ?? '#9CA3AF' }} />
                        </div>
                        <span className="text-[11px] text-gray-600">{l.sw === 1 ? 'Thin' : l.sw === 2 && !l.color ? 'Medium' : l.sw === 4 ? 'Thick' : 'Accent'} line</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Image placeholders */}
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Frames</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Logo Frame', w: 80, h: 80, br: 8 },
                      { label: 'Banner Frame', w: 400, h: 100, br: 6 },
                      { label: 'Photo Frame', w: 200, h: 150, br: 8 },
                    ].map(item => (
                      <button key={item.label} onClick={() => onAddElement({ type: 'image', x: 100, y: 300, width: item.w, height: item.h, isPlaceholder: true, fill: '#E5E7EB', borderRadius: item.br })}
                        className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all group"
                      >
                        <Image className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                        <span className="text-[9px] text-gray-500 group-hover:text-blue-600">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TEXT */}
            {activeTab === 'text' && (
              <div className="p-3 space-y-4">
                {/* Text style presets */}
                <div className="space-y-1">
                  {TEXT_PRESETS.map(p => (
                    <button key={p.label}
                      onClick={() => onAddElement({ type: 'text', x: 40, y: 400, width: 400, height: p.height, content: p.content, fontSize: p.fontSize, fontWeight: p.fontWeight, color: p.color, fontFamily: p.fontFamily, lineHeight: (p as any).lineHeight })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                    >
                      <div style={{ fontFamily: p.fontFamily, fontSize: Math.min(p.fontSize * 0.65, 18), fontWeight: p.fontWeight, color: p.color }}>
                        {p.label}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Font pairings */}
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Font Styles</p>
                  <div className="space-y-1">
                    {['Inter', 'Playfair Display', 'Montserrat', 'Open Sans', 'Georgia', 'Raleway'].map(f => (
                      <button key={f}
                        onClick={() => onAddElement({ type: 'text', x: 40, y: 400, width: 400, height: 28, content: 'The quick brown fox', fontSize: 13, color: '#374151', fontFamily: f })}
                        className="w-full px-3 py-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all text-left"
                      >
                        <div style={{ fontFamily: f, fontSize: 13, color: '#374151' }}>The quick brown fox</div>
                        <div className="text-[9px] text-gray-400 mt-0.5">{f}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Smart field inserts */}
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Smart fields</p>
                  <div className="space-y-0.5">
                    {SMART_FIELDS.map(({ icon: Icon, label, content }) => (
                      <button key={label}
                        onClick={() => onAddElement({ type: 'text', x: 40, y: 400, width: 400, height: 22, content, fontSize: 11, fontWeight: '400', color: '#374151', fontFamily: 'Open Sans' })}
                        className="w-full px-3 py-2 flex items-center gap-2.5 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group"
                      >
                        <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-500 flex-shrink-0" />
                        <span className="text-[11px] text-gray-700 flex-1 text-left">{label}</span>
                        <Plus className="w-3 h-3 text-gray-300 group-hover:text-blue-500 flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BRAND */}
            {activeTab === 'brand' && (
              <div className="p-3 space-y-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 text-purple-500" />
                    <span className="text-[12px] font-bold text-gray-800">Brand Kit</span>
                  </div>
                  <p className="text-[10px] text-gray-500 leading-relaxed">Manage your company colors, fonts and logo for consistent branding.</p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Brand Colors</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {['#1E3A8A','#2563EB','#7C3AED','#059669','#DC2626','#D97706','#0D9488'].map(c => (
                      <button key={c}
                        onClick={() => onAddElement({ type: 'rect', x: 40, y: 400, width: 200, height: 60, fill: c })}
                        className="w-9 h-9 rounded-xl border-2 border-white shadow-md hover:scale-110 transition-transform"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                    <button className="w-9 h-9 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-blue-400 transition-colors">
                      <Plus className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Company info</p>
                  <div className="space-y-2">
                    {[
                      { label: 'Company name', ph: 'ACME Corporation', key: 'companyName' as const },
                      { label: 'HR Contact', ph: 'Jane Doe', key: 'hrContact' as const },
                      { label: 'HR Email', ph: 'hr@company.com', key: 'hrEmail' as const },
                      { label: 'Website', ph: 'www.company.com', key: 'website' as const },
                    ].map(({ label, ph, key }) => (
                      <div key={label}>
                        <label className="text-[10px] font-semibold text-gray-500 block mb-0.5">{label}</label>
                        <input
                          type="text"
                          placeholder={ph}
                          value={brandInfo[key]}
                          onChange={e => setBrandInfo(prev => ({ ...prev, [key]: e.target.value }))}
                          className="w-full px-2.5 py-2 text-[12px] border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* UPLOADS */}
            {activeTab === 'uploads' && (
              <div className="p-3 space-y-3">
                {uploadedImages.length === 0 ? (
                  <div className="py-10 flex flex-col items-center text-center gap-2">
                    <Upload className="w-8 h-8 text-gray-300" />
                    <p className="text-[12px] text-gray-500">Your uploads appear here</p>
                    <p className="text-[10px] text-gray-400">PNG, JPG, GIF, SVG, WEBP</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-1.5">
                    {uploadedImages.map((src, i) => (
                      <button key={i}
                        onClick={() => onAddElement({ type: 'image', src, isPlaceholder: false, x: 100, y: 300, width: 150, height: 100, objectFit: 'contain' })}
                        className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-blue-400 transition-all bg-gray-100"
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* FILL */}
            {activeTab === 'fill' && (
              <FillPanel
                elements={elements}
                selectedId={selectedId}
                onUpdateElement={onUpdateElement}
                onSelectElement={onSelectElement}
              />
            )}

            {/* LAYERS */}
            {activeTab === 'layers' && (
              <LayersPanel
                elements={elements}
                selectedId={selectedId}
                multiSelectedIds={multiSelectedIds}
                onUpdateElement={onUpdateElement}
                onSelectElement={onSelectElement}
                onDeleteElement={onDeleteElement}
                onDuplicateElement={onDuplicateElement}
                onMoveForward={onMoveForward}
                onMoveBack={onMoveBack}
              />
            )}



            {/* APPS */}
            {activeTab === 'apps' && (
              <div className="p-3">
                <div className="grid grid-cols-2 gap-2">
                  {['AI Writer','Signature'].map(app => {
                    const isAi = app === 'AI Writer';
                    return (
                      <button
                        key={app}
                        onClick={() => {
                          if (isAi) {
                            alert("AI-powered document improvements are coming soon.");
                          }
                        }}
                        className="relative flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
                      >
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                          <span className="text-lg">✦</span>
                        </div>
                        <span className="text-[10px] font-medium text-gray-700">{app}</span>
                        {isAi && (
                          <span className="absolute -top-1.5 -right-2 px-1.5 py-0.5 text-[6px] font-bold text-white bg-purple-600 rounded-full uppercase tracking-wider shadow-sm whitespace-nowrap">
                            Coming Soon
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
