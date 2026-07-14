import { type ReactNode } from 'react';

export const colorMap = {
  saffron: {
    text: 'text-saffron-600',
    bg: 'bg-saffron-50',
    bgSolid: 'bg-saffron-500',
    border: 'border-saffron-200',
    ring: 'ring-saffron-300',
    gradient: 'from-saffron-500 to-saffron-600',
    softText: 'text-saffron-700',
  },
  teal: {
    text: 'text-teal-600',
    bg: 'bg-teal-50',
    bgSolid: 'bg-teal-500',
    border: 'border-teal-200',
    ring: 'ring-teal-300',
    gradient: 'from-teal-500 to-teal-600',
    softText: 'text-teal-700',
  },
  ink: {
    text: 'text-ink-700',
    bg: 'bg-ink-50',
    bgSolid: 'bg-ink-700',
    border: 'border-ink-200',
    ring: 'ring-ink-300',
    gradient: 'from-ink-700 to-ink-800',
    softText: 'text-ink-800',
  },
  rose: {
    text: 'text-rose-600',
    bg: 'bg-rose-50',
    bgSolid: 'bg-rose-500',
    border: 'border-rose-200',
    ring: 'ring-rose-300',
    gradient: 'from-rose-500 to-rose-600',
    softText: 'text-rose-700',
  },
  gold: {
    text: 'text-gold-600',
    bg: 'bg-gold-50',
    bgSolid: 'bg-gold-500',
    border: 'border-gold-200',
    ring: 'ring-gold-300',
    gradient: 'from-gold-500 to-gold-600',
    softText: 'text-gold-700',
  },
} as const;

export type AccentColor = keyof typeof colorMap;

export function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < rating ? 'fill-gold-400' : 'fill-ink-200'}`}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.3 2.8 1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export function Badge({
  children,
  color = 'saffron',
  className = '',
}: {
  children: ReactNode;
  color?: AccentColor;
  className?: string;
}) {
  const c = colorMap[color];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${c.bg} ${c.softText} px-3 py-1 text-xs font-semibold tracking-wide ${c.border} border ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto text-center' : 'text-left'} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-saffron-600">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-ink-900 sm:text-4xl md:text-[2.75rem] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
