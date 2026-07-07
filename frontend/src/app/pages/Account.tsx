import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { User, Settings, FileText, Clock, Star, LogOut, Bell, Shield, CreditCard, Edit3 } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { TemplateThumbnail } from '../components/templates/TemplateThumbnail';
import { getCurrentUser, clearCurrentUser, setCurrentUser } from '../services/auth';
import { getProfile, updateProfile, fetchDocuments } from '../services/api';

type Tab = 'overview' | 'settings' | 'billing';

interface UserProfile {
  name: string;
  email: string;
  company: string;
  memberSince: string;
}

export default function Account() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [saved, setSaved] = useState(false);
  const [recent, setRecent] = useState([]);
  const [stats, setStats] = useState({ lettersCreated: 0, pdfExports: 0, templatesUsed: [] as string[] });
  const [loading, setLoading] = useState(true);
  const [authUser, setAuthUser] = useState(getCurrentUser());

  useEffect(() => {
    if (!authUser) {
      navigate('/login', { replace: true });
      return;
    }

    let isMounted = true;
    async function loadData() {
      try {
        const profileData = await getProfile(authUser.email);
        const documents = await fetchDocuments();
        const templatesUsed = Array.from(new Set(documents.map((doc) => doc.template_id)));
        if (!isMounted) return;
        setProfile(profileData);
        setRecent(documents);
        setStats({
          lettersCreated: documents.length,
          pdfExports: documents.reduce((total, doc) => total + (doc.export_count ?? 0), 0),
          templatesUsed,
        });
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [authUser, navigate]);

  const uniqueTemplates = stats.templatesUsed.length;

  const initials = (profile?.name ?? 'Your Name')
    .split(' ')
    .map(w => w[0] ?? '')
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U';

  const TABS: { id: Tab; icon: typeof User; label: string }[] = [
    { id: 'overview', icon: User, label: 'Overview' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'billing', icon: CreditCard, label: 'Billing' },
  ];

  const handleSaveProfile = async () => {
    if (!profile || !authUser) return;
    try {
      const updated = await updateProfile(profile, authUser.email);
      setProfile(updated);
      if (updated.email !== authUser.email) {
        setCurrentUser({ ...authUser, email: updated.email, name: updated.name });
        setAuthUser({ ...authUser, email: updated.email, name: updated.name });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSignOut = () => {
    clearCurrentUser();
    navigate('/login', { replace: true });
  };

  const handleCancel = async () => {
    if (!authUser) return;
    const refreshed = await getProfile(authUser.email);
    setProfile(refreshed);
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#F8FAFC' }} className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Profile header */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
            {initials}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">{profile?.name ?? 'Your Name'}</h1>
            <p className="text-sm text-gray-500">{profile?.email ?? 'you@company.com'}{profile?.company ? ` · ${profile.company}` : ''}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
                <Star className="w-3 h-3" /> Free Plan
              </span>
              <span className="text-xs text-gray-400">Member since {profile?.memberSince ?? '—'}</span>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('settings')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Profile
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar nav */}
          <div className="w-48 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 p-2 sticky top-6">
              {TABS.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left"
                  style={{
                    backgroundColor: activeTab === id ? '#EFF6FF' : 'transparent',
                    color: activeTab === id ? '#2563EB' : '#374151',
                  }}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
              <div className="mt-1 pt-1 border-t border-gray-100">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Letters Created', value: String(stats.lettersCreated), icon: FileText, color: '#2563EB', bg: '#EFF6FF' },
                    { label: 'PDF Exports', value: String(stats.pdfExports), icon: Bell, color: '#059669', bg: '#ECFDF5' },
                    { label: 'Recent Documents', value: String(recent.length), icon: Star, color: '#D97706', bg: '#FFFBEB' },
                    { label: 'Templates Used', value: String(uniqueTemplates), icon: Shield, color: '#7C3AED', bg: '#F5F3FF' },
                  ].map(({ label, value, icon: Icon, color, bg }) => (
                    <div key={label} className="bg-white rounded-2xl border border-gray-200 p-4">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: bg }}>
                        <Icon className="w-4 h-4" style={{ color }} />
                      </div>
                      <div className="text-2xl font-extrabold mb-0.5" style={{ color }}>{value}</div>
                      <div className="text-xs text-gray-500">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Recent work */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" /> Recent Work
                    </h3>
                    <Link to="/templates" className="text-sm text-blue-600 hover:underline font-medium">+ New Letter</Link>
                  </div>
                  {recent.length === 0 ? (
                    <div className="text-center py-8">
                      <FileText className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                      <p className="text-sm text-gray-400 font-medium">No documents yet</p>
                      <p className="text-xs text-gray-400 mt-1">Open a template to get started</p>
                      <Link to="/templates" className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: '#2563EB' }}>
                        Browse Templates
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recent.map((item) => {
                        const tmpl = TEMPLATES.find((t) => t.id === item.templateId);
                        return (
                          <div key={item.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                            <div className="w-10 h-14 rounded overflow-hidden flex-shrink-0 border border-gray-200">
                              {tmpl && <TemplateThumbnail template={tmpl} scale={0.125} />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-gray-900 truncate">{item.name}</div>
                              <div className="text-xs text-gray-400">{item.date}</div>
                            </div>
                            <div>
                              <span
                                className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                style={{
                                  backgroundColor: item.status === 'Sent' ? '#ECFDF5' : '#FEF3C7',
                                  color: item.status === 'Sent' ? '#059669' : '#D97706',
                                }}
                              >
                                {item.status}
                              </span>
                            </div>
                            <Link
                              to={`/editor/${item.templateId}`}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-50"
                            >
                              Edit
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Saved templates */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-yellow-400" /> Popular Templates
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    {TEMPLATES.slice(0, 3).map((tmpl) => (
                      <Link key={tmpl.id} to={`/editor/${tmpl.id}`} className="group rounded-xl overflow-hidden border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all">
                        <div className="overflow-hidden">
                          <TemplateThumbnail template={tmpl} scale={0.22} />
                        </div>
                        <div className="px-2 py-1.5">
                          <div className="text-xs font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{tmpl.name}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-6">Account Settings</h3>
                <div className="space-y-5 max-w-md">
                  {[
                    { label: 'Full Name', key: 'name' as keyof UserProfile },
                    { label: 'Email Address', key: 'email' as keyof UserProfile },
                    { label: 'Company Name', key: 'company' as keyof UserProfile },
                  ].map(({ label, key }) => (
                    <div key={key}>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                      <input
                        type="text"
                        value={profile?.[key] ?? ''}
                        onChange={e => setProfile(prev => ({ ...(prev ?? {}), [key]: e.target.value } as UserProfile))}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Default Template Style</label>
                    <select className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400">
                      <option>Professional</option>
                      <option>Modern</option>
                      <option>Minimalist</option>
                    </select>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={handleSaveProfile}
                      className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                      style={{ background: '#2563EB' }}
                    >
                      {saved ? '✓ Saved!' : 'Save Changes'}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Gemini AI</div>
                    <p className="text-xs text-gray-500 mb-2">
                      AI features require a Gemini API key. Your key is stored locally and never sent to our servers.
                    </p>
                    <Link to="/editor" className="text-xs text-blue-600 hover:underline">
                      Configure API key in the editor →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="text-base font-bold text-gray-900 mb-4">Current Plan</h3>
                  <div className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-200 bg-gray-50">
                    <div>
                      <div className="text-base font-bold text-gray-900">Free Plan</div>
                      <div className="text-sm text-gray-500 mt-0.5">All templates · PDF export · Local storage</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-extrabold text-gray-700">$0</div>
                      <div className="text-xs text-gray-400">forever</div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="text-base font-bold text-gray-900 mb-4">Usage</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700 font-medium">Letters Created</span>
                      <span className="text-gray-500">{stats.lettersCreated} / Unlimited</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700 font-medium">PDF Exports</span>
                      <span className="text-gray-500">{stats.pdfExports} / Unlimited</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700 font-medium">Templates Used</span>
                      <span className="text-gray-500">{uniqueTemplates} / {TEMPLATES.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
