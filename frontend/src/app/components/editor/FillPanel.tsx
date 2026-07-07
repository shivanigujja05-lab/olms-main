import { useState, useMemo, useEffect, useRef } from 'react';
import { CheckCircle, ChevronDown, ChevronRight, Edit3, Sparkles, RotateCcw, AlertCircle } from 'lucide-react';
import type { CanvasElement } from '../../types/editor';

// ─── Smart field label mapping ────────────────────────────────────────────
const FIELD_LABELS: Record<string, { label: string; emoji: string; group: string; hint?: string; required?: boolean }> = {
  // 🏢 1. Company Information
  'company-name':    { label: 'Company Name',         emoji: '🏢', group: 'Company Information',    hint: 'Legal company name', required: true },
  'company-sub':     { label: 'Company Tagline',      emoji: '💬', group: 'Company Information',    hint: 'Tagline or sub-brand' },
  'tagline':         { label: 'Company Tagline',      emoji: '💬', group: 'Company Information' },
  'logo':            { label: 'Company Logo',         emoji: '🖼️', group: 'Company Information' },
  'co-addr1':        { label: 'Company Street Address', emoji: '📍', group: 'Company Information' },
  'co-addr2':        { label: 'Company City, State, ZIP', emoji: '📍', group: 'Company Information' },
  'co-addr3':        { label: 'Company Website',      emoji: '🌐', group: 'Company Information' },
  'company-website': { label: 'Company Website',      emoji: '🌐', group: 'Company Information' },
  'company-email':   { label: 'HR Email Address',     emoji: '✉️', group: 'Company Information' },
  'company-phone':   { label: 'HR Phone Number',      emoji: '📞', group: 'Company Information' },

  // 👤 2. Candidate Information
  'recipient-name':  { label: 'Candidate Name',       emoji: '👤', group: 'Candidate Information',  hint: 'Full name', required: true },
  'recipient-addr1': { label: 'Candidate Street Address', emoji: '📍', group: 'Candidate Information' },
  'recipient-addr2': { label: 'Candidate City, State, ZIP', emoji: '📍', group: 'Candidate Information' },
  'recipient-email': { label: 'Candidate Email',      emoji: '✉️', group: 'Candidate Information' },
  'recipient-phone': { label: 'Candidate Phone',      emoji: '📞', group: 'Candidate Information' },
  'dear':            { label: 'Salutation',           emoji: '✉️', group: 'Candidate Information',  hint: 'e.g. Dear Mr. Williams,' },

  // 💼 3. Job Information
  'subject-label':   { label: 'Subject Line',         emoji: '📌', group: 'Job Information',        hint: 'e.g. Re: Offer of Employment' },
  'pos-badge-text':  { label: 'Job Title Badge',      emoji: '💼', group: 'Job Information',        required: true },
  'val-dept':        { label: 'Department',           emoji: '🏛️', group: 'Job Information' },
  'val-reports':     { label: 'Reporting Manager',    emoji: '👔', group: 'Job Information',        hint: 'e.g. Reports to CTO' },
  'val-location':    { label: 'Work Location',        emoji: '📍', group: 'Job Information',        hint: 'e.g. New York, NY (Hybrid)' },
  'tbl-val1':        { label: 'Job Title / Position', emoji: '💼', group: 'Job Information',        required: true },
  'tbl-val4':        { label: 'Work Location',        emoji: '📍', group: 'Job Information' },
  'tbl-val5':        { label: 'Employment Type',      emoji: '📋', group: 'Job Information',        hint: 'e.g. Full-time, Exempt' },
  'label-dept':      { label: 'Department Label',     emoji: '🏛️', group: 'Job Information' },

  // 💰 4. Compensation & Benefits
  'val-salary':      { label: 'Annual CTC / Salary',  emoji: '💰', group: 'Compensation & Benefits', hint: 'e.g. $120,000 USD', required: true },
  'tbl-val3':        { label: 'Base Salary',          emoji: '💰', group: 'Compensation & Benefits', required: true },
  'label-salary':    { label: 'Salary Label',         emoji: '💰', group: 'Compensation & Benefits' },

  // 📅 5. Employment Timeline
  'date':            { label: 'Offer Date',           emoji: '📅', group: 'Employment Timeline',    hint: 'e.g. April 20, 2026', required: true },
  'val-start':       { label: 'Joining Date',         emoji: '🗓️', group: 'Employment Timeline',    required: true },
  'tbl-val2':        { label: 'Joining Date',         emoji: '🗓️', group: 'Employment Timeline',    required: true },
  'label-start':     { label: 'Joining Date Label',   emoji: '📅', group: 'Employment Timeline' },

  // 📄 6. Offer Content
  'body':            { label: 'Offer Letter Body',    emoji: '📄', group: 'Offer Content',          required: true },
  'body1':           { label: 'Offer Letter Body',    emoji: '📄', group: 'Offer Content',          required: true },
  'body2':           { label: 'Offer Letter Body',    emoji: '📄', group: 'Offer Content' },
  'body3':           { label: 'Offer Letter Body',    emoji: '📄', group: 'Offer Content' },
  'closing':         { label: 'Closing Statement',    emoji: '📄', group: 'Offer Content' },
  'regards':         { label: 'Sign-off / Regards',   emoji: '✉️', group: 'Offer Content' },
  'sd2':             { label: 'Acceptance Statement', emoji: '📄', group: 'Offer Content' },
  'ftxt':            { label: 'Footer / Contact Information', emoji: '📄', group: 'Offer Content' },
  'footer-text':     { label: 'Footer / Contact Information', emoji: '📄', group: 'Offer Content' },

  // ⚖️ 7. Compliance & Policies
  // (Standard fallback maps to this section)

  // ✍️ 8. Signature Section
  'sig-name1':       { label: 'HR Signer Name',       emoji: '✍️', group: 'Signature Section',      hint: 'e.g. Robert Henderson', required: true },
  'sig-title1':      { label: 'HR Designation',       emoji: '🏷️', group: 'Signature Section',      hint: 'e.g. HR Director' },
  'sig-name2':       { label: 'Candidate Name',       emoji: '✍️', group: 'Signature Section',      hint: 'e.g. Candidate Signature' },
  'sig-date2':       { label: 'Signature Date',       emoji: '📅', group: 'Signature Section' },
};

