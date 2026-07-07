import { Link } from 'react-router';
import { ArrowRight, FileText, Zap, Download, Eye, Layers, Users } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { TemplateThumbnail } from '../components/templates/TemplateThumbnail';

const FEATURES = [
  {
    icon: Layers,
    title: 'Drag & Drop Editor',
    desc: 'Canva-like canvas with full control over every element. Move, resize, and style with ease.',
    color: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    icon: FileText,
    title: 'Professional Templates',
    desc: 'Start from beautifully designed templates crafted for HR, recruiting, and executive hiring.',
    color: '#7C3AED',
    bg: '#F5F3FF',
  },
  {
    icon: Download,
    title: 'One-Click PDF Export',
    desc: 'Generate print-ready, high-resolution PDFs instantly. Perfect for email or printing.',
    color: '#059669',
    bg: '#ECFDF5',
  },
  {
    icon: Zap,
    title: 'Real-Time Editing',
    desc: 'See every change instantly. Typography, colors, layout — all editable in real time.',
    color: '#D97706',
    bg: '#FFFBEB',
  },
 {
  icon: Eye,
  title: 'Live Preview',
  desc: 'Preview every change instantly while designing your offer letter in the editor.',
  color: '#DC2626',
  bg: '#FEF2F2',
},
  {
    icon: Users,
    title: 'Industry-Specific Templates',
    desc: 'Templates tailored for technology, healthcare, finance, startups, and executive hires.',
    color: '#0891B2',
    bg: '#ECFEFF',
  },
];


export default function Home() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
        .float-animation {
          animation: float 6s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 50%, #ECFDF5 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-20 right-20 w-72 h-72 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #2563EB, transparent)' }}
          />
          <div
            className="absolute bottom-10 left-10 w-56 h-56 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #7C3AED, transparent)' }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left */}
            <div className="flex-1 text-center lg:text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-6"
                style={{ backgroundColor: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE' }}
              >
                <Zap className="w-3.5 h-3.5" />
                Create offer letters in under 2 minutes
              </div>
              <h1
                className="mb-5"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#111827', lineHeight: 1.1 }}
              >
                Professional Offer Letters,
                <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Built in Minutes
                </span>
              </h1>
              <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Create professional, industry-specific offer letters using an intuitive drag-and-drop editor. No design skills required.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  to="/templates"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-base transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-blue-200"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
                >
                  Create Offer Letter
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/templates"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-base border-2 border-gray-200 text-gray-700 hover:border-blue-400 hover:text-blue-600 transition-all bg-white shadow-sm"
                >
                  Browse Templates
                </Link>
              </div>
              <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {['#2563EB', '#7C3AED', '#059669', '#D97706', '#DC2626'].map((c, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: c }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400 text-xs">{'★★★★★'}</div>
                  <p className="text-xs text-gray-500">
                    <span className="font-semibold text-gray-700"> Industry-Specific</span> templates for every role
                  </p>
                </div>
              </div>
            </div>

            {/* Right: template preview stack */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-72 h-96 float-animation">
                {TEMPLATES.slice(0, 3).map((tmpl, i) => (
                  <div
                    key={tmpl.id}
                    className="absolute rounded-xl overflow-hidden shadow-2xl border border-gray-200"
                    style={{
                      left: i * 20,
                      top: i * 14,
                      transform: `rotate(${(i - 1) * 3}deg)`,
                      zIndex: 3 - i,
                    }}
                  >
                    <TemplateThumbnail template={tmpl} scale={0.34} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2rem)', fontWeight: 800, color: '#111827' }}>How It Works</h2>
            <p className="text-gray-500" style={{ fontFamily: 'Open Sans, sans-serif' }}>Create a polished offer letter in three simple steps.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Choose a Template', desc: 'Browse our gallery and select the template that fits your brand and role.' },
              { step: '02', title: 'Customize', desc: 'Edit text, colors, fonts, and add your company logo in our visual editor.' },
              { step: '03', title: 'Export & Send', desc: 'Download a professional PDF and send it straight to your candidate.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative text-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 text-white shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', fontSize: 22, fontWeight: 800 }}
                >
                  {step}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-4"
              style={{ backgroundColor: '#F5F3FF', color: '#7C3AED', border: '1px solid #DDD6FE' }}
            >
              Everything You Need
            </div>
            <h2 className="mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: '#111827' }}>
              Designed for HR Professionals
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Create professional, industry-specific offer letters with powerful customization tools.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white group">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: bg }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Showcase */}
      <section className="py-20" style={{ backgroundColor: '#F8FAFC' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: '#111827' }}>
              Beautiful Templates Ready to Use
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Browse our library of professionally designed offer letter templates.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TEMPLATES.map((tmpl) => (
              <Link
                key={tmpl.id}
                to={`/editor/${tmpl.id}`}
                className="group block rounded-xl overflow-hidden border-2 border-transparent hover:border-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="overflow-hidden rounded-t-lg">
                  <TemplateThumbnail template={tmpl} scale={0.22} />
                </div>
                <div className="py-2 px-1 bg-white rounded-b-xl">
                  <div className="text-xs font-semibold text-gray-800 group-hover:text-blue-600 transition-colors truncate">{tmpl.name}</div>
                  <div className="text-[10px] text-gray-400">{tmpl.style[0]}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 mx-4 sm:mx-6 mb-8 rounded-3xl"
        style={{ background: 'linear-gradient(135deg, #1E3A5F, #2563EB, #7C3AED)' }}
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2
            className="mb-4 text-white"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800 }}
          >
            Ready to Create Your First Offer Letter?
          </h2>
          <p className="text-blue-200 mb-8 text-base" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Join hundreds of HR teams using Offer Letter to make a great first impression.
          </p>
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white font-bold text-base transition-all hover:bg-blue-50 shadow-lg"
            style={{ color: '#2563EB' }}
          >
            Create Offer Letter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
