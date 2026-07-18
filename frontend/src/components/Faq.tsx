import { useState } from 'react';
import { Plus, MessageCircleQuestion, Phone } from 'lucide-react';
import { faqs } from '../data';
import { SectionHeading } from './ui';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="relative py-20 lg:py-28">
      <div className="container-max">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Help Centre"
              title={<>Questions? We've got answers.</>}
              subtitle="Everything you need to know about cover, claims and renewals. Still stuck? Talk to a real person."
            />
            <div className="mt-7 space-y-3">
              <a
                href="tel:9884924504"
                className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft transition-all hover:border-saffron-200 hover:shadow-lift"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-50 text-saffron-600">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-900">Call 9884924504</div>
                  <div className="text-xs text-ink-400">Mon–Sat, 9 AM to 8 PM IST</div>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <MessageCircleQuestion className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-900">Chat with us</div>
                  <div className="text-xs text-ink-400">Avg. response under 2 minutes</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen ? 'border-saffron-200 bg-saffron-50/50 shadow-soft' : 'border-ink-100 bg-white'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm font-semibold sm:text-base ${isOpen ? 'text-saffron-700' : 'text-ink-900'}`}>
                      {f.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-saffron-500 text-white' : 'bg-ink-100 text-ink-500'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink-600">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