const GROUP_ORDER = [
  'Company Information',
  'Candidate Information',
  'Job Information',
  'Compensation & Benefits',
  'Employment Timeline',
  'Offer Content',
  'Compliance & Policies',
  'Signature Section',
];

const GROUP_ICONS: Record<string, string> = {
  'Company Information':     '🏢',
  'Candidate Information':   '👤',
  'Job Information':         '💼',
  'Compensation & Benefits': '💰',
  'Employment Timeline':     '📅',
  'Offer Content':           '📄',
  'Compliance & Policies':   '⚖️',
  'Signature Section':       '✍️',
  'Other':                   '📝',
};

function getFieldInfo(id: string): { label: string; emoji: string; group: string; hint?: string; required?: boolean } {
  const lowerId = id.toLowerCase();
  
  if (FIELD_LABELS[id]) return FIELD_LABELS[id];

  // Fallbacks
  let label = id.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  let emoji = '📝';
  let group = 'Other';
  let required = false;

  if (lowerId === 'body') {
    label = 'Offer Letter Body';
    emoji = '📄';
    group = 'Offer Content';
    required = true;
  } else if (lowerId === 'sd2') {
    label = 'Acceptance Statement';
    emoji = '📄';
    group = 'Offer Content';
  } else if (lowerId === 'ftxt') {
    label = 'Footer / Contact Information';
    emoji = '📄';
    group = 'Offer Content';
  } else if (lowerId.startsWith('body')) {
    label = 'Offer Letter Body';
    emoji = '📄';
    group = 'Offer Content';
    required = true;
  } else if (lowerId.startsWith('closing')) {
    label = 'Closing Statement';
    emoji = '📄';
    group = 'Offer Content';
  } else if (lowerId.startsWith('regards')) {
    label = 'Sign-off / Regards';
    emoji = '✉️';
    group = 'Offer Content';
  } else if (lowerId.startsWith('sig')) {
    emoji = '✍️';
    group = 'Signature Section';
    if (lowerId.includes('name')) {
      label = lowerId.includes('1') ? 'HR Signer Name' : 'Candidate Name';
      required = true;
    } else if (lowerId.includes('title') || lowerId.includes('designation')) {
      label = 'HR Designation';
    } else if (lowerId.includes('date')) {
      label = 'Signature Date';
    }
  } else if (lowerId.startsWith('company') || lowerId.startsWith('co-') || lowerId.includes('logo')) {
    emoji = lowerId.includes('logo') ? '🖼️' : '🏢';
    group = 'Company Information';
    if (lowerId.includes('name')) {
      label = 'Company Name';
      required = true;
    }
  } else if (lowerId.startsWith('recipient') || lowerId.startsWith('candidate') || lowerId === 'dear') {
    emoji = lowerId === 'dear' ? '✉️' : '👤';
    group = 'Candidate Information';
    if (lowerId.includes('name')) {
      label = 'Candidate Name';
      required = true;
    }
  } else if (lowerId.includes('compliance') || lowerId.includes('policy') || lowerId.includes('terms') || lowerId.includes('confidentiality') || lowerId.includes('clause') || lowerId.includes('legal')) {
    emoji = '⚖️';
    group = 'Compliance & Policies';
  } else if (lowerId.includes('salary') || lowerId.includes('ctc') || lowerId.includes('bonus') || lowerId.includes('allowance') || lowerId.includes('benefits') || lowerId.includes('compensation') || lowerId.includes('tbl-val3')) {
    emoji = '💰';
    group = 'Compensation & Benefits';
    if (lowerId.includes('salary') || lowerId.includes('ctc') || lowerId.includes('val3')) {
      required = true;
    }
  } else if (lowerId.includes('date') || lowerId.includes('start') || lowerId.includes('joining') || lowerId.includes('probation') || lowerId.includes('expiry') || lowerId.includes('timeline')) {
    emoji = '📅';
    group = 'Employment Timeline';
    required = true;
  } else if (lowerId.includes('job') || lowerId.includes('title') || lowerId.includes('dept') || lowerId.includes('department') || lowerId.includes('manager') || lowerId.includes('reports') || lowerId.includes('location') || lowerId.includes('pos-') || lowerId.includes('tbl-val1') || lowerId.includes('tbl-val4') || lowerId.includes('tbl-val5')) {
    emoji = '💼';
    group = 'Job Information';
    if (lowerId.includes('title') || lowerId.includes('pos-') || lowerId.includes('tbl-val1')) {
      required = true;
    }
  }

  return { label, emoji, group, required };
}

