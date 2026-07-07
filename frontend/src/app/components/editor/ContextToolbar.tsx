import { useState, useRef } from 'react';
import { CanvasElement } from '../../types/editor';
import {
  Bold, Italic, Underline, Strikethrough,
  AlignLeft, AlignCenter, AlignRight,
  Minus, Plus, ChevronDown, Trash2, Copy,
  Lock, Unlock, MoreHorizontal, Upload,
  Palette, Minus as LineIcon,
} from 'lucide-react';

const FONT_FAMILIES = [
  'Inter', 'DM Sans', 'Open Sans', 'Georgia', 'Times New Roman',
  'Arial', 'Helvetica', 'Playfair Display', 'Merriweather',
  'Roboto', 'Lato', 'Montserrat', 'Raleway', 'Nunito', 'Poppins',
];

const FONT_SIZES = [
  6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30,
  32, 36, 40, 48, 56, 64, 72, 96,
];

const QUICK_COLORS = [
  '#000000', '#1F2937', '#374151', '#6B7280', '#9CA3AF', '#FFFFFF',
  '#2563EB', '#1D4ED8', '#7C3AED', '#6D28D9', '#059669', '#047857',
  '#DC2626', '#B91C1C', '#D97706', '#B45309', '#0EA5E9', '#0284C7',
  '#EC4899', '#DB2777', '#0D9488', '#0F766E', '#F97316', '#EA580C',
];

