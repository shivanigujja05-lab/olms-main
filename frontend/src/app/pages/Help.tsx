import { useState } from 'react';
import {
  ChevronDown, ChevronRight, Search, Book, MessageCircle,
  Zap, HelpCircle, Sparkles, Undo2, Layers, Upload, Download
} from 'lucide-react';

const GETTING_STARTED = [
  {
    step: '1',
    title: 'Browse and select a template',
    desc: 'Explore curated designs tailored for various job roles on the Templates page. Click "Use Template" to import the template structure directly onto your editor canvas.'
  },
  {
    step: '2',
    title: 'Customize the offer letter layout',
    desc: 'Position and resize text boxes, line dividers, and branding backgrounds on the canvas using drag handles. Adjust fonts, spacing, alignments, and element opacity using the formatting toolbar.'
  },
  {
    step: '3',
    title: 'Edit text inline on the canvas',
    desc: 'Double-click directly on any text element on the canvas to customize its wording inline. Word wrapping and heights adjust dynamically to give you immediate visual feedback.'
  },
  {
    step: '4',
    title: 'Upload logos and signatures',
    desc: 'Go to the "Uploads" tab in the left sidebar, upload company logos or signatures, and place them on the page. Use the image toolbar to adjust borders or shapes (Square, Rounded, Circle).'
  },
  {
    step: '5',
    title: 'Use the Offer Details panel',
    desc: 'Switch to the "Offer Details" tab in the left sidebar to update salary variables, candidate names, job titles, and company details in one form. The canvas elements will immediately synchronize.'
  },
  {
    step: '6',
    title: 'Preview and download documents',
    desc: 'Switch to "Preview" mode to review the document as it will appear to candidates. Finally, click the "Export" button in the top toolbar to download your offer letter as a high-quality PDF or PNG.'
  }
];

const QUICK_TIPS = [
  {
    title: 'Double-click to edit text',
    desc: 'To edit canvas wording, just double-click any text layer to change it inline.',
    icon: Zap,
    color: '#3B82F6',
    bg: '#EFF6FF'
  },
  {
    title: 'Use Undo/Redo commands',
    desc: 'Easily revert edits with the Undo/Redo buttons in the top toolbar, or standard keyboard shortcuts (Ctrl+Z / Ctrl+Y).',
    icon: Undo2,
    color: '#8B5CF6',
    bg: '#F5F3FF'
  },
  {
    title: 'Order layers for backdrops',
    desc: 'Use the Layers panel in the sidebar to drag elements up or down, or use the "Bring Forward" / "Send Backward" toolbar buttons to prevent shapes from overlapping text.',
    icon: Layers,
    color: '#EC4899',
    bg: '#FDF2F8'
  },
  {
    title: 'Upload signature images',
    desc: 'Upload transparent PNG signature images through the Uploads panel to position signatures perfectly over designated sign-off lines.',
    icon: Upload,
    color: '#059669',
    bg: '#ECFDF5'
  },
  {
    title: 'PDF & PNG download formats',
    desc: 'Export your completed letters as a PDF for formal distribution, or save them as PNG images for quick visual updates.',
    icon: Download,
    color: '#D97706',
    bg: '#FFFBEB'
  }
];

const FAQS = [
  {
    q: 'How do I create a new offer letter?',
    a: 'Go to the Templates page, browse available designs, click "Use Template" on the template that fits your role, and the editor canvas will initialize with that document structure.'
  },
  {
    q: 'How do I edit text in the template?',
    a: 'Click once on a text element to select it, then double-click to enter editing mode. Type directly on the canvas. Click outside the bounding box or press Escape to finalize your edits.'
  },
  {
    q: 'Can I upload my company logo?',
    a: 'Yes. In the editor sidebar, open the "Uploads" panel, click the upload button to select your image file (SVG, PNG, or JPG), and once uploaded, place it on the canvas.'
  },
  {
    q: 'How do I add a signature?',
    a: 'Upload your signature image in the "Uploads" tab in the left sidebar. Place it onto the document and drag it over the signature lines in the footer.'
  },
  {
    q: 'How do I download my offer letter?',
    a: 'Click the "Export" button in the top toolbar. A modal will open letting you select your preferred file format (PDF or PNG). Choose a format and click Download.'
  },
  {
    q: 'Can I add multiple pages?',
    a: 'Yes. Click the "Add Page" button in the editor. OLMS will automatically duplicate the company header (logo, title, header border) and footer (signatures, page branding) elements to keep your document brand-consistent, while providing a blank content body area.'
  },
  {
    q: 'How do I duplicate or delete elements?',
    a: 'Select the element on the canvas. Click the trash icon on the floating toolbar to delete, or click the duplicate icon (overlapping sheets) to clone it. You can also press Delete/Backspace to remove, and Ctrl+D to duplicate.'
  },
  {
    q: 'Can I share my document with others?',
    a: 'Yes. Click the "Share" button in the top toolbar to open the collaboration settings. You can copy a shareable link to your clipboard. Since you are in local development mode, the link references localhost and will be fully public once deployed.'
  }
];

