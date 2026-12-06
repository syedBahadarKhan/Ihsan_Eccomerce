import React from 'react';

export function FormField({ label }: { label: string }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
    </div>
  );
}
