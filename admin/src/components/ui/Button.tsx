import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AdminButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const AdminButton = forwardRef<HTMLButtonElement, AdminButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      icon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 select-none active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none focus:outline-none';

    const sizeStyles = {
      sm: 'h-8 px-3 text-xs gap-1.5',
      md: 'h-10 px-4 text-xs sm:text-sm gap-2',
      lg: 'h-12 px-6 text-sm sm:text-base gap-2.5',
    };

    const variantStyles = {
      primary:
        'bg-brand-red hover:bg-brand-red-hover text-white shadow-subtle hover:shadow-card hover:-translate-y-0.5',
      secondary:
        'bg-brand-black hover:bg-neutral-800 text-white shadow-subtle hover:shadow-card',
      outline:
        'bg-white border border-brand-gray-300 hover:border-brand-gray-400 text-brand-black hover:bg-brand-gray-50 shadow-subtle',
      ghost:
        'bg-transparent hover:bg-brand-gray-100 text-brand-gray-600 hover:text-brand-black',
      danger:
        'bg-red-50 hover:bg-red-100 text-brand-red border border-red-200 hover:border-red-300',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={twMerge(
          clsx(
            baseStyles,
            sizeStyles[size],
            variantStyles[variant],
            className
          )
        )}
        {...props}
      >
        {isLoading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin flex-shrink-0" />
        ) : (
          icon && <span className="flex-shrink-0">{icon}</span>
        )}
        {children}
      </button>
    );
  }
);

AdminButton.displayName = 'AdminButton';
export const Button = AdminButton;
