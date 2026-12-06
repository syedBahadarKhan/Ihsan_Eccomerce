import React, { ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AdminCardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  noPadding?: boolean;
  hoverEffect?: boolean;
}

export function AdminCard({
  children,
  className,
  padding = 'md',
  noPadding = false,
  hoverEffect = false,
}: AdminCardProps) {
  const effectivePadding = noPadding ? 'none' : padding;
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={twMerge(
        clsx(
          'bg-white border border-brand-gray-200 rounded-2xl shadow-subtle transition-all duration-200',
          hoverEffect && 'hover:shadow-card hover:border-brand-gray-300',
          paddingStyles[effectivePadding],
          className
        )
      )}
    >
      {children}
    </div>
  );
}
