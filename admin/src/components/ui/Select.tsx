import React, { SelectHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown } from 'lucide-react';

export interface AdminSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const AdminSelect = forwardRef<HTMLSelectElement, AdminSelectProps>(
  ({ label, error, className, id, children, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-xs font-bold text-brand-black uppercase tracking-wider"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={twMerge(
              clsx(
                'w-full h-11 px-3.5 pr-9 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-semibold text-brand-black focus:outline-none focus:border-brand-red focus:bg-white appearance-none cursor-pointer transition-all',
                error && 'border-brand-red bg-red-50/40 text-brand-red',
                className
              )
            )}
            {...props}
          >
            {children}
          </select>
          <ChevronDown className="w-4 h-4 text-brand-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        {error && <p className="text-[11px] font-semibold text-brand-red">{error}</p>}
      </div>
    );
  }
);

AdminSelect.displayName = 'AdminSelect';
