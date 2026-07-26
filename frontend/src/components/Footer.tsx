import { ShieldCheck, Phone, Mail,ArrowRight } from 'lucide-react';

const columns = [
  {
    title: 'Plans',
links: [
      { label: "Individual Health", href: "#individual" },
      { label: "Family Floater", href: "#family" },
      { label: "Senior Citizen", href: "#senior" },
      { label: "Critical Illness", href: "#critical" },
      { label: "Maternity & Baby", href: "#maternity" },
      { label: "Travel Insurance", href: "#travel" },  ],},
  {
    title: 'Members',
    links: [
      { label: "Log in", href: "#login" },
      { label: "Track a claim", href: "#track-claim" },
      { label: "Got a question", href: "#faq" },
      { label: "Find a hospital", href: "#find-hospital" },
      { label: "Add a family member", href: "#add-family" }
    ],
  },
  {
    title: 'Support',
    links: [
      { label: "Contact us", href: "#contact" },
      { label: "Help centre", href: "#faqs" },
      { label: "Privacy policy", href: "#privacy" },
      { label: "Terms of use", href: "#terms" },
      { label: "Disclaimer", href: "#disclaimer" },
      { label: "Grievance", href: "#grievance" }
    ]
  }
];

const footerLinks: Record<string, string> = {
  "Privacy policy": "#privacy",
  "Terms of use": "#terms",
  "Disclaimer": "#disclaimer",
  "Grievance": "#grievance"
};
export default function Footer({
  onGetQuote,
  onLogin,
}: {
  onGetQuote: () => void;
  onLogin: () => void;
}) {  return (
    <footer id="member" className="relative bg-ink-900 text-ink-200">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container-max flex flex-col items-start gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl text-balance">
              Ready to protect what matters most?
            </h3>
            <p className="mt-2 text-ink-300 text-balance">
              Get a personalised quote in under 2 minutes. No paperwork, no spam.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onGetQuote}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-saffron-500 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-saffron-600 hover:shadow-lift active:scale-[0.98]"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="tel:9884924504"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              9884924504
            </a>
          </div>
        </div>
      </div>
<section id="privacy"></section>
<section id="terms"></section>
<section id="disclaimer"></section>
<section id="grievance"></section>

      {/* Main footer */}
      <div className="container-max grid gap-10 py-14 lg:grid-cols-[1.2fr_2.8fr] lg:py-16">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-saffron-500 to-rose-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" aria-hidden="true">
                  <path d="M12 20.5c-3.6-3-8-6.2-8-11A4.5 4.5 0 0112 6a4.5 4.5 0 018 3.5c0 4.8-4.4 8-8 11z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
                  <path d="M9 11.5l2 2 4-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold text-white">Sahyog Care</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-teal-400">Health Insurance</div>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">
            Sahyog Care Insurance is a registered health insurer under the IRDAI. We're on a mission
            to make health insurance simple, human and trustworthy for every Indian family.
          </p>
          <section id="contact" className="scroll-mt-24 py-20"></section>
          <div className="mt-6 space-y-2.5 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-teal-400" />
              hiteshupvs@clevora.co.in
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-teal-400" />
              9884924504 (Toll-free)
              
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
{l.label === "Log in" ? (
  <button
    onClick={onLogin}
    className="text-sm text-ink-300 transition-colors hover:text-saffron-400"
  >
    {l.label}
  </button>
) : l.label === "Track a claim" ? (
  <a href="#claims" className="text-sm text-ink-300 hover:text-saffron-400">
    {l.label}
  </a>
) : l.label === "Help centre" ? (
  <a href="#faqs" className="text-sm text-ink-300 hover:text-saffron-400">
    {l.label}
  </a>
): l.label === "Find a hospital" ? (
  <a href="#network" className="text-sm text-ink-300 hover:text-saffron-400">
    {l.label}
  </a>
) : l.label === "Got a question" ? (
  <a href="#faqs" className="text-sm text-ink-300 hover:text-saffron-400">
    {l.label}
  </a>
) : l.label === "Contact us" ? (
  <a href="#contact" className="text-sm text-ink-300 hover:text-saffron-400">
    {l.label}
  </a>
) : (
  <a href={footerLinks[l.label] || "#"} className="text-sm text-ink-300 hover:text-saffron-400">
    {l.label}
  </a>
                )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-white/10">
        <div className="container-max flex flex-col items-start gap-4 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
          </div>
        </div>
        <div className="container-max pb-6 text-[11px] leading-relaxed text-ink-500">
          This is a demonstration product page for design purposes only. Sahyog Care is a fictional
          insurer. All plan names, prices and claim statistics are illustrative. Insurance products
          are subject to terms, conditions and waiting periods as per the policy document.
        </div>
      </div>
    </footer>
  );
}
