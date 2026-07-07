import { useState } from 'react';
import { X, Palette, RefreshCw } from 'lucide-react';
import type { CanvasElement } from '../../types/editor';

interface ThemePreset {
  name: string;
  primary: string;
  accent: string;
  bg: string;
}

const THEME_PRESETS: ThemePreset[] = [
  { name: 'Ocean Blue', primary: '#2563EB', accent: '#1D4ED8', bg: '#EFF6FF' },
  { name: 'Forest Green', primary: '#059669', accent: '#047857', bg: '#ECFDF5' },
  { name: 'Royal Purple', primary: '#7C3AED', accent: '#6D28D9', bg: '#F5F3FF' },
  { name: 'Sunset Orange', primary: '#EA580C', accent: '#C2410C', bg: '#FFF7ED' },
  { name: 'Rose Gold', primary: '#BE185D', accent: '#9D174D', bg: '#FFF1F2' },
  { name: 'Midnight Navy', primary: '#1E3A5F', accent: '#0F2D5C', bg: '#EFF6FF' },
  { name: 'Teal Calm', primary: '#0D9488', accent: '#0F766E', bg: '#F0FDFA' },
  { name: 'Crimson Red', primary: '#DC2626', accent: '#B91C1C', bg: '#FEF2F2' },
  { name: 'Indigo Tech', primary: '#4F46E5', accent: '#4338CA', bg: '#EEF2FF' },
  { name: 'Amber Gold', primary: '#D97706', accent: '#B45309', bg: '#FFFBEB' },
  { name: 'Charcoal Pro', primary: '#374151', accent: '#1F2937', bg: '#F9FAFB' },
  { name: 'Sky Bright', primary: '#0EA5E9', accent: '#0284C7', bg: '#F0F9FF' },
];

interface Props {
  elements: CanvasElement[];
  accentColor: string;
  onApply: (elements: CanvasElement[]) => void;
  onClose: () => void;
}

