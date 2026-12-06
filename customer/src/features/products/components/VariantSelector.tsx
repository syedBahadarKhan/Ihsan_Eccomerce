import React from 'react';
import { ProductVariantOption, ProductVariant } from '@saudi-ecommerce/shared';

interface VariantSelectorProps {
  options: ProductVariantOption[];
  variants: ProductVariant[];
  selectedAttributes: Record<string, string>;
  onSelectAttribute: (optionName: string, value: string) => void;
}

export function VariantSelector({
  options,
  variants,
  selectedAttributes,
  onSelectAttribute,
}: VariantSelectorProps) {
  if (!options || options.length === 0) return null;

  // Helper function to check if a specific attribute combination is available in stock
  const isOptionValueAvailable = (optionName: string, value: string): boolean => {
    // Look for at least one inStock variant matching this value alongside other already selected attributes
    const hypothetical = { ...selectedAttributes, [optionName]: value };
    const matchingVariant = variants.find((v) => {
      return Object.entries(hypothetical).every(([k, val]) => v.attributes[k] === val);
    });

    if (matchingVariant) {
      return matchingVariant.inStock;
    }
    // If no exact match with other options, check if there is ANY variant with this value in stock
    return variants.some((v) => v.attributes[optionName] === value && v.inStock);
  };

  return (
    <div className="space-y-5 my-5">
      {options.map((option) => {
        const isColor = option.name.toLowerCase() === 'color' || option.name.toLowerCase() === 'اللون';
        const currentSelected = selectedAttributes[option.name];

        return (
          <div key={option.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wider">
                {option.name}: <span className="text-brand-gray-600 font-semibold">{currentSelected || '—'}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {option.values.map((val) => {
                const isSelected = currentSelected === val;
                const isAvailable = isOptionValueAvailable(option.name, val);

                if (isColor) {
                  // Map color names to subtle swatches
                  const colorMap: Record<string, string> = {
                    'Midnight Black': '#1C1C1E',
                    'Carbon Black': '#1C1C1E',
                    'Matte Black': '#222222',
                    'Starlight Silver': '#E5E5EA',
                    'Glossy White': '#F5F5F7',
                    'Rose Gold': '#E0A99E',
                    'Army Green': '#4B5320',
                    'Ocean Blue': '#1B4D89',
                    'Charcoal Gray': '#374151',
                    'Stone Gray': '#9CA3AF',
                    'Off White': '#F3F4F6',
                    'Jet Black': '#000000',
                  };
                  const hexColor = colorMap[val] || '#666666';

                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onSelectAttribute(option.name, val)}
                      disabled={!isAvailable}
                      title={`${val}${!isAvailable ? ' (Out of stock)' : ''}`}
                      aria-label={`${option.name}: ${val}`}
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'ring-2 ring-brand-red ring-offset-2 scale-110 shadow-sm'
                          : 'border border-brand-gray-300 hover:scale-105'
                      } ${!isAvailable ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      <span
                        className="w-full h-full rounded-full border border-black/10"
                        style={{ backgroundColor: hexColor }}
                      />
                      {!isAvailable && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="w-full h-0.5 bg-brand-red rotate-45 transform" />
                        </span>
                      )}
                    </button>
                  );
                }

                // Standard Pills (Size, Storage, Package, etc.)
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onSelectAttribute(option.name, val)}
                    disabled={!isAvailable}
                    className={`min-w-[48px] px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-brand-black text-white border-brand-black shadow-sm'
                        : isAvailable
                        ? 'bg-white text-brand-black border-brand-gray-300 hover:border-brand-gray-400 hover:bg-brand-gray-50'
                        : 'bg-brand-gray-100 text-brand-gray-400 border-brand-gray-200 cursor-not-allowed line-through'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
