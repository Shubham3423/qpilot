import type { ReactNode } from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function FeatureCard({ title, description, children }: FeatureCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      {children}
    </section>
  );
}
