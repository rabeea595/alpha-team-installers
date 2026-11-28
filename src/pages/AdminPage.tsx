import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { MotionCard3D } from '@/src/components/MotionCard3D';

type EstimateStatus = 'new' | 'contacted' | 'quoted' | 'scheduled' | 'archived';

interface EstimatePhoto {
  id: number;
  storedFilename: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
}

interface EstimateItem {
  id: number;
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: 'standard' | 'soon' | 'emergency';
  preferredContact: 'phone' | 'email';
  message: string;
  status: EstimateStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
  photos: EstimatePhoto[];
}

interface EstimateStats {
  total: number;
  newCount: number;
  contactedCount: number;
  quotedCount: number;
  scheduledCount: number;
  archivedCount: number;
  emergencyCount: number;
}

interface BootstrapStatus {
  requiresSetup: boolean;
  envPasscodeConfigured: boolean;
  emailResetAvailable: boolean;
}

const STATUS_OPTIONS: { value: EstimateStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'quoted', label: 'Quoted' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'archived', label: 'Archived' },
];

function AuthenticatedPhotoThumb({
  photo,
  token,
  onOpen,
}: {
  photo: EstimatePhoto;
  token: string;
  onOpen: (objectUrl: string, title: string) => void;
}) {
  const [thumbUrl, setThumbUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    fetch(`/api/admin/uploads/${encodeURIComponent(photo.storedFilename)}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!active || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setThumbUrl(objectUrl);
      })
      .catch(() => undefined);

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [photo.storedFilename, token]);

  return (
    <button
      type="button"
      onClick={() => thumbUrl && onOpen(thumbUrl, photo.originalName)}
      className="group relative w-20 h-20 rounded-lg overflow-hidden border border-[#DCE4EE] bg-[#F3F6FA] shrink-0"
      title={`Inspect ${photo.originalName}`}
    >
      {thumbUrl ? (
        <img
          src={thumbUrl}
          alt={photo.originalName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      ) : (
        <span className="text-[11px] text-[#546375]">Loading</span>
      )}
      <span className="absolute inset-0 bg-[#162235]/0 group-hover:bg-[#162235]/30 flex items-center justify-center transition-colors">
        <Eye className="w-4 h-4 text-white opacity-0 group-hover:opacity-100" />
      </span>
    </button>
  );
}

export function AdminPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [token, setToken] = useState<string | null>(null);
  const [bootstrap, setBootstrap] = useState<BootstrapStatus | null>(null);

  // Auth & reset views
  const [authView, setAuthView] = useState<'login' | 'forgot' | 'reset'>('login');
  const [resetToken, setResetToken] = useState<string>('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // In-app Change Password drawer (when signed in)
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmNewPw, setConfirmNewPw] = useState('');
  const [changePwError, setChangePwError] = useState<string | null>(null);
  const [changePwSuccess, setChangePwSuccess] = useState<string | null>(null);
  const [changePwLoading, setChangePwLoading] = useState(false);

  // Dashboard leads state
  const [estimates, setEstimates] = useState<EstimateItem[]>([]);
  const [stats, setStats] = useState<EstimateStats>({
    total: 0,
    newCount: 0,
    contactedCount: 0,
    quotedCount: 0,
    scheduledCount: 0,
    archivedCount: 0,
    emergencyCount: 0,
  });
  const [statusFilter, setStatusFilter] = useState<'all' | EstimateStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savedBannerId, setSavedBannerId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<{ url: string; title: string } | null>(null);

  const fetchBootstrapStatus = useCallback(() => {
    fetch('/api/admin/bootstrap-status')
      .then((res) => res.json())
      .then((data: Partial<BootstrapStatus>) => {
        setBootstrap({
          requiresSetup: Boolean(data.requiresSetup),
          envPasscodeConfigured: Boolean(data.envPasscodeConfigured),
          emailResetAvailable: Boolean(data.emailResetAvailable),
        });
      })
      .catch(() => {
        setBootstrap({
          requiresSetup: false,
          envPasscodeConfigured: false,
          emailResetAvailable: false,
        });
      });
  }, []);

  useEffect(() => {
    fetchBootstrapStatus();
  }, [fetchBootstrapStatus]);

  // Capture ?resetToken=... into React state and strip it from URL history immediately
  useEffect(() => {
    const incomingToken = searchParams.get('resetToken');
    if (incomingToken && /^[a-f0-9]{64}$/i.test(incomingToken)) {
      setResetToken(incomingToken.toLowerCase());
      setAuthView('reset');
      setToken(null);
      setAuthError(null);
      setAuthNotice(null);
      navigate('/admin/', { replace: true });
    }
  }, [searchParams, navigate]);

  const loadEstimates = useCallback(async () => {
    if (!token) return;
    setLoadingLeads(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (searchQuery.trim()) params.set('q', searchQuery.trim());

      const res = await fetch(`/api/admin/estimates?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        setToken(null);
        setAuthError('Your session expired or was signed out. Please sign in again.');
        return;
      }

      const data = (await res.json()) as {
        stats?: EstimateStats;
        estimates?: EstimateItem[];
      };

      if (data.stats) setStats(data.stats);
      if (data.estimates) {
        setEstimates(data.estimates);
        const draftMap: Record<number, string> = {};
        for (const item of data.estimates) {
          draftMap[item.id] = item.internalNotes;
        }
        setNotesDraft(draftMap);
      }
    } finally {
      setLoadingLeads(false);
    }
  }, [token, statusFilter, searchQuery]);

  useEffect(() => {
    if (token) {
      loadEstimates();
    }
  }, [token, loadEstimates]);

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError('Choose a password with at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Setup failed.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      fetchBootstrapStatus();
      setToken(data.token);
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        error?: string;
        requiresSetup?: boolean;
      };
      if (data.requiresSetup) {
        fetchBootstrapStatus();
        setAuthError(null);
        return;
      }
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Sign-in failed.');
        return;
      }
      setPassword('');
      setToken(data.token);
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleForgotPassword = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setAuthError(data.error || 'Unable to send reset email.');
        return;
      }
      setAuthNotice(
        data.message ||
          'If email delivery is configured, a reset link has been sent to the business email.',
      );
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCompleteReset = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);
    if (password.length < 8) {
      setAuthError('New password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, newPassword: password }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setAuthError(data.error || 'Could not reset password.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      setResetToken('');
      setAuthView('login');
      setAuthNotice(
        data.message || 'Password updated. Please sign in with your new password.',
      );
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setChangePwError(null);
    setChangePwSuccess(null);

    if (newPw.length < 8) {
      setChangePwError('New password must be at least 8 characters.');
      return;
    }
    if (newPw !== confirmNewPw) {
      setChangePwError('New passwords do not match.');
      return;
    }

    setChangePwLoading(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword: currentPw, newPassword: newPw }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setChangePwError(data.error || 'Failed to update password.');
        return;
      }
      if (data.token) {
        setToken(data.token);
      }
      setCurrentPw('');
      setNewPw('');
      setConfirmNewPw('');
      setChangePwSuccess(
        data.message || 'Password updated and other active sessions signed out.',
      );
    } catch {
      setChangePwError('Unable to reach server.');
    } finally {
      setChangePwLoading(false);
    }
  };

  const handleSaveEstimate = async (id: number, nextStatus?: EstimateStatus) => {
    if (!token) return;
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/estimates/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: nextStatus,
          internalNotes: notesDraft[id] ?? '',
        }),
      });
      if (res.ok) {
        setSavedBannerId(id);
        setTimeout(() => setSavedBannerId(null), 2000);
        await loadEstimates();
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteEstimate = async (id: number) => {
    if (!token) return;
    const res = await fetch(`/api/admin/estimates/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setConfirmDeleteId(null);
      await loadEstimates();
    }
  };

  return (
    <>
      <SeoHead
        title="Estimator Lead Portal | Alpha Team Installers & Finishers"
        description="Protected estimate request management portal for Alpha Team Installers & Finishers LLC."
        canonicalPath="/admin/"
      />

      <section className="bg-hero-mist border-b border-[#DCE4EE] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono-spec font-semibold text-[#365E84] mb-1">
              Alpha Team Internal Workspace
            </p>
            <h1 className="text-3xl font-extrabold text-[#162235]">Estimator Lead Portal</h1>
          </div>
          {token && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowChangePassword((prev) => !prev);
                  setChangePwError(null);
                  setChangePwSuccess(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold border rounded-full transition-colors ${
                  showChangePassword
                    ? 'bg-[#365E84] text-white border-[#365E84]'
                    : 'bg-white text-[#162235] border-[#DCE4EE] hover:border-[#365E84]'
                }`}
              >
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                <span>Change Password</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setToken(null);
                  setEstimates([]);
                  setShowChangePassword(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white text-[#162235] border border-[#DCE4EE] rounded-full hover:border-[#365E84]"
              >
                <LogOut className="w-4 h-4 text-[#365E84]" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#F3F6FA] py-12 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!token ? (
            <div className="max-w-md mx-auto bg-white border border-[#DCE4EE] rounded-2xl p-7 shadow-sm">
              {bootstrap === null ? (
                <p className="text-sm text-[#546375]">Checking portal configuration...</p>
              ) : authView === 'reset' && resetToken ? (
                <form onSubmit={handleCompleteReset} className="space-y-4">
                  <div className="flex items-center gap-2 text-[#365E84]">
                    <KeyRound className="w-5 h-5" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#162235]">Set New Admin Password</h2>
                  </div>
                  <p className="text-sm text-[#546375]">
                    Choose a new password (at least 8 characters). This single-use reset link will
                    also sign out any other active sessions.
                  </p>
                  {authError && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="reset-new-pass"
                      className="block text-sm font-semibold text-[#162235] mb-1"
                    >
                      New Admin Password
                    </label>
                    <input
                      id="reset-new-pass"
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reset-confirm-pass"
                      className="block text-sm font-semibold text-[#162235] mb-1"
                    >
                      Confirm New Password
                    </label>
                    <input
                      id="reset-confirm-pass"
                      type="password"
                      required
                      minLength={8}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60"
                  >
                    {authLoading ? 'Updating Password...' : 'Save New Password'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthView('login');
                      setAuthError(null);
                    }}
                    className="w-full text-xs font-semibold text-[#365E84] hover:underline"
                  >
                    Back to Sign In
                  </button>
                </form>
              ) : bootstrap.requiresSetup ? (
                <form onSubmit={handleSetup} className="space-y-4">
                  <div className="flex items-center gap-2 text-[#365E84]">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#162235]">
                      First-Time Admin Password Setup
                    </h2>
                  </div>
                  <p className="text-sm text-[#546375]">
                    Set the estimator password to protect customer estimate requests and uploaded
                    photos. (You can also configure <code className="font-mono-spec">ADMIN_PASSCODE</code> in{' '}
                    <code className="font-mono-spec">.env</code>.)
                  </p>
                  {authError && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="setup-pass"
                      className="block text-sm font-semibold text-[#162235] mb-1"
                    >
                      New Admin Password (min 8 characters)
                    </label>
                    <input
                      id="setup-pass"
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="setup-confirm"
                      className="block text-sm font-semibold text-[#162235] mb-1"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="setup-confirm"
                      type="password"
                      required
                      minLength={8}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60"
                  >
                    {authLoading ? 'Saving Password...' : 'Save Password & Enter Portal'}
                  </button>
                </form>
              ) : authView === 'forgot' ? (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="flex items-center gap-2 text-[#365E84]">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#162235]">Reset Admin Password</h2>
                  </div>

                  {bootstrap.envPasscodeConfigured ? (
                    <p className="text-sm leading-relaxed text-[#546375]">
                      This server currently uses <code className="font-mono-spec">ADMIN_PASSCODE</code> in{' '}
                      <code className="font-mono-spec">.env</code> (or hosting Secrets). Update{' '}
                      <code className="font-mono-spec">ADMIN_PASSCODE</code> there and restart the
                      server, or clear it to manage passwords by email inside this portal.
                    </p>
                  ) : !bootstrap.emailResetAvailable ? (
                    <p className="text-sm leading-relaxed text-[#546375]">
                      Email password reset is not active yet because SMTP settings (
                      <code className="font-mono-spec">SMTP_HOST</code>,{' '}
                      <code className="font-mono-spec">SMTP_USER</code>,{' '}
                      <code className="font-mono-spec">SMTP_PASS</code>) are blank in{' '}
                      <code className="font-mono-spec">.env</code>. Configure SMTP or set{' '}
                      <code className="font-mono-spec">ADMIN_PASSCODE</code> in{' '}
                      <code className="font-mono-spec">.env</code> to reset access.
                    </p>
                  ) : (
                    <>
                      <p className="text-sm leading-relaxed text-[#546375]">
                        Send a single-use password reset link (valid for 15 minutes) to the
                        configured business administrator email address.
                      </p>
                      {authError && (
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{authError}</span>
                        </div>
                      )}
                      {authNotice && (
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{authNotice}</span>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60"
                      >
                        {authLoading ? 'Sending Reset Link...' : 'Email Reset Link'}
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setAuthView('login');
                      setAuthError(null);
                      setAuthNotice(null);
                    }}
                    className="w-full text-xs font-semibold text-[#365E84] hover:underline pt-1"
                  >
                    Back to Sign In
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="flex items-center gap-2 text-[#365E84]">
                    <Lock className="w-5 h-5" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#162235]">Sign In to Lead Portal</h2>
                  </div>
                  <p className="text-sm text-[#546375]">
                    Enter your administrator passcode to view estimate requests and photos.
                  </p>
                  {authError && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  {authNotice && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{authNotice}</span>
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="login-pass"
                      className="block text-sm font-semibold text-[#162235] mb-1"
                    >
                      Admin Passcode
                    </label>
                    <input
                      id="login-pass"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60"
                  >
                    {authLoading ? 'Signing In...' : 'Sign In'}
                  </button>
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthView('forgot');
                        setAuthError(null);
                        setAuthNotice(null);
                      }}
                      className="text-xs font-semibold text-[#365E84] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {/* Inline Change Password Panel */}
              {showChangePassword && (
                <div className="bg-white border border-[#DCE4EE] rounded-2xl p-6 max-w-2xl">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2 text-[#162235]">
                      <KeyRound className="w-5 h-5 text-[#365E84]" aria-hidden="true" />
                      <h2 className="text-lg font-bold">Change Estimator Password</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowChangePassword(false)}
                      aria-label="Close password form"
                      className="p-1 text-[#546375] hover:text-[#162235]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {bootstrap?.envPasscodeConfigured ? (
                    <p className="text-sm text-[#546375]">
                      Your password is currently set via the{' '}
                      <code className="font-mono-spec">ADMIN_PASSCODE</code> environment variable.
                      Update <code className="font-mono-spec">ADMIN_PASSCODE</code> in{' '}
                      <code className="font-mono-spec">.env</code> (or hosting Secrets) and restart
                      the server to change it.
                    </p>
                  ) : (
                    <form onSubmit={handleChangePassword} className="space-y-4">
                      {changePwError && (
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{changePwError}</span>
                        </div>
                      )}
                      {changePwSuccess && (
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{changePwSuccess}</span>
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label
                            htmlFor="cp-current"
                            className="block text-xs font-semibold text-[#162235] mb-1"
                          >
                            Current Password
                          </label>
                          <input
                            id="cp-current"
                            type="password"
                            required
                            value={currentPw}
                            onChange={(e) => setCurrentPw(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="cp-new"
                            className="block text-xs font-semibold text-[#162235] mb-1"
                          >
                            New Password (8+ chars)
                          </label>
                          <input
                            id="cp-new"
                            type="password"
                            required
                            minLength={8}
                            value={newPw}
                            onChange={(e) => setNewPw(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="cp-confirm"
                            className="block text-xs font-semibold text-[#162235] mb-1"
                          >
                            Confirm New Password
                          </label>
                          <input
                            id="cp-confirm"
                            type="password"
                            required
                            minLength={8}
                            value={confirmNewPw}
                            onChange={(e) => setConfirmNewPw(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#365E84]"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={changePwLoading}
                        className="px-5 py-2.5 text-xs font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60"
                      >
                        {changePwLoading ? 'Updating...' : 'Update Password'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Summary Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MotionCard3D>
                  <div className="bg-white border border-[#DCE4EE] rounded-xl p-5">
                    <p className="text-xs font-medium text-[#546375]">Total Requests</p>
                    <p className="mt-1 text-3xl font-extrabold text-[#162235] tabular-nums">
                      {stats.total}
                    </p>
                  </div>
                </MotionCard3D>
                <MotionCard3D>
                  <div className="bg-[#365E84] text-white rounded-xl p-5">
                    <p className="text-xs font-medium text-[#D6E4F0]">New Unread</p>
                    <p className="mt-1 text-3xl font-extrabold tabular-nums">{stats.newCount}</p>
                  </div>
                </MotionCard3D>
                <MotionCard3D>
                  <div className="bg-white border border-[#DCE4EE] rounded-xl p-5">
                    <p className="text-xs font-medium text-[#546375]">Quoted / Scheduled</p>
                    <p className="mt-1 text-3xl font-extrabold text-[#162235] tabular-nums">
                      {stats.quotedCount + stats.scheduledCount}
                    </p>
                  </div>
                </MotionCard3D>
                <MotionCard3D>
                  <div className="bg-[#162235] text-white rounded-xl p-5">
                    <p className="text-xs font-medium text-[#9CB0C4]">Urgent / Emergency</p>
                    <p className="mt-1 text-3xl font-extrabold tabular-nums">
                      {stats.emergencyCount}
                    </p>
                  </div>
                </MotionCard3D>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(['all', ...STATUS_OPTIONS.map((s) => s.value)] as const).map((st) => {
                    const active = statusFilter === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-full capitalize transition-colors ${
                          active
                            ? 'bg-[#365E84] text-white'
                            : 'bg-white text-[#546375] border border-[#DCE4EE] hover:text-[#162235]'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-[#546375] absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, city, or ID..."
                      className="pl-9 pr-3.5 py-2 text-sm bg-white border border-[#DCE4EE] rounded-full text-[#162235] focus:outline-none focus:border-[#365E84]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={loadEstimates}
                    aria-label="Refresh estimate requests"
                    className="p-2.5 bg-white border border-[#DCE4EE] rounded-full text-[#162235] hover:border-[#365E84]"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${loadingLeads ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Leads List */}
              {estimates.length === 0 ? (
                <div className="bg-white border border-[#DCE4EE] rounded-xl p-10 text-center text-sm text-[#546375]">
                  No estimate requests match the current filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {estimates.map((item) => (
                    <article
                      key={item.id}
                      className="bg-white border border-[#DCE4EE] rounded-2xl p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono-spec font-semibold text-[#365E84]">
                            #{item.referenceCode} · {new Date(item.createdAt).toLocaleString()} ·{' '}
                            {item.urgency === 'emergency' ? 'URGENT' : item.urgency}
                          </p>
                          <h2 className="text-xl font-bold text-[#162235] mt-0.5">
                            {item.fullName}
                          </h2>
                          <p className="text-sm text-[#546375] mt-0.5">
                            {item.phone} · {item.email} · Preferred: {item.preferredContact}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <select
                            aria-label={`Status for ${item.referenceCode}`}
                            value={item.status}
                            onChange={(e) =>
                              handleSaveEstimate(item.id, e.target.value as EstimateStatus)
                            }
                            className="px-3 py-1.5 text-xs font-semibold bg-[#F3F6FA] border border-[#DCE4EE] rounded-full text-[#162235]"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label={`Delete ${item.referenceCode}`}
                            className="p-2 text-[#546375] hover:text-[#B42318] rounded-full hover:bg-[#FEF2F2]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="text-xs font-medium text-[#546375]">
                        City: <strong className="text-[#162235]">{item.city || 'Not specified'}</strong>{' '}
                        · Service:{' '}
                        <strong className="text-[#162235]">{item.service || 'General'}</strong>
                      </div>

                      <p className="text-sm leading-relaxed text-[#162235] bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-4 whitespace-pre-wrap">
                        {item.message}
                      </p>

                      {item.photos.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-[#546375] mb-2">
                            Attached Photos ({item.photos.length})
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {item.photos.map((photo) => (
                              <AuthenticatedPhotoThumb
                                key={photo.id}
                                photo={photo}
                                token={token}
                                onOpen={(url, title) => setPreviewPhoto({ url, title })}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-3 border-t border-[#DCE4EE] flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <input
                          type="text"
                          value={notesDraft[item.id] ?? ''}
                          onChange={(e) =>
                            setNotesDraft((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder="Add internal estimator notes (site visit date, bid amount, texture notes)..."
                          className="flex-1 px-3.5 py-2 text-sm border border-[#DCE4EE] rounded-lg text-[#162235] focus:outline-none focus:border-[#365E84]"
                        />
                        <button
                          type="button"
                          disabled={savingId === item.id}
                          onClick={() => handleSaveEstimate(item.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60"
                        >
                          {savedBannerId === item.id && <CheckCircle2 className="w-3.5 h-3.5" />}
                          <span>{savedBannerId === item.id ? 'Saved' : 'Save Note'}</span>
                        </button>
                      </div>

                      {confirmDeleteId === item.id && (
                        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
                          <span>Permanently delete request #{item.referenceCode} and its photos?</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteEstimate(item.id)}
                              className="px-3 py-1.5 font-semibold bg-[#B42318] text-white rounded-full"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-3 py-1.5 font-semibold bg-white text-[#162235] border border-[#DCE4EE] rounded-full"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {previewPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewPhoto.title}
          className="fixed inset-0 z-50 bg-[#0F1826]/85 flex items-center justify-center p-4"
          onClick={() => setPreviewPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#DCE4EE]">
              <span className="text-sm font-semibold text-[#162235] truncate">
                {previewPhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                aria-label="Close photo preview"
                className="p-1.5 rounded-full hover:bg-[#F3F6FA]"
              >
                <X className="w-5 h-5 text-[#162235]" />
              </button>
            </div>
            <div className="bg-[#162235] max-h-[75vh] flex items-center justify-center">
              <img
                src={previewPhoto.url}
                alt={previewPhoto.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
