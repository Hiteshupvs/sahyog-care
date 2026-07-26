import { useState, useEffect } from 'react';
import { X, Mail, Lock, User, ShieldCheck, Loader2, ArrowRight } from 'lucide-react';
import { signUp, signIn, type AppUser } from '../lib/Auth';

type Mode = 'login' | 'signup';

export default function AuthModal({
  open,
  onClose,
  onAuthed,
}: {
  open: boolean;
  onClose: () => void;
  onAuthed: (user: AppUser) => void;
}) {
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setMode('login');
      setName('');
      setEmail('');
      setPassword('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your name.');
      return;
    }

    setLoading(true);
    try {
      const user =
        mode === 'signup'
          ? signUp(name.trim(), email.trim(), password)
          : signIn(email.trim(), password);
      onAuthed(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl animate-slide-in">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-ink-900 to-ink-800 px-6 py-7 text-white sm:px-8">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-saffron-500/20 blur-3xl"
            aria-hidden="true"
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-ink-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-rose-500 shadow-soft">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h2>
              <p className="text-sm text-ink-300">
                {mode === 'login' ? 'Log in to manage your policies' : 'Join Sahyog Care in under a minute'}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-ink-100 px-6 pt-4 sm:px-8">
          {(['login', 'signup'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setError(null);
              }}
              className={`relative px-4 py-2.5 text-sm font-semibold transition-colors ${
                mode === m ? 'text-ink-900' : 'text-ink-400 hover:text-ink-600'
              }`}
            >
              {m === 'login' ? 'Log in' : 'Sign up'}
              {mode === m && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-saffron-500" />
              )}
            </button>
          ))}
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 space-y-4 px-6 py-6 sm:px-8">
          {mode === 'signup' && (
            <Field
              label="Full name"
              icon={<User className="h-4 w-4" />}
              type="text"
              value={name}
              onChange={setName}
              placeholder="e.g. Priya Sharma"
              autoComplete="name"
            />
          )}
          <Field
            label="Email"
            icon={<Mail className="h-4 w-4" />}
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="priya@example.com"
            autoComplete="email"
          />
          <Field
            label="Password"
            icon={<Lock className="h-4 w-4" />}
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="At least 6 characters"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 animate-fade-in">
              {error}
            </div>
          )}

          {mode === 'login' && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-500">
                <input type="checkbox" className="h-3.5 w-3.5 rounded border-ink-300 text-saffron-500 focus:ring-saffron-300" />
                Remember me
              </label>
              <a href="#" className="font-semibold text-saffron-600 hover:text-saffron-700">
                Forgot password?
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-ink-800 hover:shadow-lift active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {mode === 'login' ? 'Logging in…' : 'Creating account…'}
              </>
            ) : (
              <>
                {mode === 'login' ? 'Log in' : 'Create account'}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-ink-400">
            {mode === 'login' ? "Don't have an account? " : 'Already a member? '}
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError(null);
              }}
              className="font-semibold text-saffron-600 hover:text-saffron-700"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </form>

        {/* Footer */}
        <div className="border-t border-ink-100 px-6 py-4 sm:px-8">
          <div className="flex items-center justify-center gap-2 text-xs text-ink-400">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-500" />
            256-bit encrypted · We never share your data
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  icon,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
}: {
  label: string;
  icon: React.ReactNode;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
        {label}
      </label>
      <div className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-3.5 py-3 transition-all focus-within:border-saffron-400 focus-within:ring-2 focus-within:ring-saffron-200">
        <span className="text-ink-400">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400"
        />
      </div>
    </div>
  );
}