interface Props {
  element: CanvasElement;
  onUpdate: (changes: Partial<CanvasElement>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onMoveForward: () => void;
  onMoveBack: () => void;
  onToggleLock: () => void;
  onUploadImage: () => void;
  onGroup?: () => void;
  onUngroup?: () => void;
  canvasW?: number;
  canvasH?: number;
}

const VDiv = () => (
  <div className="w-px bg-gray-200 mx-1 flex-shrink-0" style={{ height: 22 }} />
);

// Floating position/alignment/dimensions control popover
function PositionControl({
  element,
  onUpdate,
  onMoveForward,
  onMoveBack,
  canvasW = 800,
  canvasH = 1130,
}: {
  element: CanvasElement;
  onUpdate: (changes: Partial<CanvasElement>) => void;
  onMoveForward: () => void;
  onMoveBack: () => void;
  canvasW?: number;
  canvasH?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`px-2.5 h-8 flex items-center text-[13px] font-medium rounded transition-colors whitespace-nowrap ${
          open ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Position
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[100]" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 p-3.5 z-[110] w-64 text-left">
            {/* Align to Page */}
            <div className="mb-3.5">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Align to Page</div>
              <div className="grid grid-cols-3 gap-1">
                <button
                  onClick={() => { onUpdate({ x: 0 }); setOpen(false); }}
                  className="px-1 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Left
                </button>
                <button
                  onClick={() => { onUpdate({ x: Math.round(canvasW / 2 - element.width / 2) }); setOpen(false); }}
                  className="px-1 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Center
                </button>
                <button
                  onClick={() => { onUpdate({ x: Math.round(canvasW - element.width) }); setOpen(false); }}
                  className="px-1 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Right
                </button>
                <button
                  onClick={() => { onUpdate({ y: 0 }); setOpen(false); }}
                  className="px-1 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Top
                </button>
                <button
                  onClick={() => { onUpdate({ y: Math.round(canvasH / 2 - element.height / 2) }); setOpen(false); }}
                  className="px-1 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Middle
                </button>
                <button
                  onClick={() => { onUpdate({ y: Math.round(canvasH - element.height) }); setOpen(false); }}
                  className="px-1 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Bottom
                </button>
              </div>
            </div>

            {/* Layer arrangement */}
            <div className="mb-3.5 border-t border-gray-100 pt-3">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Layer Order</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => { onMoveForward(); setOpen(false); }}
                  className="px-2 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Forward
                </button>
                <button
                  onClick={() => { onMoveBack(); setOpen(false); }}
                  className="px-2 py-1.5 text-[11px] text-center border border-gray-200 rounded hover:bg-gray-50 text-gray-700 font-medium"
                >
                  Backward
                </button>
              </div>
            </div>

            {/* Dimension & Coordinates */}
            {element.type !== 'line' && (
              <div className="border-t border-gray-100 pt-3">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Dimensions & Position</div>
                <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5">
                  <div>
                    <span className="text-[9px] text-gray-400 font-semibold mb-0.5 block">X (px)</span>
                    <input
                      type="number"
                      value={element.x}
                      onChange={e => onUpdate({ x: parseInt(e.target.value) || 0 })}
                      className="w-full px-2 py-1 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-semibold mb-0.5 block">Y (px)</span>
                    <input
                      type="number"
                      value={element.y}
                      onChange={e => onUpdate({ y: parseInt(e.target.value) || 0 })}
                      className="w-full px-2 py-1 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-semibold mb-0.5 block">Width (px)</span>
                    <input
                      type="number"
                      min={1}
                      value={element.width}
                      onChange={e => onUpdate({ width: parseInt(e.target.value) || 1 })}
                      className="w-full px-2 py-1 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-semibold mb-0.5 block">Height (px)</span>
                    <input
                      type="number"
                      min={1}
                      value={element.height}
                      onChange={e => onUpdate({ height: parseInt(e.target.value) || 1 })}
                      className="w-full px-2 py-1 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// Floating color picker
function ColorSwatch({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const nativeRef = useRef<HTMLInputElement>(null);
  return (
    <div className="relative">
      <button
        title={label}
        onClick={() => setOpen(!open)}
        className="flex flex-col items-center justify-center gap-0.5 px-1.5 h-8 rounded hover:bg-gray-100 transition-colors"
      >
        {children}
        <div className="w-5 h-[3px] rounded-full" style={{ backgroundColor: value }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[100]" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 p-3 z-[110] w-56">
            <div className="grid grid-cols-6 gap-1.5 mb-3">
              {QUICK_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => { onChange(c); setOpen(false); }}
                  className="w-7 h-7 rounded-lg border-2 hover:scale-110 transition-transform"
                  style={{
                    backgroundColor: c,
                    borderColor: value === c ? '#2563EB' : c === '#FFFFFF' ? '#E5E7EB' : 'transparent',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <input
                ref={nativeRef}
                type="color"
                value={value}
                onChange={e => onChange(e.target.value)}
                className="w-7 h-7 rounded-lg cursor-pointer border border-gray-200"
              />
              <input
                type="text"
                value={value}
                onChange={e => { if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) onChange(e.target.value); }}
                className="flex-1 px-2 py-1 text-xs border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Font family dropdown
function FontPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 h-8 pl-2 pr-1.5 rounded hover:bg-gray-100 transition-colors min-w-[110px] max-w-[150px]"
      >
        <span className="text-[13px] text-gray-800 truncate flex-1 text-left" style={{ fontFamily: value }}>
          {value}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[100]" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 py-1.5 z-[110] w-52 max-h-64 overflow-y-auto">
            {FONT_FAMILIES.map((f) => (
              <button
                key={f}
                onClick={() => { onChange(f); setOpen(false); }}
                className="w-full text-left px-3 py-2 hover:bg-gray-50 transition-colors flex items-center justify-between"
              >
                <span className="text-[13px] text-gray-800" style={{ fontFamily: f }}>{f}</span>
                {value === f && (
                  <svg viewBox="0 0 10 8" className="w-3 h-3" fill="none">
                    <path d="M1 4l3 3 5-6" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Font size control
function FontSizeControl({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState(String(value));

  const commit = () => {
    const n = parseInt(local);
    if (!isNaN(n) && n >= 6 && n <= 400) onChange(n);
    else setLocal(String(value));
    setEditing(false);
  };

  return (
    <div className="flex items-center gap-0.5">
      <button
        onClick={() => onChange(Math.max(6, value - 1))}
        className="w-7 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-gray-600"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      {editing ? (
        <input
          autoFocus
          value={local}
          onChange={e => setLocal(e.target.value)}
          onBlur={commit}
          onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') { setLocal(String(value)); setEditing(false); } }}
          className="w-10 h-8 text-center text-[13px] font-medium text-gray-800 border border-blue-400 rounded focus:outline-none"
        />
      ) : (
        <button
          onClick={() => { setLocal(String(value)); setEditing(true); }}
          className="w-10 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-[13px] font-medium text-gray-800"
        >
          {value}
        </button>
      )}
      <button
        onClick={() => onChange(Math.min(400, value + 1))}
        className="w-7 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-gray-600"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ── Main ContextToolbar ─────────────────────────────────────────────────────
export function ContextToolbar({
  element,
  onUpdate,
  onDelete,
  onDuplicate,
  onMoveForward,
  onMoveBack,
  onToggleLock,
  onUploadImage,
  onGroup,
  onUngroup,
  canvasW,
  canvasH,
}: Props) {
  const [showMore, setShowMore] = useState(false);
  const [showSpacing, setShowSpacing] = useState(false);
  const isText = element.type === 'text';
  const isImage = element.type === 'image';
  const isShape = element.type === 'rect';
  const isLine = element.type === 'line';

  const toggleCase = () => {
    if (!element.content) return;
    const lower = element.content.toLowerCase();
    const upper = element.content.toUpperCase();
    const titleCase = element.content.replace(/\b\w/g, c => c.toUpperCase());
    if (element.content === upper) onUpdate({ content: lower });
    else if (element.content === lower) onUpdate({ content: titleCase });
    else onUpdate({ content: upper });
  };

  const textAlign = element.textAlign ?? 'left';

  return (
    <div
      className="flex items-center h-[44px] bg-white border-b border-gray-200 flex-shrink-0 overflow-x-auto"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="flex items-center h-full px-2 min-w-max">

        {/* ── TEXT ELEMENT TOOLBAR ── */}
        {isText && (
          <>
            {/* Font family */}
            <FontPicker
              value={element.fontFamily ?? 'Inter'}
              onChange={fontFamily => onUpdate({ fontFamily })}
            />
            <VDiv />

            {/* Font size */}
            <FontSizeControl
              value={element.fontSize ?? 14}
              onChange={fontSize => onUpdate({ fontSize })}
            />
            <VDiv />

            {/* Text color */}
            <ColorSwatch
              label="Text color"
              value={element.color ?? '#000000'}
              onChange={color => onUpdate({ color })}
            >
              <span className="text-[14px] font-bold text-gray-700 leading-none">A</span>
            </ColorSwatch>

            {/* Bold */}
            <button
              title="Bold (Ctrl+B)"
              onClick={() => onUpdate({ fontWeight: element.fontWeight === '700' ? '400' : '700' })}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
              style={{ color: element.fontWeight === '700' ? '#1D4ED8' : '#374151' }}
            >
              <Bold className="w-4 h-4" strokeWidth={element.fontWeight === '700' ? 3 : 2} />
            </button>

            {/* Italic */}
            <button
              title="Italic (Ctrl+I)"
              onClick={() => onUpdate({ fontStyle: element.fontStyle === 'italic' ? 'normal' : 'italic' })}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
              style={{ color: element.fontStyle === 'italic' ? '#1D4ED8' : '#374151' }}
            >
              <Italic className="w-4 h-4" />
            </button>

            {/* Underline */}
            <button
              title="Underline (Ctrl+U)"
              onClick={() => onUpdate({ textDecoration: element.textDecoration === 'underline' ? 'none' : 'underline' })}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
              style={{ color: element.textDecoration === 'underline' ? '#1D4ED8' : '#374151' }}
            >
              <Underline className="w-4 h-4" />
            </button>

            {/* Strikethrough */}
            <button
              title="Strikethrough"
              onClick={() => onUpdate({ textDecoration: element.textDecoration === 'line-through' ? 'none' : 'line-through' })}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
              style={{ color: element.textDecoration === 'line-through' ? '#1D4ED8' : '#374151' }}
            >
              <Strikethrough className="w-4 h-4" />
            </button>

            {/* Case toggle (aA) */}
            <button
              title="Toggle case (lowercase → UPPERCASE → Title Case)"
              onClick={toggleCase}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-[11px] font-bold text-gray-600"
            >
              aA
            </button>

            <VDiv />

            {/* Alignment */}
            <div className="flex items-center">
              {(
                [
                  { icon: AlignLeft,   val: 'left' },
                  { icon: AlignCenter, val: 'center' },
                  { icon: AlignRight,  val: 'right' },
                ] as const
              ).map(({ icon: Icon, val }) => (
                <button
                  key={val}
                  title={`Align ${val}`}
                  onClick={() => onUpdate({ textAlign: val })}
                  className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors"
                  style={{ color: textAlign === val ? '#1D4ED8' : '#6B7280', backgroundColor: textAlign === val ? '#EFF6FF' : 'transparent' }}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>



            {/* Spacing control */}
            <div className="relative">
              <button
                title="Letter spacing"
                onClick={() => setShowSpacing(v => !v)}
                className={`w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors ${showSpacing ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}
              >
                <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
                  <path d="M2 8h12M2 5l2 3-2 3M14 5l-2 3 2 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {showSpacing && (
                <>
                  <div className="fixed inset-0 z-[100]" onClick={() => setShowSpacing(false)} />
                  <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 p-3 z-[110] w-48">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Spacing</div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[11px] text-gray-600 w-20">Letter</span>
                      <input
                        type="range" min={-5} max={20} step={0.5}
                        value={element.letterSpacing ?? 0}
                        onChange={e => onUpdate({ letterSpacing: parseFloat(e.target.value) })}
                        className="flex-1"
                        style={{ accentColor: '#2563EB' }}
                      />
                      <span className="text-[11px] text-gray-700 w-6 text-right">{element.letterSpacing ?? 0}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-600 w-20">Line height</span>
                      <input
                        type="range" min={1} max={3} step={0.1}
                        value={element.lineHeight ?? 1.4}
                        onChange={e => onUpdate({ lineHeight: parseFloat(e.target.value) })}
                        className="flex-1"
                        style={{ accentColor: '#2563EB' }}
                      />
                      <span className="text-[11px] text-gray-700 w-6 text-right">{(element.lineHeight ?? 1.4).toFixed(1)}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <VDiv />

            {/* More (...) */}
            <div className="relative">
              <button
                onClick={() => setShowMore(!showMore)}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-gray-600"
                title="More options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              {showMore && (
                <>
                  <div className="fixed inset-0 z-[100]" onClick={() => setShowMore(false)} />
                  <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 py-1 z-[110] w-44">
                    <button onClick={() => { onUpdate({ lineHeight: (element.lineHeight ?? 1.4) + 0.2 }); setShowMore(false); }} className="w-full text-left px-3 py-2 text-xs hover:bg-gray-50 flex items-center gap-2">
                      <span>Increase line height</span>
                    </button>
                    <button onClick={() => { onUpdate({ lineHeight: Math.max(1, (element.lineHeight ?? 1.4) - 0.2) }); setShowMore(false); }} className="w-full text-left px-3 py-2 text-xs hover:bg-gray-50 flex items-center gap-2">
                      <span>Decrease line height</span>
                    </button>
                    <button onClick={() => { onUpdate({ letterSpacing: (element.letterSpacing ?? 0) + 1 }); setShowMore(false); }} className="w-full text-left px-3 py-2 text-xs hover:bg-gray-50 flex items-center gap-2">
                      <span>Increase letter spacing</span>
                    </button>
                    <div className="border-t border-gray-100 my-1" />
                    {/* Background color */}
                    <div className="px-3 py-2">
                      <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Text background</div>
                      <div className="flex flex-wrap gap-1">
                        {['transparent', '#FEF9C3', '#DBEAFE', '#D1FAE5', '#FEE2E2', '#EDE9FE'].map(c => (
                          <button
                            key={c}
                            onClick={() => { onUpdate({ backgroundColor: c === 'transparent' ? undefined : c }); setShowMore(false); }}
                            className="w-5 h-5 rounded border border-gray-200 hover:scale-110 transition-transform"
                            style={{ backgroundColor: c === 'transparent' ? 'transparent' : c }}
                            title={c}
                          >
                            {c === 'transparent' && <span className="text-[8px] text-gray-400">∅</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <VDiv />
            <PositionControl
              element={element}
              onUpdate={onUpdate}
              onMoveForward={onMoveForward}
              onMoveBack={onMoveBack}
              canvasW={canvasW}
              canvasH={canvasH}
            />
          </>
        )}

        {/* ── IMAGE ELEMENT TOOLBAR ── */}
        {isImage && (
          <>
            <button
              onClick={onUploadImage}
              className="flex items-center gap-1.5 px-3 h-8 rounded-lg text-[13px] font-medium text-gray-700 hover:bg-gray-100 border border-gray-200 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Replace
            </button>
            <VDiv />

            {/* Shape Customizer */}
            <div className="flex items-center gap-1 px-1">
              <span className="text-[11px] text-gray-500 font-medium">Shape:</span>
              <div className="flex bg-gray-100 p-0.5 rounded-lg">
                {[
                  { value: 'square', label: 'Square' },
                  { value: 'rounded', label: 'Rounded' },
                  { value: 'circle', label: 'Circle' },
                ].map((s) => {
                  const isActive = (element.imageShape ?? 'square') === s.value;
                  return (
                    <button
                      key={s.value}
                      onClick={() => onUpdate({ imageShape: s.value as any })}
                      className="px-2.5 py-1 text-[11px] font-bold rounded-md transition-all whitespace-nowrap"
                      style={{
                        backgroundColor: isActive ? '#fff' : 'transparent',
                        color: isActive ? '#2563EB' : '#4B5563',
                        boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.08)' : undefined,
                      }}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <VDiv />

            <PositionControl
              element={element}
              onUpdate={onUpdate}
              onMoveForward={onMoveForward}
              onMoveBack={onMoveBack}
              canvasW={canvasW}
              canvasH={canvasH}
            />
          </>
        )}

        {/* ── SHAPE ELEMENT TOOLBAR ── */}
        {isShape && (
          <>
            <ColorSwatch
              label="Fill color"
              value={element.fill ?? '#E5E7EB'}
              onChange={fill => onUpdate({ fill })}
            >
              <Palette className="w-4 h-4 text-gray-600" />
            </ColorSwatch>

            <VDiv />

            {/* Border color */}
            <ColorSwatch
              label="Border color"
              value={element.stroke ?? '#D1D5DB'}
              onChange={stroke => onUpdate({ stroke })}
            >
              <div className="w-4 h-4 rounded border-2 border-gray-400" />
            </ColorSwatch>

            <VDiv />

            {/* Border radius */}
            <div className="flex items-center gap-1 px-1">
              <span className="text-[11px] text-gray-500">Radius</span>
              <input
                type="number"
                min={0}
                max={200}
                value={element.borderRadius ?? 0}
                onChange={e => onUpdate({ borderRadius: parseInt(e.target.value) })}
                className="w-12 h-6 text-center text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>

            <VDiv />
            <PositionControl
              element={element}
              onUpdate={onUpdate}
              onMoveForward={onMoveForward}
              onMoveBack={onMoveBack}
              canvasW={canvasW}
              canvasH={canvasH}
            />
          </>
        )}

        {/* ── LINE ELEMENT TOOLBAR ── */}
        {isLine && (
          <>
            <ColorSwatch
              label="Line color"
              value={element.stroke ?? '#9CA3AF'}
              onChange={stroke => onUpdate({ stroke })}
            >
              <LineIcon className="w-4 h-4 text-gray-600" />
            </ColorSwatch>

            <VDiv />

            {/* Stroke width */}
            <div className="flex items-center gap-1 px-1">
              <span className="text-[11px] text-gray-500">Width</span>
              <input
                type="number"
                min={1}
                max={20}
                value={element.strokeWidth ?? 1}
                onChange={e => onUpdate({ strokeWidth: parseInt(e.target.value) })}
                className="w-12 h-6 text-center text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>
            <VDiv />
          </>
        )}

        {/* ── COMMON ACTIONS (all types) ── */}
        <VDiv />

        {/* Opacity — not applicable to lines */}
        {!isLine && (
          <div className="flex items-center gap-1 px-1">
            <span className="text-[11px] text-gray-400">Opacity</span>
            <input
              type="number"
              min={0}
              max={100}
              value={Math.round((element.opacity ?? 1) * 100)}
              onChange={e => onUpdate({ opacity: parseInt(e.target.value) / 100 })}
              className="w-12 h-6 text-center text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>
        )}

        <VDiv />

        {/* Lock */}
        <button
          title={element.locked ? 'Unlock' : 'Lock'}
          onClick={onToggleLock}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-gray-600"
        >
          {element.locked ? <Lock className="w-4 h-4 text-blue-500" /> : <Unlock className="w-4 h-4" />}
        </button>

        {/* Duplicate */}
        <button
          title="Duplicate (Ctrl+D)"
          onClick={onDuplicate}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-gray-600"
        >
          <Copy className="w-4 h-4" />
        </button>

        {/* Delete */}
        <button
          title="Delete"
          onClick={onDelete}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-red-50 hover:text-red-500 transition-colors text-gray-500"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        {/* Layer order */}
        <VDiv />
        <button title="Move forward" onClick={onMoveForward} className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors">
          <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
            <rect x="2" y="6" width="9" height="9" rx="1" stroke="#9CA3AF" strokeWidth="1.2" />
            <rect x="5" y="1" width="9" height="9" rx="1" fill="#E5E7EB" stroke="#6B7280" strokeWidth="1.2" />
          </svg>
        </button>
        <button title="Send backward" onClick={onMoveBack} className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 transition-colors">
          <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
            <rect x="5" y="1" width="9" height="9" rx="1" stroke="#9CA3AF" strokeWidth="1.2" />
            <rect x="2" y="6" width="9" height="9" rx="1" fill="#E5E7EB" stroke="#6B7280" strokeWidth="1.2" />
          </svg>
        </button>

        {/* Group/Ungroup */}
        {(onGroup || onUngroup) && (
          <>
            <VDiv />
            {onGroup && (
              <button onClick={onGroup} title="Group" className="px-2 h-8 flex items-center gap-1 text-[12px] text-gray-600 hover:bg-gray-100 rounded transition-colors">
                <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
                  <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                Group
              </button>
            )}
            {onUngroup && (
              <button onClick={onUngroup} title="Ungroup" className="px-2 h-8 flex items-center gap-1 text-[12px] text-gray-600 hover:bg-gray-100 rounded transition-colors">
                Ungroup
              </button>
            )}
          </>
        )}


      </div>
    </div>
  );
}