// ─── Types ────────────────────────────────────────────────────────────────
interface Props {
  elements: CanvasElement[];
  onUpdateElement: (id: string, changes: Partial<CanvasElement>) => void;
  onSelectElement: (id: string) => void;
  selectedId: string | null;
}

interface FieldEntry {
  el: CanvasElement;
  label: string;
  emoji: string;
  group: string;
  hint?: string;
  required?: boolean;
}

// ─── Completion scoring ───────────────────────────────────────────────────
const PLACEHOLDER_SIGNALS = [
  'your company', 'company name', 'candidate name', 'employee name',
  'position', 'role', 'job title', 'salary', 'start date',
  'mr.', 'ms.', 'john', 'jane', 'james', 'smith', 'williams',
  'hr@', 'www.', '___', '[', ']',
];

function isLikelyPlaceholder(content: string): boolean {
  const lower = content.toLowerCase();
  return PLACEHOLDER_SIGNALS.some((s) => lower.includes(s));
}

// ─── Single editable field row ────────────────────────────────────────────
function FieldRow({
  entry,
  isSelected,
  onSelect,
  onUpdate,
}: {
  entry: FieldEntry;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (val: string) => void;
}) {
  const [localValue, setLocalValue] = useState(entry.el.content ?? '');
  const [focused, setFocused] = useState(false);
  const isDirty = localValue !== (entry.el.content ?? '');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sync local value when canvas edits change the element content externally
  useEffect(() => {
    if (!focused) {
      setLocalValue(entry.el.content ?? '');
    }
  }, [entry.el.content, focused]);

  // Auto-expand height to avoid scrollbars
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const minH = entry.group === 'Offer Content' ? 120 : 40;
      textareaRef.current.style.height = `${Math.max(textareaRef.current.scrollHeight, minH)}px`;
    }
  }, [localValue, entry.group]);

  const isPlaceholder = isLikelyPlaceholder(entry.el.content ?? '');

  const commit = () => {
    if (isDirty) onUpdate(localValue);
    setFocused(false);
  };

  return (
    <div
      className={`relative rounded-xl border-2 transition-all ${
        isSelected ? 'border-blue-400 shadow-md' : 'border-transparent hover:border-gray-200'
      }`}
      style={{ backgroundColor: isSelected ? '#F0F7FF' : 'transparent' }}
    >
      <button
        className="w-full text-left px-2 pt-2 pb-0.5 flex items-center gap-1.5"
        onClick={onSelect}
      >
        <span className="text-sm">{entry.emoji}</span>
        <span className="text-[10px] font-bold text-gray-600 truncate flex-1">
          {entry.label}
          {entry.required && <span className="text-red-500 ml-0.5 font-bold">*</span>}
        </span>
        {isPlaceholder && !focused && (
          <span className="text-[8px] font-bold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded-full flex-shrink-0">
            EDIT ME
          </span>
        )}
        {!isPlaceholder && (
          <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
        )}
      </button>

      <div className="px-2 pb-2">
        {entry.el.type === 'text' ? (
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={localValue}
              onChange={(e) => setLocalValue(e.target.value)}
              onFocus={() => { setFocused(true); onSelect(); }}
              onBlur={commit}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  if (entry.group !== 'Offer Content') {
                    e.preventDefault();
                    commit();
                  }
                }
              }}
              className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white transition-all overflow-hidden"
              style={{
                fontFamily: entry.el.fontFamily ?? 'Inter',
                borderColor: isPlaceholder && !focused ? '#FCD34D' : undefined,
                backgroundColor: isPlaceholder && !focused ? '#FFFBEB' : undefined,
              }}
            />
            {entry.hint && (
              <div className="text-[9px] text-gray-400 mt-0.5 px-1">{entry.hint}</div>
            )}
          </div>
        ) : (
          <div className="text-[10px] text-gray-400 italic px-1">
            {entry.el.type === 'image' ? '📎 Use "Uploads" tab to replace image' : `${entry.el.type} element`}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main FillPanel ───────────────────────────────────────────────────────
export function FillPanel({ elements, onUpdateElement, onSelectElement, selectedId }: Props) {
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set(['Compliance & Policies', 'Signature Section']));
  const [showAll, setShowAll] = useState(false);

  // Only include text elements with smart field labels or important content
  const fields: FieldEntry[] = useMemo(() => {
    return elements
      .filter((el) => el.type === 'text' || (el.type === 'image' && el.isPlaceholder))
      .map((el) => ({ el, ...getFieldInfo(el.id) }))
      .filter((f) =>
        showAll
          ? true
          : FIELD_LABELS[f.el.id] !== undefined || isLikelyPlaceholder(f.el.content ?? '')
      );
  }, [elements, showAll]);

  // Group fields
  const grouped = useMemo(() => {
    const map: Record<string, FieldEntry[]> = {};
    fields.forEach((f) => {
      if (!map[f.group]) map[f.group] = [];
      map[f.group].push(f);
    });
    return map;
  }, [fields]);

  // Completion status
  const totalFields = fields.filter((f) => f.el.type === 'text').length;
  const editedFields = fields.filter((f) => f.el.type === 'text' && !isLikelyPlaceholder(f.el.content ?? '')).length;
  const pct = totalFields > 0 ? Math.round((editedFields / totalFields) * 100) : 0;

  const toggleGroup = (group: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  };

  const orderedGroups = [...GROUP_ORDER, ...Object.keys(grouped).filter((g) => !GROUP_ORDER.includes(g))];

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Progress header */}
      <div className="px-3 pt-3 pb-3 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-bold text-gray-800">Quick Fill</span>
          </div>
          <span className="text-[10px] font-bold" style={{ color: pct === 100 ? '#059669' : '#6B7280' }}>
            {pct}% complete
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: pct === 100
                ? 'linear-gradient(90deg, #059669, #10B981)'
                : 'linear-gradient(90deg, #2563EB, #7C3AED)',
            }}
          />
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold" style={{ color: pct === 100 ? '#059669' : '#D97706' }}>
          {pct === 100 ? (
            <>
              <CheckCircle className="w-3.5 h-3.5 text-green-600" />
              <span>{editedFields} of {totalFields} fields completed • All filled!</span>
            </>
          ) : (
            <>
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>{editedFields} fields completed • {totalFields - editedFields} remaining</span>
            </>
          )}
        </div>

        {/* Toggle show all */}
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-2 text-[10px] text-blue-500 hover:text-blue-700 flex items-center gap-1"
        >
          <Edit3 className="w-3 h-3" />
          {showAll ? 'Show smart fields only' : 'Show all text elements'}
        </button>

        <div className="mt-2.5 p-2 bg-blue-50/60 border border-blue-100 rounded-lg text-[10px] text-blue-700 leading-normal">
          💡 <strong>Tip:</strong> Double-click any text on the template to edit it directly.
        </div>
      </div>

      {/* Scrollable field list */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {orderedGroups.map((group) => {
            const groupFields = grouped[group];
            if (!groupFields || groupFields.length === 0) return null;
            const isCollapsed = collapsedGroups.has(group);
            const groupComplete = groupFields.every(f => f.el.type !== 'text' || !isLikelyPlaceholder(f.el.content ?? ''));
            const textFields = groupFields.filter(f => f.el.type === 'text');
            const filledCount = textFields.filter(f => !isLikelyPlaceholder(f.el.content ?? '')).length;
            const totalCount = textFields.length;

            return (
              <div key={group} className="rounded-xl overflow-hidden border border-gray-100">
                {/* Group header */}
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                  onClick={() => toggleGroup(group)}
                >
                  <span className="text-sm">{GROUP_ICONS[group] ?? '📝'}</span>
                  <span className="text-[11px] font-bold text-gray-700 flex-1">{group}</span>
                  {totalCount > 0 && (
                    <span className="text-[10px] text-gray-500 font-semibold mr-1">
                      {filledCount}/{totalCount}
                    </span>
                  )}
                  {groupComplete ? (
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex-shrink-0" />
                  )}
                  {isCollapsed
                    ? <ChevronRight className="w-3 h-3 text-gray-400 ml-1" />
                    : <ChevronDown className="w-3 h-3 text-gray-400 ml-1" />
                  }
                </button>

                {/* Group fields */}
                {!isCollapsed && (
                  <div className="p-2 space-y-1 bg-white">
                    {groupFields.map((entry) => (
                      <FieldRow
                        key={entry.el.id}
                        entry={entry}
                        isSelected={selectedId === entry.el.id}
                        onSelect={() => onSelectElement(entry.el.id)}
                        onUpdate={(val) => onUpdateElement(entry.el.id, { content: val })}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {fields.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center px-4">
              <CheckCircle className="w-10 h-10 text-green-400 mb-3" />
              <p className="text-sm font-bold text-gray-700 mb-1">All fields filled!</p>
              <p className="text-xs text-gray-500">Your document is ready. Click "Download" to export.</p>
            </div>
          )}
        </div>
      </div>

      {/* Reset hint */}
      <div className="px-3 py-2 border-t border-gray-100 flex-shrink-0">
        <p className="text-[9px] text-gray-400 text-center">
          💡 Click any field above to select it on canvas, then edit directly or type here.
        </p>
      </div>
    </div>
  );
}
