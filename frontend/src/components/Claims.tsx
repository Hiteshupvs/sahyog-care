import { useState } from 'react';
import { Search, MapPin, Building2, Clock, CheckCircle2, FileText, Upload, Bell } from 'lucide-react';
import { partners } from '../data';
import { SectionHeading } from './ui';

const steps = [
  {
    icon: FileText,
    title: 'Intimate the claim',
    body: 'Tap "Claim" in the app or call your care manager. Share the hospital and patient details — takes 2 minutes.',
  },
  {
    icon: Upload,
    title: 'We coordinate with the hospital',
    body: 'For cashless, we send pre-authorisation directly to the hospital TPA desk. No paperwork from your end.',
  },
  {
    icon: CheckCircle2,
    title: 'Approval & settlement',
    body: 'Most cashless approvals arrive in under 3 hours. We settle the eligible amount directly with the hospital.',
  },
];

export default function Claims() {
  const [pincode, setPincode] = useState('');
  const [searched, setSearched] = useState(false);

  return (
    <section id="claims" className="relative py-20 lg:py-28">
      <div className="container-max">
        {/* Network */}
            <div id="network" className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              
              eyebrow="Network Hospitals"
              title={<>Cashless treatment, wherever you are.</>}
              subtitle="11,000+ empanelled hospitals across 800+ cities. Search by pincode to see partners near you."
            />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    setSearched(false);
                  }}
                  placeholder="Enter your pincode"
                  inputMode="numeric"
                  className="w-full rounded-xl border border-ink-200 bg-white py-3 pl-10 pr-3 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:border-saffron-400 focus:ring-2 focus:ring-saffron-200"
                />
              </div>
              <button
                onClick={() => setSearched(pincode.length === 6)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-ink-800 active:scale-[0.98]"
              >
                <Search className="h-4 w-4" />
                Find hospitals
              </button>
            </div>
            {searched && (
              <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800 animate-fade-in">
                Found <strong>14 network hospitals</strong> within 10 km of pincode {pincode}. Showing top partners below.
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {partners.map((p, i) => (
              <div
                key={p.name}
                className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-500">
                  <Building2 className="h-5 w-5" />
                </div>
                <div className="mt-3 text-sm font-semibold leading-tight text-ink-900">{p.name}</div>
                <div className="mt-1 text-xs text-ink-400">{p.hospitals}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Claims process */}
        <div className="mt-20 rounded-4xl border border-ink-100 bg-gradient-to-b from-ink-50 to-white p-6 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Claims"
                title={<>A claim process that doesn't feel like one.</>}
                subtitle="Three simple steps. No running around with forms. Your care manager does the heavy lifting."
              />
              <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-saffron-200 bg-saffron-50 px-4 py-2.5 text-sm font-medium text-saffron-700">
                <Clock className="h-4 w-4" />
                Average cashless approval: 3 hours
              </div>
            </div>

            <ol className="relative space-y-6 before:absolute before:left-[22px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-ink-200">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.title} className="relative flex gap-5 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white bg-ink-900 text-white shadow-soft">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="pt-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
                          Step {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-ink-900">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{s.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Notification banner */}
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl bg-ink-900 p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Bell className="h-5 w-5 text-saffron-400" />
            </div>
            <div>
              <div className="font-semibold">Claim status updates, in real time</div>
              <div className="text-sm text-ink-300">Get WhatsApp notifications at every stage — from filing to settlement.</div>
            </div>
          </div>
          <a href="#member" className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-ink-100">
            Track a claim
          </a>
        </div>
      </div>
    </section>
  );
}
