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
  CreditCard,
  Calendar,
  Lock,
  Building2,
  CheckCircle2,
  Loader2,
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

type PayMethod = 'card' | 'emi' | 'upi';

type EmiPlan = { id: string; months: number; label: string; interest: number };

const emiPlans: EmiPlan[] = [
  { id: '3m', months: 3, label: '3 months', interest: 0 },
  { id: '6m', months: 6, label: '6 months', interest: 0.04 },
  { id: '9m', months: 9, label: '9 months', interest: 0.06 },
  { id: '12m', months: 12, label: '12 months', interest: 0.08 },
];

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
  const [email, setEmail] = useState('');
  const [results, setResults] = useState<QuoteResult[] | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<QuoteResult | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [payMethod, setPayMethod] = useState<PayMethod>('card');
  const [emiPlan, setEmiPlan] = useState('3m');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  // Apply prefill when opened
  useEffect(() => {
    if (open && prefill) {
      if (prefill.members) setMembers(prefill.members);
      if (prefill.sumInsured) setSumInsured(prefill.sumInsured);
      if (prefill.planId) {
        const plan = planCategories.find((p) => p.id === prefill.planId);
        if (plan) {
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
      setSelectedPlan(null);
      setPaid(false);
      setPayError(null);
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

    const emi = useMemo(() => {
    if (!selectedPlan) return null;
    const plan = emiPlans.find((e) => e.id === emiPlan) ?? emiPlans[0];
    const total = Math.round(selectedPlan.annual * (1 + plan.interest));
    return { perMonth: Math.round(total / plan.months), total, months: plan.months, interest: plan.interest };
  }, [selectedPlan, emiPlan]);

  if (!open) return null;

  const totalSteps = 3;

  const next = () => {
    if (step === 1) {
      setResults(computeResults());
    }
    setStep((s) => Math.min(s + 1, totalSteps));
  };
  const back = () => {
    if (selectedPlan) {
      setSelectedPlan(null);
      setPayError(null);
      return;
    }
    setStep((s) => Math.max(s - 1, 0));
  };

  const canProceed = step === 0 ? !!members && !!sumInsured && !!age : step === 1 ? name.trim() && phone.length >= 10 : true;

  const buyPlan = (plan: QuoteResult) => {
    setSelectedPlan(plan);
    setPayError(null);
    if (name.trim()) setCardName(name);
  };

  const amountDue = selectedPlan
    ? billingCycle === 'annual'
      ? selectedPlan.annual
      : selectedPlan.monthly
    : 0;

  const formatCard = (v: string) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const validatePayment = (): string | null => {
    if (payMethod === 'card') {
      if (!cardName.trim()) return 'Enter the name on your card.';
      if (cardNumber.replace(/\s/g, '').length < 16) return 'Enter a valid 16-digit card number.';
      if (cardExpiry.length < 5) return 'Enter card expiry (MM/YY).';
      if (cardCvv.length < 3) return 'Enter a valid CVV.';
    } else if (payMethod === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) return 'Enter a valid UPI ID (e.g. name@bank).';
    } else if (payMethod === 'emi') {
      if (cardNumber.replace(/\s/g, '').length < 16) return 'Enter a valid 16-digit debit card number for EMI.';
    }
    return null;
  };

  const resetQuoteFlow = () => {
  setStep(0);
  setPaid(false);
  setSelectedPlan(null);

  setName("");
  setPhone("");
  setEmail("");

  setProcessing(false);
  setPayError(null);
};

  const handlePay = () => {
  const err = validatePayment();

  if (err) {
    setPayError(err);
    return;
  }

  setPayError(null);
  setProcessing(true);

  setTimeout(() => {
    setProcessing(false);
    setPaid(true);

    setTimeout(() => {
      resetQuoteFlow();
      onClose();
    }, 5000);

  }, 1800);

  useEffect(() => {
  if (open) {
    resetQuoteFlow();
  }
}, [open]);
};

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
                        <button
                          onClick={() => buyPlan(r)}
                          className={`shrink-0 rounded-xl ${c.bgSolid} px-4 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lift active:scale-95`}
                        >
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

          {/* Payment step */}
          {step === 2 && selectedPlan && !paid && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-rose-500 text-white">
                  <CreditCard className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-900">Confirm & pay</h3>
                  <p className="text-sm text-ink-500">Review your plan and choose a payment method.</p>
                </div>
              </div>

              {/* Plan confirmation card */}
              <div className="overflow-hidden rounded-2xl border border-ink-100 bg-ink-50/50">
                <div className="flex items-center justify-between gap-4 border-b border-ink-100 bg-white px-5 py-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-saffron-600">{selectedPlan.sumInsuredLabel} cover</div>
                    <h4 className="mt-0.5 font-display text-lg font-semibold text-ink-900">{selectedPlan.planName}</h4>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-ink-400">for {name.split(' ')[0] || 'you'}</div>
                    <div className="text-xs text-ink-400">+91 {phone}</div>
                  </div>
                </div>

                {/* Billing cycle toggle */}
                <div className="px-5 py-4">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500">Billing cycle</div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => setBillingCycle('annual')}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        billingCycle === 'annual'
                          ? 'border-teal-400 bg-teal-50 ring-2 ring-teal-200'
                          : 'border-ink-200 hover:border-ink-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink-900">Annual</span>
                        {billingCycle === 'annual' && <Check className="h-4 w-4 text-teal-600" />}
                      </div>
                      <div className="mt-1 text-lg font-semibold text-ink-900">₹{selectedPlan.annual.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-teal-600">Save 12% vs monthly</div>
                    </button>
                    <button
                      onClick={() => setBillingCycle('monthly')}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        billingCycle === 'monthly'
                          ? 'border-teal-400 bg-teal-50 ring-2 ring-teal-200'
                          : 'border-ink-200 hover:border-ink-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink-900">Monthly</span>
                        {billingCycle === 'monthly' && <Check className="h-4 w-4 text-teal-600" />}
                      </div>
                      <div className="mt-1 text-lg font-semibold text-ink-900">₹{selectedPlan.monthly.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-ink-400">per month</div>
                    </button>
                  </div>
                </div>

                {/* GST line */}
                <div className="space-y-1.5 border-t border-ink-100 px-5 py-3 text-sm">
                  <div className="flex justify-between text-ink-500">
                    <span>Base premium</span>
                    <span>₹{Math.round(amountDue / 1.18).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-ink-500">
                    <span>GST (18%)</span>
                    <span>₹{(amountDue - Math.round(amountDue / 1.18)).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between border-t border-ink-100 pt-2 font-semibold text-ink-900">
                    <span>Amount due</span>
                    <span>₹{amountDue.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Payment method tabs */}
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Payment method</div>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: 'card' as PayMethod, label: 'Credit/Debit', icon: <CreditCard className="h-4 w-4" /> },
                    { id: 'upi' as PayMethod, label: 'UPI', icon: <Sparkles className="h-4 w-4" /> },
                    { id: 'emi' as PayMethod, label: 'EMI', icon: <Building2 className="h-4 w-4" /> },
                  ]).map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPayMethod(m.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-semibold transition-all ${
                        payMethod === m.id
                          ? 'border-saffron-400 bg-saffron-50 text-saffron-700 ring-2 ring-saffron-200'
                          : 'border-ink-200 text-ink-600 hover:border-ink-300'
                      }`}
                    >
                      {m.icon}
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Method-specific fields */}
              {payMethod === 'card' && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Name on card</label>
                    <input
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-200"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Card number</label>
                    <div className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 transition-all focus-within:border-saffron-400 focus-within:ring-2 focus-within:ring-saffron-200">
                      <CreditCard className="h-4 w-4 text-ink-400" />
                      <input
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCard(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        inputMode="numeric"
                        className="w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Expiry</label>
                      <div className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 transition-all focus-within:border-saffron-400 focus-within:ring-2 focus-within:ring-saffron-200">
                        <Calendar className="h-4 w-4 text-ink-400" />
                        <input
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                          placeholder="MM/YY"
                          inputMode="numeric"
                          className="w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">CVV</label>
                      <div className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 transition-all focus-within:border-saffron-400 focus-within:ring-2 focus-within:ring-saffron-200">
                        <Lock className="h-4 w-4 text-ink-400" />
                        <input
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="123"
                          inputMode="numeric"
                          type="password"
                          className="w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {payMethod === 'upi' && (
                <div className="space-y-2 animate-fade-in">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-ink-500">UPI ID</label>
                  <input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@bank"
                    className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-200"
                  />
                  <p className="text-xs text-ink-400">You'll get a payment request on your UPI app.</p>
                </div>
              )}

              {payMethod === 'emi' && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">Debit card number</label>
                    <div className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 transition-all focus-within:border-saffron-400 focus-within:ring-2 focus-within:ring-saffron-200">
                      <CreditCard className="h-4 w-4 text-ink-400" />
                      <input
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCard(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        inputMode="numeric"
                        className="w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">EMI tenure</label>
                    <div className="grid grid-cols-4 gap-2">
                      {emiPlans.map((e) => (
                        <button
                          key={e.id}
                          onClick={() => setEmiPlan(e.id)}
                          className={`rounded-lg border py-2.5 text-center transition-all ${
                            emiPlan === e.id
                              ? 'border-ink-900 bg-ink-900 text-white'
                              : 'border-ink-200 text-ink-600 hover:border-ink-300'
                          }`}
                        >
                          <div className="text-sm font-semibold">{e.months}m</div>
                          <div className={`text-[10px] ${emiPlan === e.id ? 'text-ink-200' : 'text-ink-400'}`}>
                            {e.interest === 0 ? 'No-cost' : `${(e.interest * 100).toFixed(0)}% int.`}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  {emi && (
                    <div className="rounded-xl bg-ink-50 p-4 text-sm">
                      <div className="flex justify-between text-ink-600">
                        <span>Monthly installment</span>
                        <span className="font-semibold text-ink-900">₹{emi.perMonth.toLocaleString('en-IN')} × {emi.months}</span>
                      </div>
                      <div className="mt-1 flex justify-between text-ink-500">
                        <span>Total payable</span>
                        <span>₹{emi.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {payError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 animate-fade-in">
                  {payError}
                </div>
              )}
            </div>
          )}

          {/* Payment success */}
          {step === 2 && selectedPlan && paid && (
            <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-up">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink-900">Payment successful!</h3>
              <p className="mt-2 max-w-sm text-sm text-ink-500">
                Your <span className="font-semibold text-ink-800">{selectedPlan.planName}</span> policy is now active. A confirmation and your e-card have been sent to your WhatsApp.
              </p>
              <div className="mt-5 w-full max-w-xs rounded-xl border border-ink-100 bg-ink-50/50 p-4 text-left text-sm">
                <div className="flex justify-between py-1 text-ink-500">
                  <span>Policy number</span>
                  <span className="font-mono font-semibold text-ink-800">SAH-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between py-1 text-ink-500">
                  <span>Premium paid</span>
                  <span className="font-semibold text-ink-800">₹{amountDue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 text-ink-500">
                  <span>Cover starts</span>
                  <span className="font-semibold text-ink-800">Today</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-ink-100 px-6 py-4 sm:px-8">
          {selectedPlan && !paid ? (
            <button
              onClick={back}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-600 transition-colors hover:bg-ink-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to plans
            </button>
          ) : step > 0 && step < totalSteps && !selectedPlan ? (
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

          {selectedPlan && !paid ? (
            <button
              onClick={handlePay}
              disabled={processing}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-ink-800 hover:shadow-lift active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Pay ₹{amountDue.toLocaleString('en-IN')}
                </>
              )}
            </button>
          ) : step < totalSteps - 1 ? (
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
