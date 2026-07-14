import { Zap, Wallet, Stethoscope, PhoneCall} from 'lucide-react';
const benefits = [
  {
    icon: Zap,
    title: '3-hour cashless claims',
    body: 'Show your e-card at any network hospital. We settle the bill directly — most cashless approvals come through in under 3 hours.',
    color: 'text-saffron-500',
    bg: 'bg-saffron-50',
  },
  {
    icon: Wallet,
    title: 'Premium you can afford',
    body: 'Plans starting at ₹17/day. Pay monthly, save up to 15% with a 2-year lock-in, and claim tax deductions under Section 80D.',
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
  {
    icon: Stethoscope,
    title: '11,000+ network hospitals',
    body: 'From tier-1 metros to district towns, cashless treatment is available at a hospital near you — including Apollo, Fortis and Manipal.',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
  {
    icon: PhoneCall,
    title: 'A care manager, just for you',
    body: 'Every family gets a dedicated manager who handles admissions, paperwork and follow-ups — so you can focus on recovery, not forms.',
    color: 'text-ink-600',
    bg: 'bg-ink-50',
  },
];

export default function WhySahyog() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink-900 py-20 text-white lg:py-28">
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-saffron-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-teal-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-max relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-saffron-400">
            Why Sahyog
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-[2.75rem] text-balance">
            Built for Indian families, by people who've been there.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-200 sm:text-lg text-balance">
            We re-engineered insurance from the ground up — paperless claims, transparent pricing and
            a real human on call when things go wrong.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${b.bg} ${b.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{b.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-200">{b.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}