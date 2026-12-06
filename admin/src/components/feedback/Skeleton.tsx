import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function AdminSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        clsx('animate-pulse bg-brand-gray-200 rounded-xl', className)
      )}
    />
  );
}

export function TableSkeleton({ rows = 5, cols = 6 }: { rows?: number; cols?: number }) {
  return (
    <div className="divide-y divide-brand-gray-100 animate-pulse">
      {[...Array(rows)].map((_, r) => (
        <div key={r} className="py-4 px-4 flex items-center justify-between gap-4">
          {[...Array(cols)].map((_, c) => (
            <div
              key={c}
              className={`h-4 bg-brand-gray-200 rounded ${
                c === 0 ? 'w-1/3' : 'w-16'
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
