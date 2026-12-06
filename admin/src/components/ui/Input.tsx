import React, { InputHTMLAttributes, forwardRef, ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AdminInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: ReactNode;
  leftIcon?: ReactNode;
}

export const AdminInput = forwardRef<HTMLInputElement, AdminInputProps>(
  ({ label, error, helperText, icon, leftIcon, className, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const effectiveIcon = leftIcon || icon;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-bold text-brand-black uppercase tracking-wider"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {effectiveIcon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray-400 pointer-events-none">
              {effectiveIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={twMerge(
              clsx(
                'w-full h-11 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium',
                effectiveIcon && 'pl-10',
                error && 'border-brand-red bg-red-50/40 text-brand-red',
                className
              )
            )}
            {...props}
          />
        </div>
        {error ? (
          <p className="text-[11px] font-semibold text-brand-red">{error}</p>
        ) : helperText ? (
          <p className="text-[11px] text-brand-gray-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

AdminInput.displayName = 'AdminInput';
