import React from 'react';
import { useTranslation } from 'react-i18next';
import { Truck, RotateCcw, ShieldCheck, Headphones } from 'lucide-react';

interface TrustAndDeliveryInfoProps {
  freeShippingThreshold?: number;
  deliveryDays?: string;
  supportedCities?: string[];
}

export function TrustAndDeliveryInfo({
  freeShippingThreshold = 99,
  deliveryDays,
  supportedCities = ['Riyadh', 'Dammam'],
}: TrustAndDeliveryInfoProps) {
  const { t } = useTranslation();

  return (
    <div className="pt-6 border-t border-brand-gray-200 space-y-4">
      {/* 3 Compact Trust Strips matching reference layout exactly */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {/* Delivery feature */}
        <div className="flex items-start gap-2.5 p-2 rounded-xl bg-brand-gray-50 border border-brand-gray-200/60">
          <Truck className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-brand-black leading-tight">
              {t('product.freeShipping')}
            </span>
            <span className="text-[10px] text-brand-gray-500 leading-normal mt-0.5">
              {t('product.freeShippingDesc', { threshold: freeShippingThreshold })}
            </span>
          </div>
        </div>

        {/* Returns feature */}
        <div className="flex items-start gap-2.5 p-2 rounded-xl bg-brand-gray-50 border border-brand-gray-200/60">
          <RotateCcw className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-brand-black leading-tight">
              {t('product.easyReturns')}
            </span>
            <span className="text-[10px] text-brand-gray-500 leading-normal mt-0.5">
              {t('product.easyReturnsDesc')}
            </span>
          </div>
        </div>

        {/* Payment feature */}
        <div className="flex items-start gap-2.5 p-2 rounded-xl bg-brand-gray-50 border border-brand-gray-200/60">
          <ShieldCheck className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-brand-black leading-tight">
              {t('product.securePayment')}
            </span>
            <span className="text-[10px] text-brand-gray-500 leading-normal mt-0.5">
              {t('product.securePaymentDesc')}
            </span>
          </div>
        </div>
      </div>

      {/* Saudi Serviceable Cities indicator */}
      {supportedCities && supportedCities.length > 0 && (
        <div className="flex items-center justify-between text-xs text-brand-gray-600 bg-brand-gray-50/50 px-3 py-2 rounded-xl border border-dashed border-brand-gray-200">
          <span className="font-semibold text-brand-black flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {deliveryDays || 'Direct dispatch ready'}
          </span>
          <span className="text-[11px] font-medium text-brand-gray-500">
            {supportedCities.join(' • ')}
          </span>
        </div>
      )}
    </div>
  );
}
