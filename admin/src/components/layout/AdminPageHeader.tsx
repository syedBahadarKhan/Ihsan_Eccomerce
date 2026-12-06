import React, { ReactNode } from 'react';

export interface AdminPageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function AdminPageHeader({
  title,
  subtitle,
  actions,
  breadcrumbs,
}: AdminPageHeaderProps) {
  return (
    <div className="bg-white border-b border-brand-gray-200 px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-gray-400 mb-1">
            {breadcrumbs.map((b, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span>/</span>}
                {b.href ? (
                  <a href={b.href} className="hover:text-brand-red transition-colors">
                    {b.label}
                  </a>
                ) : (
                  <span className="text-brand-gray-600">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1 className="text-xl sm:text-2xl font-black text-brand-black tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-brand-gray-500 mt-0.5 font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2.5 flex-shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
