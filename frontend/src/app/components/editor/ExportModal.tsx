import { useState } from 'react';
import { X, Download, FileText, Image, Printer, CheckCircle, Loader, ChevronDown } from 'lucide-react';

interface Props {
  templateName: string;
  candidateName?: string;
  onClose: () => void;
  onDownload: (fileName: string, quality: string, format: string) => Promise<void>;
}

const FORMATS = [
  {
    id: 'pdf',
    label: 'PDF',
    icon: FileText,
    desc: 'Professional print-ready',
    color: '#DC2626',
    bg: '#FEF2F2',
    recommended: true,
  },
  {
    id: 'png',
    label: 'PNG',
    icon: Image,
    desc: 'High-res image file',
    color: '#7C3AED',
    bg: '#F5F3FF',
    recommended: false,
  },
  {
    id: 'print',
    label: 'Print',
    icon: Printer,
    desc: 'Open print dialog',
    color: '#0D9488',
    bg: '#F0FDFA',
    recommended: false,
  },
] as const;

const QUALITY_OPTIONS = [
  { id: 'web',      label: 'Web',      desc: '72 DPI · Fast',   scale: 1 },
  { id: 'standard', label: 'Standard', desc: '150 DPI · Balanced', scale: 1.5 },
  { id: 'high',     label: 'High',     desc: '300 DPI · Print-ready', scale: 2.5 },
];

const PAGE_FORMATS = ['A4', 'US Letter', 'Legal'];

export function ExportModal({ templateName, candidateName, onClose, onDownload }: Props) {
  const defaultName = candidateName
    ? `${candidateName.replace(/\s+/g, '-').toLowerCase()}-offer-letter`
    : templateName.replace(/\s+/g, '-').toLowerCase() + '-offer-letter';

  const [fileName, setFileName] = useState(defaultName);
  const [format, setFormat] = useState<'pdf' | 'png' | 'print'>('pdf');
  const [quality, setQuality] = useState('standard');
  const [pageFormat, setPageFormat] = useState('A4');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleDownload = async () => {
    if (format === 'print') {
      window.print();
      return;
    }
    setStatus('loading');
    await onDownload(fileName || defaultName, quality, format);
    setStatus('done');
    setTimeout(() => {
      setStatus('idle');
      onClose();
    }, 1800);
  };

  const ext = format === 'png' ? '.png' : '.pdf';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Download className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Export Offer Letter</h2>
              <p className="text-xs text-blue-200">Download a professional, print-ready copy</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Format selection */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Format</label>
            <div className="grid grid-cols-3 gap-3">
              {FORMATS.map((f) => {
                const Icon = f.icon;
                const isSelected = format === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFormat(f.id as typeof format)}
                    className="relative flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all"
                    style={{
                      borderColor: isSelected ? f.color : '#E5E7EB',
                      backgroundColor: isSelected ? f.bg : 'white',
                    }}
                  >
                    {f.recommended && (
                      <div
                        className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[8px] font-bold text-white whitespace-nowrap"
                        style={{ background: 'linear-gradient(90deg, #2563EB, #7C3AED)' }}
                      >
                        RECOMMENDED
                      </div>
                    )}
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: f.bg, border: `1.5px solid ${f.color}30` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: f.color }} />
                    </div>
                    <div>
                      <div className="text-sm font-bold" style={{ color: isSelected ? f.color : '#374151' }}>{f.label}</div>
                      <div className="text-[10px] text-gray-400">{f.desc}</div>
                    </div>
                    {isSelected && (
                      <div
                        className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: f.color }}
                      >
                        <svg viewBox="0 0 8 6" className="w-2 h-2" fill="none">
                          <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quality (only PDF/PNG) */}
          {format !== 'print' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Quality</label>
              <div className="flex gap-2">
                {QUALITY_OPTIONS.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => setQuality(q.id)}
                    className="flex-1 p-2.5 rounded-xl border-2 text-center transition-all"
                    style={{
                      borderColor: quality === q.id ? '#2563EB' : '#E5E7EB',
                      backgroundColor: quality === q.id ? '#EFF6FF' : 'transparent',
                    }}
                  >
                    <div className="text-xs font-bold" style={{ color: quality === q.id ? '#2563EB' : '#374151' }}>
                      {q.label}
                    </div>
                    <div className="text-[9px] text-gray-400 mt-0.5">{q.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* File name */}
          {format !== 'print' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">File Name</label>
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden focus-within:border-blue-400 transition-colors">
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="flex-1 px-3 py-2.5 text-sm text-gray-800 focus:outline-none"
                  placeholder="offer-letter"
                />
                <span className="px-3 py-2.5 text-sm text-gray-400 bg-gray-50 border-l border-gray-200 font-mono">
                  {ext}
                </span>
              </div>
            </div>
          )}

          {/* Advanced options toggle */}
          <button
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            Advanced options
          </button>

          {showAdvanced && (
            <div className="space-y-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Page Format</label>
                <div className="flex gap-2">
                  {PAGE_FORMATS.map((pf) => (
                    <button
                      key={pf}
                      onClick={() => setPageFormat(pf)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border"
                      style={{
                        borderColor: pageFormat === pf ? '#2563EB' : '#E5E7EB',
                        backgroundColor: pageFormat === pf ? '#EFF6FF' : 'white',
                        color: pageFormat === pf ? '#2563EB' : '#374151',
                      }}
                    >
                      {pf}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-[10px] text-gray-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Bleed-safe margins included
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Fonts embedded in PDF
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Colour profile: sRGB
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDownload}
            disabled={status === 'loading' || status === 'done'}
            className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg"
            style={{ background: status === 'done' ? 'linear-gradient(135deg, #059669, #10B981)' : 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
          >
            {status === 'idle' && (
              <>
                <Download className="w-4 h-4" />
                {format === 'print' ? 'Open Print Dialog' : `Download ${format.toUpperCase()}`}
              </>
            )}
            {status === 'loading' && <><Loader className="w-4 h-4 animate-spin" /> Generating…</>}
            {status === 'done' && <><CheckCircle className="w-4 h-4" /> Saved!</>}
          </button>
        </div>
      </div>
    </div>
  );
}
