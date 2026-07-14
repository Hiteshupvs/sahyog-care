import { useState, useEffect, useMemo } from 'react';
import {
  X,
  Check,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Clock,
  IndianRupee,
  PartyPopper,
} from 'lucide-react';
import { planCategories } from '../data';
import { colorMap, type AccentColor } from './ui';

type QuotePrefill = { members?: string; sumInsured?: string; planId?: string };

const memberOptions = [
  { id: 'self', label: 'Self', base: 1, desc: 'Just you' },
  { id: 'family', label: 'Self + Family', base: 1.6, desc: 'You, spouse & kids' },
  { id: 'parents', label: 'Parents', base: 1.8, desc: 'Cover for parents' },
  { id: 'senior', label: 'Senior Citizen', base: 2.2, desc: 'Adults over 60' },
];

const sumInsuredOptions = [
  { label: '₹3 Lakh', value: 3, mult: 0.6 },
  { label: '₹5 Lakh', value: 5, mult: 0.8 },
  { label: '₹10 Lakh', value: 10, mult: 1 },
  { label: '₹25 Lakh', value: 25, mult: 1.6 },
  { label: '₹50 Lakh', value: 50, mult: 2.3 },
  { label: '₹1 Crore', value: 100, mult: 3.1 },
];

const ageBands = [
  { id: '18-35', label: '18 – 35', mult: 0.7 },
  { id: '36-45', label: '36 – 45', mult: 1 },
  { id: '46-55', label: '46 – 55', mult: 1.5 },
  { id: '56-65', label: '56 – 65', mult: 2.1 },
  { id: '65+', label: '65 +', mult: 2.6 },
];

type QuoteResult = {
  planId: string;
  planName: string;
  monthly: number;
  annual: number;
  sumInsuredLabel: string;
  color: AccentColor;
};

