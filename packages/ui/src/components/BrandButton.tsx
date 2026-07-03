import type { ButtonHTMLAttributes } from 'react';

interface BrandButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export function BrandButton({ label, ...props }: BrandButtonProps) {
  return (
    <button
      type="button"
      className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      {...props}
    >
      {label}
    </button>
  );
}
