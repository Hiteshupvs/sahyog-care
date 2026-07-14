import { useState } from 'react';
import { Search, ShieldCheck, Zap, HeartHandshake, ArrowRight, Sparkles } from 'lucide-react';
import { stats } from '../data';

const memberOptions = [
  { id: 'self', label: 'Self' },
  { id: 'family', label: 'Self + Family' },
  { id: 'parents', label: 'Parents' },
  { id: 'senior', label: 'Senior Citizen' },
];

const sumInsuredOptions = ['₹3 Lakh', '₹5 Lakh', '₹10 Lakh', '₹25 Lakh', '₹50 Lakh', '₹1 Crore'];

export default function Hero({ onGetQuote }: { onGetQuote: (prefill?: { members: string; sumInsured: string }) => void }) {
  const [members, setMembers] = useState('family');
  const [sumInsured, setSumInsured] = useState('₹10 Lakh');

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 via-white to-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 grid-radial opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-gradient-to-br from-saffron-200/50 to-rose-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-40 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-teal-200/50 to-teal-100/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-max relative grid gap-10 pt-12 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pt-20 lg:pb-24">
        {/* Left: copy */}
        <div className="flex flex-col justify-center animate-fade-up">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-saffron-200 bg-saffron-50 px-3.5 py-1.5 text-xs font-semibold text-saffron-700">
            <Sparkles className="h-3.5 w-3.5" />
            Rated 4.7/5 by 1.2 lakh members
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ink-900 sm:text-5xl lg:text-6xl text-balance">
            Health insurance that{' '}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 bg-gradient-to-r from-saffron-600 to-rose-500 bg-clip-text text-transparent">
                stands by you
              </span>
              <svg
                className="absolute -bottom-1 left-0 z-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9C60 3 140 3 298 8" stroke="#ff9838" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
              </svg>
            </span>
            , when it matters most.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 text-balance">
            Cashless treatment at 11,000+ hospitals, claims settled in under 3 hours, and a dedicated
            care manager for every family. Find the right plan in two minutes.
          </p>

          {/* Trust badges */}
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {[
              { icon: Zap, text: '3-hour cashless claims' },
              { icon: ShieldCheck, text: 'IRDAI registered insurer' },
              { icon: HeartHandshake, text: 'Dedicated care manager' },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-sm font-medium text-ink-600">
                <b.icon className="h-4 w-4 text-teal-500" />
                {b.text}
              </div>
            ))}
          </div>

          {/* Stat strip */}
          <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white px-4 py-4">
                <div className="font-display text-2xl font-semibold text-ink-900">{s.value}</div>
                <div className="mt-0.5 text-xs font-medium text-ink-500">{s.label}</div>
                <div className="text-[11px] text-ink-400">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: plan finder card */}
        <div className="relative lg:pl-4 animate-fade-up [animation-delay:120ms]">
          {/* Floating accent cards */}
          <div className="pointer-events-none absolute -right-2 top-8 hidden rotate-3 rounded-2xl border border-ink-100 bg-white p-3 shadow-lift lg:flex lg:items-center lg:gap-2.5 animate-float">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50">
              <Zap className="h-4 w-4 text-teal-500" />
            </div>
            <div className="pr-2">
              <div className="text-[11px] font-medium text-ink-400">Claim approved</div>
              <div className="text-sm font-semibold text-ink-900">₹4.2 Lakh · 2h 48m</div>
            </div>
          </div>

          <div className="pointer-events-none absolute -left-6 bottom-6 hidden -rotate-2 rounded-2xl border border-ink-100 bg-white p-3 shadow-lift lg:flex lg:items-center lg:gap-2.5 animate-float [animation-delay:1.5s]">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-saffron-50">
              <HeartHandshake className="h-4 w-4 text-saffron-500" />
            </div>
            <div className="pr-2">
              <div className="text-[11px] font-medium text-ink-400">New member</div>
              <div className="text-sm font-semibold text-ink-900">Priya, Bengaluru</div>
            </div>
          </div>

          <div className="relative rounded-3xl border border-ink-100 bg-white/90 p-6 shadow-lift backdrop-blur sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink-900">Find your plan</h2>
                <p className="mt-1 text-sm text-ink-500">Free quote · No spam calls</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-rose-500 text-white shadow-glow">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Who do you want to cover?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {memberOptions.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setMembers(o.id)}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                        members === o.id
                          ? 'border-saffron-400 bg-saffron-50 text-saffron-700 shadow-soft'
                          : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Sum insured
                </label>
                <div className="flex flex-wrap gap-2">
                  {sumInsuredOptions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSumInsured(s)}
                      className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                        sumInsured === s
                          ? 'border-teal-400 bg-teal-50 text-teal-700'
                          : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onGetQuote({ members, sumInsured })}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-ink-800 hover:shadow-lift active:scale-[0.99]"
              >
                <Search className="h-4 w-4" />
                Show me plans
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-center text-xs text-ink-400">
                Starting <span className="font-semibold text-ink-600">₹499/month</span> · Cancel free
                within 15 days
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
