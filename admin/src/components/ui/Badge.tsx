import React, { ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AdminBadgeProps {
  children: ReactNode;
  variant?: 'red' | 'gray' | 'emerald' | 'amber' | 'black';
  size?: 'sm' | 'md';
  className?: string;
}

export function AdminBadge({
  children,
  variant = 'red',
  size = 'md',
  className,
}: AdminBadgeProps) {
  const base =
    'inline-flex items-center justify-center font-extrabold uppercase tracking-wider rounded-full border transition-all';

  const sizeStyles = {
    sm: 'text-[9px] px-2 py-0.5 leading-none',
    md: 'text-[10px] px-2.5 py-1 leading-none',
  };

  const variantStyles = {
    red: 'bg-brand-red-light text-brand-red border-brand-red/20',
    gray: 'bg-brand-gray-100 text-brand-gray-800 border-brand-gray-200',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    black: 'bg-brand-black text-white border-brand-black',
  };

  return (
    <span
      className={twMerge(
        clsx(base, sizeStyles[size], variantStyles[variant], className)
      )}
    >
      {children}
    </span>
  );
}