export default function QuoteModal({
  open,
  prefill,
  onClose,
}: {
  open: boolean;
  prefill: QuotePrefill | null;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [members, setMembers] = useState('family');
  const [sumInsured, setSumInsured] = useState('₹10 Lakh');
  const [age, setAge] = useState('36-45');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [results, setResults] = useState<QuoteResult[] | null>(null);

  // Apply prefill when opened
  useEffect(() => {
    if (open && prefill) {
      if (prefill.members) setMembers(prefill.members);
      if (prefill.sumInsured) setSumInsured(prefill.sumInsured);
      if (prefill.planId) {
        const plan = planCategories.find((p) => p.id === prefill.planId);
        if (plan) {
          // Pre-select member type that best matches the plan
          if (plan.id === 'senior') {
            setMembers('senior');
            setAge('56-65');
          } else if (plan.id === 'family' || plan.id === 'maternity') {
            setMembers('family');
          } else if (plan.id === 'individual') {
            setMembers('self');
          }
        }
      }
      setStep(0);
      setResults(null);
    }
  }, [open, prefill]);

  // Close on Escape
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

  const computeResults = useMemo(() => {
    return (): QuoteResult[] => {
      const memberOpt = memberOptions.find((m) => m.id === members) ?? memberOptions[1];
      const siOpt = sumInsuredOptions.find((s) => s.label === sumInsured) ?? sumInsuredOptions[2];
      const ageOpt = ageBands.find((a) => a.id === age) ?? ageBands[1];

      const matched = prefill?.planId
        ? planCategories.filter((p) => p.id === prefill.planId || p.id === 'individual')
        : planCategories.filter((p) =>
            members === 'senior'
              ? ['senior', 'critical'].includes(p.id)
              : members === 'parents'
                ? ['senior', 'critical', 'family'].includes(p.id)
                : members === 'self'
                  ? ['individual', 'critical', 'travel'].includes(p.id)
                  : ['family', 'maternity', 'individual', 'critical'].includes(p.id),
          );

      const picks = matched.length ? matched : planCategories.slice(0, 3);

      return picks.slice(0, 3).map((plan) => {
        const base = plan.startingPrice;
        const monthly = Math.round((base * memberOpt.base * siOpt.mult * ageOpt.mult) / 10) * 10;
        return {
          planId: plan.id,
          planName: plan.name,
          monthly,
          annual: monthly * 12 - Math.round(monthly * 12 * 0.12),
          sumInsuredLabel: sumInsured,
          color: plan.color as AccentColor,
        };
      });
    };
  }, [members, sumInsured, age, prefill]);

  if (!open) return null;

  const totalSteps = 3;

  const next = () => {
    if (step === 1) {
      setResults(computeResults());
    }
    setStep((s) => Math.min(s + 1, totalSteps));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canProceed = step === 0 ? !!members && !!sumInsured && !!age : step === 1 ? name.trim() && phone.length >= 10 : true;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-500 to-rose-500 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base font-semibold text-ink-900">Get your quote</div>
              <div className="text-xs text-ink-400">Step {Math.min(step + 1, totalSteps)} of {totalSteps}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress */}
        <div className="h-1 bg-ink-100">
          <div
            className="h-full bg-gradient-to-r from-saffron-500 to-rose-500 transition-all duration-500"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {step === 0 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-900">Who are you covering?</h3>
                <p className="mt-1 text-sm text-ink-500">This helps us shortlist the right plans.</p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">Member type</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {memberOptions.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setMembers(o.id)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        members === o.id
                          ? 'border-saffron-400 bg-saffron-50 ring-2 ring-saffron-200'
                          : 'border-ink-200 hover:border-ink-300'
                      }`}
                    >
                      <div className="text-sm font-semibold text-ink-900">{o.label}</div>
                      <div className="text-xs text-ink-400">{o.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">Eldest member's age</label>
                <div className="grid grid-cols-5 gap-2">
                  {ageBands.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setAge(a.id)}
                      className={`rounded-lg border py-2 text-sm font-medium transition-all ${
                        age === a.id
                          ? 'border-ink-900 bg-ink-900 text-white'
                          : 'border-ink-200 text-ink-600 hover:border-ink-300'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">Sum insured</label>
                <div className="flex flex-wrap gap-2">
                  {sumInsuredOptions.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => setSumInsured(s.label)}
                      className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                        sumInsured === s.label
                          ? 'border-teal-400 bg-teal-50 text-teal-700 ring-2 ring-teal-200'
                          : 'border-ink-200 text-ink-600 hover:border-ink-300'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-900">Where should we send your quotes?</h3>
                <p className="mt-1 text-sm text-ink-500">We'll WhatsApp you the personalised plan recommendations. No spam, ever.</p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">Full name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-200"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-500">Mobile number</label>
                <div className="flex items-center rounded-xl border border-ink-200 bg-white transition-all focus-within:border-saffron-400 focus-within:ring-2 focus-within:ring-saffron-200">
                  <span className="pl-4 pr-2 text-sm font-medium text-ink-500">+91</span>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="98765 43210"
                    inputMode="numeric"
                    className="w-full bg-transparent py-3 pr-4 text-sm text-ink-800 outline-none placeholder:text-ink-400"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-ink-50 p-4 text-sm text-ink-600">
                <div className="flex items-center gap-2 font-semibold text-ink-800">
                  <Sparkles className="h-4 w-4 text-saffron-500" />
                  Your selections
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Chip>{memberOptions.find((m) => m.id === members)?.label}</Chip>
                  <Chip>{ageBands.find((a) => a.id === age)?.label} years</Chip>
                  <Chip>{sumInsured} sum insured</Chip>
                </div>
              </div>
            </div>
          )}

          {step === 2 && results && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <PartyPopper className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-900">Your personalised plans, {name.split(' ')[0] || 'there'}!</h3>
                  <p className="text-sm text-ink-500">Three plans that best match your needs.</p>
                </div>
              </div>

              <div className="space-y-3">
                {results.map((r, i) => {
                  const c = colorMap[r.color];
                  return (
                    <div
                      key={r.planId}
                      className={`relative overflow-hidden rounded-2xl border p-5 transition-all animate-fade-up ${
                        i === 0 ? 'border-saffron-300 bg-saffron-50/40 shadow-soft' : 'border-ink-100 bg-white'
                      }`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      {i === 0 && (
                        <div className="absolute right-4 top-4 rounded-full bg-saffron-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Best match
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className={`text-xs font-semibold uppercase tracking-wide ${c.text}`}>{r.sumInsuredLabel} cover</div>
                          <h4 className="mt-1 font-display text-lg font-semibold text-ink-900">{r.planName}</h4>
                          <div className="mt-3 flex items-baseline gap-1">
                            <IndianRupee className="h-4 w-4 text-ink-500" />
                            <span className="font-display text-2xl font-semibold text-ink-900">{r.monthly.toLocaleString('en-IN')}</span>
                            <span className="text-sm text-ink-400">/month</span>
                          </div>
                          <div className="mt-1 text-xs text-ink-400">
                            or <span className="font-semibold text-teal-600">₹{r.annual.toLocaleString('en-IN')}/year</span> (save 12%)
                          </div>
                        </div>
                        <button className={`shrink-0 rounded-xl ${c.bgSolid} px-4 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lift active:scale-95`}>
                          Buy now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-800">
                <Clock className="h-4 w-4 shrink-0" />
                Quotes valid for 48 hours. Your care manager will call within 1 working day.
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-ink-100 px-6 py-4 sm:px-8">
          {step > 0 && step < totalSteps ? (
            <button
              onClick={back}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-600 transition-colors hover:bg-ink-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs text-ink-400">
              <ShieldCheck className="h-4 w-4 text-teal-500" />
              256-bit encrypted
            </div>
          )}

          {step < totalSteps - 1 ? (
            <button
              onClick={next}
              disabled={!canProceed}
              className="group inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-ink-800 hover:shadow-lift active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-ink-800 active:scale-[0.98]"
            >
              <Check className="h-4 w-4" />
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-ink-200 bg-white px-2.5 py-1 text-xs font-medium text-ink-700">
      {children}
    </span>
  );
}
