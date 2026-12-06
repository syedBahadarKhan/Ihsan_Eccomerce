import React from 'react';

export function ProductSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Breadcrumb Skeleton */}
      <div className="w-48 h-4 bg-brand-gray-200 rounded mb-6" />

      {/* Main 2-Column Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-2.5 w-full md:w-20">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-16 h-16 md:w-20 md:h-20 bg-brand-gray-200 rounded-xl" />
            ))}
          </div>
          <div className="flex-1 min-h-[420px] bg-brand-gray-200 rounded-3xl" />
        </div>

        {/* Right Column Product Details */}
        <div className="lg:col-span-5 space-y-4">
          <div className="w-24 h-5 bg-brand-gray-200 rounded-full" />
          <div className="w-3/4 h-8 bg-brand-gray-200 rounded-lg" />
          <div className="w-32 h-4 bg-brand-gray-200 rounded" />
          <div className="w-40 h-10 bg-brand-gray-200 rounded-lg mt-4" />
          <div className="w-full h-16 bg-brand-gray-200 rounded-lg" />

          {/* Variants skeleton */}
          <div className="space-y-2 pt-4">
            <div className="w-20 h-4 bg-brand-gray-200 rounded" />
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-brand-gray-200" />
              ))}
            </div>
          </div>

          {/* CTAs skeleton */}
          <div className="flex gap-3 pt-6">
            <div className="w-32 h-12 bg-brand-gray-200 rounded-xl" />
            <div className="flex-1 h-12 bg-brand-gray-200 rounded-xl" />
            <div className="w-12 h-12 bg-brand-gray-200 rounded-xl" />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-6">
            <div className="h-16 bg-brand-gray-200 rounded-xl" />
            <div className="h-16 bg-brand-gray-200 rounded-xl" />
            <div className="h-16 bg-brand-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
