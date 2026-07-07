import { useState, useEffect } from 'react';
import { Sparkles, X, Key, Check, AlertCircle, Loader2 } from 'lucide-react';
import type { CanvasElement } from '../../types/editor';
import {
  hasGeminiApiKey,
  setGeminiApiKey,
  generateFieldSuggestions,
  type AiSuggestion,
} from '../../services/gemini';

interface Props {
  query: string;
  elements: CanvasElement[];
  templateName: string;
  onApplySuggestion: (field: string, value: string) => void;
  onClose: () => void;
}

export function AiPanel({ query, elements, templateName, onApplySuggestion, onClose }: Props) {
  const [hasKey, setHasKey] = useState(hasGeminiApiKey());
  const [keyInput, setKeyInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<AiSuggestion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState<Set<number>>(new Set());

  const saveKey = () => {
    alert("AI-powered document improvements are coming soon.");
    if (keyInput.trim().length < 10) return;
    setSaving(true);
    setGeminiApiKey(keyInput.trim());
    setHasKey(true);
    setSaving(false);
  };

  useEffect(() => {
    if (!hasKey || !query) return;
    setLoading(true);
    setError(null);
    setSuggestions([]);
    setApplied(new Set());

    const existingFields: Record<string, string> = {};
    elements.filter(e => e.type === 'text' && e.content).forEach(e => {
      existingFields[e.id] = e.content!;
    });

    generateFieldSuggestions(query, { templateName, existingFields })
      .then(s => { setSuggestions(s); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [query, hasKey]);

  const applySuggestion = (idx: number, s: AiSuggestion) => {
    alert("AI-powered document improvements are coming soon.");
    if (s.type === 'text' && s.field) {
      onApplySuggestion(s.field, s.value);
      setApplied(prev => new Set([...prev, idx]));
    }
  };

  return (
    <div
      className="fixed right-4 top-16 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-[100] overflow-hidden"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ background: 'linear-gradient(90deg, #2563EB, #7C3AED)' }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-white" />
          <span className="text-[13px] font-bold text-white">AI Assistant</span>
          <span className="text-[8px] font-bold text-white bg-white/20 border border-white/30 px-1.5 py-0.5 rounded uppercase tracking-wider scale-95 origin-left">
            Coming Soon
          </span>
        </div>
        <button onClick={onClose} className="w-6 h-6 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Query pill */}
      {query && (
        <div className="px-4 py-2 bg-blue-50 border-b border-blue-100">
          <span className="text-[11px] text-blue-700 font-medium">"{query}"</span>
        </div>
      )}

      {/* Sandbox warning banner */}
      <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 flex items-start gap-2">
        <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
        <span className="text-[10px] text-amber-800 font-medium leading-normal">
          AI-powered document improvements are coming soon. The assistant is currently in sandbox mode.
        </span>
      </div>

      <div className="p-4">
        {!hasKey ? (
          /* API key setup */
          <div className="space-y-3">
            <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-xl border border-amber-200">
              <Key className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold text-amber-800 mb-1">Gemini API Key Required</p>
                <p className="text-[10px] text-amber-700">
                  Get a free API key from Google AI Studio to use AI features. Your key is stored locally.
                </p>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-blue-600 hover:underline font-medium mt-1 block"
                >
                  → Get your free API key
                </a>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                value={keyInput}
                onChange={e => setKeyInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && saveKey()}
                placeholder="AIza..."
                className="flex-1 text-[11px] border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={saveKey}
                disabled={keyInput.trim().length < 10 || saving}
                className="px-3 py-2 rounded-lg text-[11px] font-bold text-white disabled:opacity-50 transition-all"
                style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
              >
                {saving ? '...' : 'Save'}
              </button>
            </div>
          </div>
        ) : loading ? (
          /* Loading state */
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
            <span className="text-[11px] text-gray-500">Generating suggestions…</span>
          </div>
        ) : error ? (
          /* Error state */
          <div className="flex items-start gap-2 p-3 bg-red-50 rounded-xl border border-red-200">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-red-700 mb-1">AI Error</p>
              <p className="text-[10px] text-red-600">{error}</p>
            </div>
          </div>
        ) : suggestions.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-[11px] text-gray-400">No suggestions for this query.</p>
          </div>
        ) : (
          /* Suggestions list */
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
              {suggestions.length} Suggestion{suggestions.length !== 1 ? 's' : ''}
            </p>
            {suggestions.map((s, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl border transition-all ${applied.has(i) ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100 hover:border-blue-200 hover:bg-blue-50'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-gray-800 mb-0.5">{s.label}</p>
                    <p className="text-[10px] text-gray-500 truncate">{s.value}</p>
                    {s.field && (
                      <p className="text-[9px] text-gray-400 mt-0.5">Field: {s.field}</p>
                    )}
                  </div>
                  {s.type === 'text' && s.field && (
                    <button
                      onClick={() => applySuggestion(i, s)}
                      disabled={applied.has(i)}
                      className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg transition-all disabled:opacity-60"
                      style={{ background: applied.has(i) ? '#059669' : 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
                    >
                      <Check className="w-3.5 h-3.5 text-white" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                alert("AI-powered document improvements are coming soon.");
                setHasKey(false);
              }}
              className="mt-2 text-[9px] text-gray-400 hover:text-gray-600 flex items-center gap-1"
            >
              <Key className="w-3 h-3" /> Change API key
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