const ROADMAP = [
  {
    title: 'AI-Powered Content Generation',
    desc: 'Auto-write and polish offer terms, generate standard clauses, and tune formatting tone using advanced AI assistants.',
    badgeText: 'Coming Soon'
  },
  {
    title: 'Real-Time Collaboration',
    desc: 'Edit templates and documents concurrently with other members of your HR team with live cursors and change indicators.',
    badgeText: 'Coming Soon'
  },
  {
    title: 'Email Invitations',
    desc: 'Directly send customized links and email invites to candidates and hiring managers to review and sign document pages.',
    badgeText: 'Coming Soon'
  },
  {
    title: 'Advanced Document Analytics',
    desc: 'Receive automated notifications when candidates view, print, accept, or reject their offer letters.',
    badgeText: 'Coming Soon'
  }
];

type TabId = 'started' | 'tips' | 'faqs' | 'roadmap';

export default function Help() {
  const [activeTab, setActiveTab] = useState<TabId>('started');
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const matchedFaqs = FAQS.filter(
    (f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );
  const matchedTips = QUICK_TIPS.filter(
    (t) => t.title.toLowerCase().includes(query.toLowerCase()) || t.desc.toLowerCase().includes(query.toLowerCase())
  );
  const matchedSteps = GETTING_STARTED.filter(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.desc.toLowerCase().includes(query.toLowerCase())
  );

  const isSearching = query.trim().length > 0;

  const tabs = [
    { id: 'started' as TabId, label: 'Getting Started', icon: Book, desc: '6-step setup guide' },
    { id: 'tips' as TabId, label: 'Quick Tips', icon: Zap, desc: 'Pro shortcuts & tricks' },
    { id: 'faqs' as TabId, label: 'FAQs', icon: HelpCircle, desc: 'Frequently Asked Questions' },
    { id: 'roadmap' as TabId, label: 'Coming Soon', icon: Sparkles, desc: 'Roadmap & future features' },
  ];

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#F8FAFC' }} className="min-h-screen pb-16">
      {/* Hero Header */}
      <div className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold tracking-wide uppercase">
            OLMS Help Center
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4 mb-3 tracking-tight">
            How can we help you today?
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto mb-8 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Learn how to browse templates, customize layouts, upload assets, and export finalized offer letters.
          </p>
          <div className="relative max-w-lg mx-auto shadow-sm rounded-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help guides, tips, or FAQs..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50 focus:bg-white transition-all"
            />
            {isSearching && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 mt-10">
        <div className="grid md:grid-cols-4 gap-8 items-start">
          
          {/* Navigation Sidebar */}
          <div className="md:col-span-1 bg-white rounded-2xl border border-gray-200 p-3.5 space-y-1">
            <div className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              Browse Topics
            </div>
            {tabs.map((t) => {
              const isActive = activeTab === t.id && !isSearching;
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => { setActiveTab(t.id); setQuery(''); }}
                  className={`w-full flex flex-col items-start text-left px-3.5 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-50 border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="text-[13px] font-bold">{t.label}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 mt-0.5 ml-6 pl-0.5">{t.desc}</span>
                </button>
              );
            })}
          </div>

          {/* Right Content Panel */}
          <div className="md:col-span-3 bg-white rounded-2xl border border-gray-200 p-6 min-h-[450px]">
            {isSearching ? (
              // Search Results View
              <div>
                <div className="pb-4 mb-6 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">Search Results</h2>
                  <span className="text-xs text-gray-500">
                    Found {matchedSteps.length + matchedTips.length + matchedFaqs.length} match(es) for "{query}"
                  </span>
                </div>

                {matchedSteps.length === 0 && matchedTips.length === 0 && matchedFaqs.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-gray-500 text-sm">No matches found for "{query}".</p>
                    <button
                      onClick={() => setQuery('')}
                      className="text-blue-600 text-sm font-semibold mt-2 hover:underline"
                    >
                      Clear search query
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Matching Guide Steps */}
                    {matchedSteps.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3.5">
                          Guide Chapters
                        </h3>
                        <div className="grid gap-3">
                          {matchedSteps.map((s) => (
                            <div key={s.title} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-4">
                              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                {s.step}
                              </div>
                              <div>
                                <h4 className="text-sm font-bold text-gray-800 mb-0.5">{s.title}</h4>
                                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Matching Tips */}
                    {matchedTips.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3.5">
                          Quick Tips
                        </h3>
                        <div className="grid gap-3">
                          {matchedTips.map((t) => {
                            const TipIcon = t.icon;
                            return (
                              <div key={t.title} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-4">
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: t.bg }}>
                                  <TipIcon className="w-4 h-4" style={{ color: t.color }} />
                                </div>
                                <div>
                                  <h4 className="text-sm font-bold text-gray-800 mb-0.5">{t.title}</h4>
                                  <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Matching FAQs */}
                    {matchedFaqs.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3.5">
                          Frequently Asked Questions
                        </h3>
                        <div className="border border-gray-100 rounded-xl divide-y divide-gray-100 overflow-hidden">
                          {matchedFaqs.map((faq, i) => (
                            <div key={i} className="bg-white">
                              <button
                                className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-gray-50 transition-colors"
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                              >
                                <span className="text-xs font-bold text-gray-800 pr-4">{faq.q}</span>
                                <ChevronDown
                                  className="w-4 h-4 text-gray-400 flex-shrink-0 transition-transform"
                                  style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                />
                              </button>
                              {openFaq === i && (
                                <div className="px-4 pb-3.5">
                                  <p className="text-xs text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>{faq.a}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              // Active Tab Content Views
              <div>
                {activeTab === 'started' && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Getting Started Guide</h2>
                    <p className="text-xs text-gray-500 mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      Follow this step-by-step roadmap to build, brand, and distribute offer letters to your incoming hires.
                    </p>
                    <div className="grid gap-5">
                      {GETTING_STARTED.map((g) => (
                        <div key={g.step} className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-150 transition-all">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 text-white flex items-center justify-center text-xs font-bold shadow-md flex-shrink-0">
                            {g.step}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-1">{g.title}</h3>
                            <p className="text-xs text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                              {g.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'tips' && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Quick Tips</h2>
                    <p className="text-xs text-gray-500 mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      Speed up your recruitment workflow with these neat shortcuts and editor tricks.
                    </p>
                    <div className="grid gap-4">
                      {QUICK_TIPS.map((tip) => {
                        const TipIcon = tip.icon;
                        return (
                          <div key={tip.title} className="flex gap-4 p-4 rounded-xl border border-gray-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: tip.bg }}>
                              <TipIcon className="w-5 h-5" style={{ color: tip.color }} />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-gray-900 mb-1">{tip.title}</h3>
                              <p className="text-xs text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                                {tip.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === 'faqs' && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Frequently Asked Questions</h2>
                    <p className="text-xs text-gray-500 mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      Can't find what you're looking for? Look at our curated answers below.
                    </p>
                    <div className="border border-gray-200 rounded-xl divide-y divide-gray-100 overflow-hidden shadow-sm">
                      {FAQS.map((faq, i) => (
                        <div key={i} className="bg-white">
                          <button
                            className="w-full flex items-center justify-between px-5 py-4.5 text-left hover:bg-gray-50 transition-colors"
                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          >
                            <span className="text-sm font-bold text-gray-800 pr-4">{faq.q}</span>
                            <ChevronDown
                              className="w-4 h-4 text-gray-400 flex-shrink-0 transition-transform"
                              style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            />
                          </button>
                          {openFaq === i && (
                            <div className="px-5 pb-4 bg-gray-50">
                              <p className="text-[13px] text-gray-600 leading-relaxed pt-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                                {faq.a}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'roadmap' && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Roadmap & Coming Soon</h2>
                    <p className="text-xs text-gray-500 mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      Here is a preview of the upcoming capabilities we are building for future releases of OLMS.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {ROADMAP.map((item) => (
                        <div key={item.title} className="p-4 rounded-xl border border-dashed border-gray-200 bg-gray-50 hover:bg-white hover:border-solid hover:shadow-sm transition-all flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-bold uppercase tracking-wider">
                                {item.badgeText}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Contact support box */}
        <div className="mt-12 p-8 rounded-2xl text-center shadow-sm border border-blue-100" style={{ background: 'linear-gradient(135deg, #EFF6FF, #F5F3FF)' }}>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Still need assistance?</h3>
          <p className="text-xs text-gray-500 mb-5 max-w-md mx-auto leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Our team typically responds within 2 hours. Feel free to contact our customer support reps.
          </p>
          <button className="px-6 py-3 rounded-xl text-xs font-bold text-white hover:scale-105 hover:shadow-md transition-all" style={{ background: '#2563EB' }}>
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
