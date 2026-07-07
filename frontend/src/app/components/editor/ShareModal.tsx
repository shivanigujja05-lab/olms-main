import { useState } from 'react';
import { X, Link2, Check, Mail, Users, Eye, Edit3, MessageSquare, Lock, Globe, ChevronDown, Share2 } from 'lucide-react';

interface Props {
  templateName: string;
  onClose: () => void;
}

const ACCESS_LEVELS = [
  { id: 'view', icon: Eye, label: 'Can view', desc: 'Preview only, no edits' },
  { id: 'comment', icon: MessageSquare, label: 'Can comment', desc: 'Add comments only' },
  { id: 'edit', icon: Edit3, label: 'Can edit', desc: 'Full editing access' },
] as const;

export function ShareModal({ templateName, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [accessLevel, setAccessLevel] = useState<'view' | 'comment' | 'edit'>('view');
  const [linkAccess, setLinkAccess] = useState<'restricted' | 'anyone'>('restricted');
  const [showAccessMenu, setShowAccessMenu] = useState(false);

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const shareLink = typeof window !== 'undefined' ? window.location.href : '';
  const isNativeShareSupported = typeof navigator !== 'undefined' && typeof navigator.share !== 'undefined';

  const copyLink = () => {
    if (!shareLink) return;
    navigator.clipboard.writeText(shareLink)
      .then(() => {
        setCopied(true);
        setToastMessage('Link copied to clipboard!');
        setShowToast(true);
        setTimeout(() => setCopied(false), 2500);
        setTimeout(() => setShowToast(false), 3000);
      })
      .catch((err) => {
        console.error('Failed to copy: ', err);
        setToastMessage('Failed to copy link.');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      });
  };

  const handleNativeShare = async () => {
    if (!shareLink) return;
    try {
      await navigator.share({
        title: `OLMS Offer Letter Template`,
        text: `Customize and export this offer letter template: ${templateName}`,
        url: shareLink,
      });
      console.log('Shared successfully via native share');
    } catch (err) {
      console.warn('Native share dismissed or failed:', err);
    }
  };

  const inviteEmail = () => {
    const email = emailInput.trim();
    if (!email) return;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setToastMessage('Please enter a valid email address.');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }
    setToastMessage('Email invitation functionality will be available in a future update.');
    setShowToast(true);
    setEmailInput('');
    setTimeout(() => setShowToast(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
            >
              <Users className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Share & Collaborate</h2>
              <p className="text-[10px] text-gray-500 truncate max-w-[260px]">{templateName}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Invite by email */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
              Invite people
            </label>
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && inviteEmail()}
                placeholder="colleague@company.com"
                className="flex-1 px-3 py-2.5 text-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 transition-colors"
              />

              {/* Access level dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowAccessMenu(!showAccessMenu)}
                  className="h-full px-3 py-2.5 rounded-xl border-2 border-gray-200 text-xs font-semibold text-gray-700 flex items-center gap-1.5 hover:border-blue-300 transition-colors whitespace-nowrap"
                >
                  {ACCESS_LEVELS.find(a => a.id === accessLevel)?.label}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {showAccessMenu && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                    {ACCESS_LEVELS.map((level) => {
                      const Icon = level.icon;
                      return (
                        <button
                          key={level.id}
                          className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-gray-50 text-left transition-colors"
                          onClick={() => { setAccessLevel(level.id); setShowAccessMenu(false); }}
                        >
                          <Icon className="w-3.5 h-3.5 text-gray-500" />
                          <div>
                            <div className="text-xs font-semibold text-gray-800">{level.label}</div>
                            <div className="text-[9px] text-gray-400">{level.desc}</div>
                          </div>
                          {accessLevel === level.id && <Check className="w-3 h-3 text-blue-500 ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                onClick={inviteEmail}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
              >
                Invite
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-[10px] text-gray-400 font-semibold">OR SHARE VIA LINK</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Copy link */}
          <div>
            {/* Link access toggle */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                {linkAccess === 'anyone' ? <Globe className="w-3.5 h-3.5 text-blue-500" /> : <Lock className="w-3.5 h-3.5 text-gray-500" />}
                <span className="text-xs font-semibold text-gray-700">
                  {linkAccess === 'anyone' ? 'Anyone with the link' : 'Restricted access'}
                </span>
              </div>
              <button
                onClick={() => setLinkAccess(l => l === 'anyone' ? 'restricted' : 'anyone')}
                className="text-[10px] font-semibold text-blue-600 hover:text-blue-800"
              >
                {linkAccess === 'anyone' ? 'Make restricted' : 'Make public'}
              </button>
            </div>

            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-gray-500 truncate font-mono">{shareLink}</p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {isNativeShareSupported && (
                  <button
                    onClick={handleNativeShare}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-50 text-purple-600 hover:bg-purple-100 transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share...
                  </button>
                )}
                <button
                  onClick={copyLink}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                  style={{
                    backgroundColor: copied ? '#DCFCE7' : '#EFF6FF',
                    color: copied ? '#059669' : '#2563EB',
                  }}
                >
                  {copied ? <><Check className="w-3.5 h-3.5" /> Copied!</> : <><Link2 className="w-3.5 h-3.5" /> Copy link</>}
                </button>
              </div>
            </div>

            {linkAccess === 'anyone' && (
              <p className="mt-1.5 text-[10px] text-amber-600 flex items-center gap-1">
                <span>⚠️</span> Anyone with this link can view the document
              </p>
            )}
            <div className="mt-3 p-2.5 bg-blue-50 border border-blue-100 rounded-xl text-[10px] text-blue-700 leading-normal flex items-start gap-1.5">
              <span>ℹ️</span>
              <span>
                You are currently using a local development environment. Shared links will become publicly accessible after deployment.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-5">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
          >
            Done
          </button>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-gray-900 text-white text-xs font-semibold rounded-full shadow-lg z-[200] flex items-center gap-1.5 whitespace-nowrap"
            style={{ animation: 'toastFade 0.2s ease-out' }}
          >
            <style>{`
              @keyframes toastFade {
                0% { opacity: 0; transform: translate(-50%, 10px); }
                100% { opacity: 1; transform: translate(-50%, 0); }
              }
            `}</style>
            {toastMessage.includes('copied') ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : toastMessage.includes('valid') ? (
              <X className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Mail className="w-3.5 h-3.5 text-blue-400" />
            )}
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}
