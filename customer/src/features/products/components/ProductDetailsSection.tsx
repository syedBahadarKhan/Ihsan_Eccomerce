import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import { ProductDetailItem } from '@saudi-ecommerce/shared';

interface ProductDetailsSectionProps {
  product: ProductDetailItem;
}

export function ProductDetailsSection({ product }: ProductDetailsSectionProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.startsWith('ar') ? 'ar' : 'en';

  const fullDescription =
    product.description[currentLang] || product.description.en || '';

  const features =
    product.features?.[currentLang] ||
    product.features?.en ||
    [];

  const specifications = product.specifications || {};
  const hasSpecs = Object.keys(specifications).length > 0;

  // Primary or supporting high-res image for the right side of Details section
  const supportingImage =
    product.images[1]?.url ||
    product.images[0]?.url ||
    '/cat_smart.jpg';

  return (
    <section className="product-details-section mt-16 pt-12 border-t border-brand-gray-200">
      {/* Strict requirement: ONLY "Product Details" header (NO extra tabs) */}
      <div className="flex items-center gap-3 mb-8">
        <h2 className="text-xl sm:text-2xl font-black text-brand-black tracking-tight">
          {t('product.detailsTitle')}
        </h2>
        <span className="h-0.5 flex-1 bg-gradient-to-r from-brand-red/60 to-transparent" />
      </div>

      {/* 2-Column Details Layout: Left Detailed Content, Right Supporting Lifestyle Photography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Full description, bullet features, specs */}
        <div className="lg:col-span-7 space-y-8">
          {/* Detailed Paragraph */}
          <div className="prose prose-sm max-w-none text-brand-gray-700 leading-relaxed text-sm sm:text-base font-normal">
            <p>{fullDescription}</p>
          </div>

          {/* Bulleted Features with clean red check icons */}
          {features.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-black">
                {t('product.keyFeatures')}
              </h3>
              <ul className="space-y-2.5">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-brand-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Specifications table if available */}
          {hasSpecs && (
            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-black">
                {t('product.specifications')}
              </h3>
              <div className="border border-brand-gray-200 rounded-2xl overflow-hidden bg-white shadow-subtle divide-y divide-brand-gray-100">
                {Object.entries(specifications).map(([key, val]) => (
                  <div
                    key={key}
                    className="grid grid-cols-3 sm:grid-cols-4 px-4 py-3 text-xs sm:text-sm"
                  >
                    <span className="font-semibold text-brand-gray-600 col-span-1">
                      {key}
                    </span>
                    <span className="text-brand-black font-medium col-span-2 sm:col-span-3">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Large supporting product photography matching screenshot structure */}
        <div className="lg:col-span-5">
          <div className="relative w-full aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-brand-gray-100 border border-brand-gray-200 shadow-card">
            <img
              src={supportingImage}
              alt={`${product.title[currentLang] || product.title.en} - Detailed View`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/cat_smart.jpg';
              }}
              loading="lazy"
            />
            {/* Elegant overlay badge */}
            <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-brand-gray-200/60 shadow-sm">
              <span className="text-xs font-bold text-brand-black">
                {product.title[currentLang] || product.title.en}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
