import { useState, useEffect } from 'react';
import { Phone, ChevronDown, Menu, X,LogOut } from 'lucide-react';
import { type AppUser } from '../lib/Auth';

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Plans', href: '#plans' },
  { label: 'Why Sahyog', href: '#why' },
  { label: 'Claims', href: '#claims' },
  { label: 'FAQs', href: '#faqs' },
];

export default function Header({
  onGetQuote,
  onMemberLogin,
  user,
  onSignOut,
}: {
  onGetQuote: () => void;
  onMemberLogin: () => void;
  user: AppUser | null;
  onSignOut: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-soft border-b border-ink-100'
          : 'bg-white/60 backdrop-blur-md'
      }`}
    >

      {/* Main nav */}
      <div className="container-max flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <Logo />
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold text-ink-900">Sahyog Care</div>
            <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-teal-600">
              Health Insurance
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative rounded-lg px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:text-ink-900"
            >
              {l.label}
              <span className="absolute inset-x-3.5 -bottom-px h-px origin-left scale-x-0 bg-saffron-500 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <div className="hidden sm:flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-2.5 py-1.5 shadow-soft">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-rose-500 text-xs font-semibold text-white">
                {user.email[0]?.toUpperCase()}
              </div>
              <div className="hidden md:block leading-tight">
                <div className="max-w-[140px] truncate text-xs font-semibold text-ink-900">{user.email}</div>
                <div className="text-[10px] text-ink-400">Member</div>
              </div>
              <button
                onClick={onSignOut}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-50 hover:text-rose-500"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onMemberLogin}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-50"
            >
              Member login
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            onClick={onGetQuote}
            className="hidden sm:inline-flex items-center rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-ink-800 hover:shadow-lift active:scale-[0.98]"
          >
            Get a quote
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-50 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-100 bg-white animate-fade-in">
          <nav className="container-max flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-ink-100 pt-3">
              {user ? (
                <>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-rose-500 text-xs font-semibold text-white">
                      {user.email[0]?.toUpperCase()}
                    </div>
                    <span className="truncate">{user.email}</span>
                  </div>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onSignOut();
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 py-3 text-sm font-semibold text-ink-700"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onMemberLogin();
                  }}
                  className="rounded-xl border border-ink-200 px-4 py-3 text-sm font-semibold text-ink-700"
                >
                  Member login
                </button>
              )}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onGetQuote();
                }}
                className="rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white"
              >
                Get a quote
              </button>
              <a href="tel:18002004567" className="flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 py-3 text-sm font-semibold text-ink-700">
                <Phone className="h-4 w-4 text-saffron-600" />
                9884924504
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <div className="relative h-10 w-10 shrink-0">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-saffron-500 to-rose-500 shadow-soft" />
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" aria-hidden="true">
          <path
            d="M12 20.5c-3.6-3-8-6.2-8-11A4.5 4.5 0 0112 6a4.5 4.5 0 018 3.5c0 4.8-4.4 8-8 11z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path d="M9 11.5l2 2 4-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