export function ColorThemeModal({ elements, accentColor, onApply, onClose }: Props) {
  const [selectedPreset, setSelectedPreset] = useState<ThemePreset | null>(null);
  const [customFrom, setCustomFrom] = useState(accentColor);
  const [customTo, setCustomTo] = useState('#2563EB');
  const [replaceMode, setReplaceMode] = useState<'preset' | 'custom'>('preset');

  // Find dominant colors in the template
  const usedColors = new Set<string>();
  elements.forEach((el) => {
    if (el.fill && el.fill !== 'transparent' && el.fill !== '#FFFFFF' && el.fill !== 'rgba(255,255,255,0)') {
      usedColors.add(el.fill.toLowerCase());
    }
    if (el.color && el.color !== '#000000' && el.color !== '#FFFFFF') {
      usedColors.add(el.color.toLowerCase());
    }
    if (el.stroke && el.stroke !== '#000000') {
      usedColors.add(el.stroke.toLowerCase());
    }
  });
  const dominantColors = Array.from(usedColors).slice(0, 8);

  const applyTheme = () => {
    if (replaceMode === 'preset' && selectedPreset) {
      // Replace the accent color with the preset primary
      const from = accentColor.toLowerCase();
      const to = selectedPreset.primary;
      const updated = elements.map((el) => {
        const changes: Partial<CanvasElement> = {};
        if (el.fill?.toLowerCase() === from) changes.fill = to;
        if (el.color?.toLowerCase() === from) changes.color = to;
        if (el.stroke?.toLowerCase() === from) changes.stroke = to;
        if (el.fill?.toLowerCase() === selectedPreset.accent.toLowerCase()) changes.fill = selectedPreset.accent;
        return Object.keys(changes).length > 0 ? { ...el, ...changes } : el;
      });
      onApply(updated);
    } else if (replaceMode === 'custom') {
      const from = customFrom.toLowerCase();
      const updated = elements.map((el) => {
        const changes: Partial<CanvasElement> = {};
        if (el.fill?.toLowerCase() === from) changes.fill = customTo;
        if (el.color?.toLowerCase() === from) changes.color = customTo;
        if (el.stroke?.toLowerCase() === from) changes.stroke = customTo;
        return Object.keys(changes).length > 0 ? { ...el, ...changes } : el;
      });
      onApply(updated);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
              <Palette className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Change Color Theme</h2>
              <p className="text-xs text-gray-500">Replace colors across the entire template</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Mode tabs */}
          <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
            {(['preset', 'custom'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setReplaceMode(mode)}
                className="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize"
                style={{
                  backgroundColor: replaceMode === mode ? 'white' : 'transparent',
                  color: replaceMode === mode ? '#1F2937' : '#6B7280',
                  boxShadow: replaceMode === mode ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                }}
              >
                {mode === 'preset' ? '🎨 Theme Presets' : '🔄 Custom Replace'}
              </button>
            ))}
          </div>

          {/* Preset grid */}
          {replaceMode === 'preset' && (
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-3">Choose a color theme:</p>
              <div className="grid grid-cols-4 gap-2">
                {THEME_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => setSelectedPreset(preset)}
                    className="relative p-2.5 rounded-xl border-2 transition-all flex flex-col items-center gap-2"
                    style={{
                      borderColor: selectedPreset?.name === preset.name ? preset.primary : '#E5E7EB',
                      backgroundColor: selectedPreset?.name === preset.name ? preset.bg : 'white',
                    }}
                  >
                    <div className="flex gap-1">
                      <div className="w-5 h-5 rounded-md" style={{ backgroundColor: preset.primary }} />
                      <div className="w-5 h-5 rounded-md" style={{ backgroundColor: preset.accent }} />
                    </div>
                    <span className="text-[9px] text-gray-600 font-medium text-center leading-tight">{preset.name}</span>
                    {selectedPreset?.name === preset.name && (
                      <div
                        className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: preset.primary }}
                      >
                        <svg viewBox="0 0 8 6" className="w-2 h-2" fill="none">
                          <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom replace */}
          {replaceMode === 'custom' && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-gray-500">Replace a specific color with another:</p>

              {/* Template colors */}
              <div>
                <p className="text-[10px] text-gray-400 mb-2 uppercase tracking-wide font-semibold">Colors used in this template</p>
                <div className="flex flex-wrap gap-2">
                  {dominantColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setCustomFrom(color)}
                      className="w-7 h-7 rounded-lg border-2 transition-all hover:scale-110"
                      style={{
                        backgroundColor: color,
                        borderColor: customFrom === color ? '#2563EB' : 'transparent',
                        boxShadow: customFrom === color ? '0 0 0 2px #93C5FD' : '0 1px 3px rgba(0,0,0,0.2)',
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                {/* From color */}
                <div className="flex-1">
                  <label className="text-xs font-semibold text-gray-600 block mb-1.5">Replace this color</label>
                  <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-2">
                    <div className="relative">
                      <input
                        type="color"
                        value={customFrom}
                        onChange={(e) => setCustomFrom(e.target.value)}
                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                      />
                      <div className="w-8 h-8 rounded-lg border border-gray-200" style={{ backgroundColor: customFrom }} />
                    </div>
                    <input
                      type="text"
                      value={customFrom}
                      onChange={(e) => setCustomFrom(e.target.value)}
                      className="flex-1 text-xs font-mono text-gray-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex-shrink-0 mt-5">
                  <RefreshCw className="w-5 h-5 text-gray-400" />
                </div>

                {/* To color */}
                <div className="flex-1">
                  <label className="text-xs font-semibold text-gray-600 block mb-1.5">Replace with</label>
                  <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-2">
                    <div className="relative">
                      <input
                        type="color"
                        value={customTo}
                        onChange={(e) => setCustomTo(e.target.value)}
                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                      />
                      <div className="w-8 h-8 rounded-lg border border-gray-200" style={{ backgroundColor: customTo }} />
                    </div>
                    <input
                      type="text"
                      value={customTo}
                      onChange={(e) => setCustomTo(e.target.value)}
                      className="flex-1 text-xs font-mono text-gray-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2 border-t border-gray-100">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={applyTheme}
              disabled={replaceMode === 'preset' && !selectedPreset}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
            >
              Apply Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
