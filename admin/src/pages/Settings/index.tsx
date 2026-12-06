import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Settings,
  Truck,
  CreditCard,
  Globe,
  Sliders,
  Save,
  CheckCircle,
  ShieldCheck,
  Building2,
  Mail,
  Phone,
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { adminService } from '../../services/adminService';
import { StoreSettings } from '../../types';
import { AdminCard } from '../../components/ui/Card';
import { AdminInput } from '../../components/ui/Input';
import { AdminButton } from '../../components/ui/Button';

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const [successMsg, setSuccessMsg] = useState(false);

  const { data: settings, isLoading } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: () => adminService.getSettings(),
  });

  const [storeName, setStoreName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [riyadhFee, setRiyadhFee] = useState('20');
  const [dammamFee, setDammamFee] = useState('25');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('99');
  const [codEnabled, setCodEnabled] = useState(true);
  const [onlineEnabled, setOnlineEnabled] = useState(true);

  // Sync state once data arrives
  React.useEffect(() => {
    if (settings) {
      setStoreName(settings.storeName);
      setContactEmail(settings.contactEmail);
      setContactPhone(settings.contactPhone);
      setRiyadhFee(settings.cityDeliveryFees.Riyadh.toString());
      setDammamFee(settings.cityDeliveryFees.Dammam.toString());
      setFreeShippingThreshold(settings.freeShippingThreshold.toString());
      setCodEnabled(settings.paymentMethods.codEnabled);
      setOnlineEnabled(settings.paymentMethods.onlinePaymentEnabled);
    }
  }, [settings]);

  const updateMutation = useMutation({
    mutationFn: (updated: Partial<StoreSettings>) => adminService.updateSettings(updated),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-settings'] });
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 3000);
    },
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate({
      storeName,
      contactEmail,
      contactPhone,
      cityDeliveryFees: {
        Riyadh: Number(riyadhFee),
        Dammam: Number(dammamFee),
      },
      freeShippingThreshold: Number(freeShippingThreshold),
      paymentMethods: {
        codEnabled,
        onlinePaymentEnabled: onlineEnabled,
      },
    });
  };

  return (
    <AdminLayout
      title="Store Settings & Operations"
      subtitle="Configure Saudi delivery fees, supported payment gateways, and store identity."
      actions={
        <AdminButton
          type="button"
          onClick={handleSave}
          isLoading={updateMutation.isPending}
          icon={<Save className="w-4 h-4" />}
          variant="primary"
        >
          Save Settings
        </AdminButton>
      }
    >
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2.5 animate-fadeIn">
          <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Store settings and shipping configuration successfully updated!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* 1. General Store Identity */}
        <AdminCard className="p-6 space-y-4">
          <div className="flex items-center gap-2.5 border-b border-brand-gray-100 pb-3">
            <Building2 className="w-5 h-5 text-brand-red" />
            <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider">
              Store Information & Identity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <AdminInput
              label="Store Name"
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="TechVerse Saudi"
            />
            <AdminInput
              label="Support Email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="support@techverse.sa"
            />
            <AdminInput
              label="Saudi Support Mobile"
              type="text"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+966 50 123 4567"
            />
          </div>
        </AdminCard>

        {/* 2. Saudi City Delivery Configuration */}
        <AdminCard className="p-6 space-y-4">
          <div className="flex items-center gap-2.5 border-b border-brand-gray-100 pb-3">
            <Truck className="w-5 h-5 text-brand-red" />
            <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider">
              Express Delivery & Hub Shipping Fees (SAR)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <AdminInput
              label="Riyadh Delivery Fee (SAR)"
              type="number"
              value={riyadhFee}
              onChange={(e) => setRiyadhFee(e.target.value)}
              helperText="Standard delivery within Riyadh capital"
            />
            <AdminInput
              label="Dammam Delivery Fee (SAR)"
              type="number"
              value={dammamFee}
              onChange={(e) => setDammamFee(e.target.value)}
              helperText="Eastern province express courier delivery"
            />
            <AdminInput
              label="Free Express Threshold (SAR)"
              type="number"
              value={freeShippingThreshold}
              onChange={(e) => setFreeShippingThreshold(e.target.value)}
              helperText="Auto free delivery applies above this amount"
            />
          </div>
        </AdminCard>

        {/* 3. Payment Methods */}
        <AdminCard className="p-6 space-y-4">
          <div className="flex items-center gap-2.5 border-b border-brand-gray-100 pb-3">
            <CreditCard className="w-5 h-5 text-brand-red" />
            <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider">
              Payment Gateway Toggles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <label className="flex items-start gap-3.5 p-4 rounded-2xl border border-brand-gray-200 bg-brand-gray-50/60 cursor-pointer hover:bg-brand-gray-100/60 transition-colors">
              <input
                type="checkbox"
                checked={codEnabled}
                onChange={(e) => setCodEnabled(e.target.checked)}
                className="mt-0.5 rounded text-brand-red focus:ring-brand-red w-4 h-4"
              />
              <div>
                <span className="text-xs font-bold text-brand-black block">
                  Enable Cash on Delivery (COD)
                </span>
                <span className="text-[11px] text-brand-gray-500 font-medium leading-relaxed block mt-0.5">
                  Allows customers to pay couriers via cash or portable POS mada terminal at doorstep.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3.5 p-4 rounded-2xl border border-brand-gray-200 bg-brand-gray-50/60 cursor-pointer hover:bg-brand-gray-100/60 transition-colors">
              <input
                type="checkbox"
                checked={onlineEnabled}
                onChange={(e) => setOnlineEnabled(e.target.checked)}
                className="mt-0.5 rounded text-brand-red focus:ring-brand-red w-4 h-4"
              />
              <div>
                <span className="text-xs font-bold text-brand-black block">
                  Enable Online Payments (Mada, Visa, Apple Pay)
                </span>
                <span className="text-[11px] text-brand-gray-500 font-medium leading-relaxed block mt-0.5">
                  Instant card payments and Saudi Mada network clearance via encrypted checkout.
                </span>
              </div>
            </label>
          </div>
        </AdminCard>

        <div className="flex justify-end pt-2">
          <AdminButton
            type="submit"
            isLoading={updateMutation.isPending}
            icon={<Save className="w-4 h-4" />}
            variant="primary"
          >
            Save All Changes
          </AdminButton>
        </div>

      </form>
    </AdminLayout>
  );
}
