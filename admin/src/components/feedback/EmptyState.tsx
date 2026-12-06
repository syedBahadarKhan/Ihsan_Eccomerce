import React, { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export interface AdminEmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode | React.ElementType;
}

export function AdminEmptyState({
  title,
  description,
  action,
  icon,
}: AdminEmptyStateProps) {
  const renderIcon = () => {
    if (!icon) return <Inbox className="w-7 h-7" />;
    if (React.isValidElement(icon)) return icon;
    const IconComp = icon as React.ElementType;
    return <IconComp className="w-7 h-7" />;
  };

  return (
    <div className="py-16 px-4 text-center flex flex-col items-center justify-center">
      <div className="w-14 h-14 rounded-2xl bg-brand-gray-100 border border-brand-gray-200 text-brand-gray-500 flex items-center justify-center mb-3">
        {renderIcon()}
      </div>
      <h4 className="text-sm font-bold text-brand-black">{title}</h4>
      {description && (
        <p className="text-xs text-brand-gray-500 mt-1 max-w-sm">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
