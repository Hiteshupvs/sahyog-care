import { ArrowRight, Check } from 'lucide-react';
import { planCategories } from '../data';
import { colorMap, SectionHeading, type AccentColor } from './ui';

export default function Plans({ onGetQuote }: { onGetQuote: (planId?: string) => void }) {
  return (
    <section id="plans" className="relative py-20 lg:py-28">
      <div className="container-max">
        <SectionHeading
          eyebrow="Our Plans"
          title={<>What kind of cover are you looking for?</>}
          subtitle="From a single adult to the whole extended family — pick a plan and customise your sum insured in the next step."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {planCategories.map((plan, i) => {
            const c = colorMap[plan.color as AccentColor];
            const Icon = plan.icon;
            return (
              <article
                id={plan.id}
                key={plan.id}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift animate-fade-up ${
                  plan.popular ? 'border-saffron-300 shadow-soft' : 'border-ink-100 shadow-soft'
                }`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {plan.popular && (
                  <div className="absolute right-4 top-4 rounded-full bg-saffron-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-soft">
                    Most popular
                  </div>
                )}

                {/* Decorative gradient blob */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${c.gradient} opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
                  aria-hidden="true"
                />

                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${c.bg} ${c.text}`}>
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">{plan.name}</h3>
                <p className={`mt-1 text-sm font-medium ${c.text}`}>{plan.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{plan.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-600">
                      <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${c.bg}`}>
                        <Check className={`h-3 w-3 ${c.text}`} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-end justify-between border-t border-ink-100 pt-5">
                  <div>
                    <span className="text-xs text-ink-400">Starting</span>
                    <div className="font-display text-2xl font-semibold text-ink-900">
                      ₹{plan.startingPrice}
                      <span className="text-sm font-normal text-ink-400">/month</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onGetQuote(plan.id)}
                    className={`group/btn inline-flex items-center gap-1.5 rounded-xl ${c.bgSolid} px-4 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lift active:scale-95`}
                  >
                    View plan
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
