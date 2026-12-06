import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Truck, MapPin, CheckCircle, Clock, Package, Navigation } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { adminService } from '../../services/adminService';
import { AdminCard } from '../../components/ui/Card';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminEmptyState } from '../../components/feedback/EmptyState';

export default function ShippingPage() {
  const { data: settings } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: () => adminService.getSettings(),
  });

  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => adminService.getOrders(),
  });

  const riyadhOrders = orders?.filter((o) => o.shippingAddress.city.toLowerCase() === 'riyadh') || [];
  const dammamOrders = orders?.filter((o) => o.shippingAddress.city.toLowerCase() === 'dammam') || [];

  return (
    <AdminLayout
      title="Shipping & Express City Hubs"
      subtitle="Fulfillment routing and direct runner dispatch for Riyadh and Dammam customers."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Riyadh Hub Card */}
        <AdminCard className="p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-brand-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-red-light flex items-center justify-center text-brand-red flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-brand-black flex items-center gap-2">
                  <span>Riyadh Hub</span>
                  <span className="text-xs font-arabic text-brand-gray-500 font-semibold">(منطقة الرياض)</span>
                </h2>
                <span className="text-[11px] text-brand-gray-500 font-semibold">
                  Standard Courier Fee: <strong className="text-brand-black font-mono">SAR {settings?.cityDeliveryFees.Riyadh || 20}</strong>
                </span>
              </div>
            </div>
            <AdminBadge variant="emerald" size="sm">
              {riyadhOrders.length} Active Orders
            </AdminBadge>
          </div>

          <div className="p-3.5 rounded-2xl bg-brand-gray-50 border border-brand-gray-200 text-xs text-brand-gray-600 leading-relaxed">
            <strong className="text-brand-black font-semibold">Dispatch Route:</strong> Operational runners dispatch from Batha wholesale stalls and Olaya computer market for same-day and next-day residential delivery across Riyadh.
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wider">
                Recent Riyadh Dispatches
              </span>
              <span className="text-[11px] text-brand-gray-500 font-medium font-mono">
                {riyadhOrders.length} Total
              </span>
            </div>

            {riyadhOrders.length === 0 ? (
              <div className="py-6">
                <AdminEmptyState
                  icon={Package}
                  title="No Riyadh Orders"
                  description="New orders destined for Riyadh will appear here for courier routing."
                />
              </div>
            ) : (
              <div className="space-y-2">
                {riyadhOrders.slice(0, 4).map((o) => (
                  <div
                    key={o.id}
                    className="p-3 rounded-2xl bg-brand-gray-50/80 border border-brand-gray-200 flex items-center justify-between hover:bg-brand-gray-100/50 transition-colors"
                  >
                    <div>
                      <span className="font-mono font-bold text-brand-black text-xs block">
                        {o.orderNumber}
                      </span>
                      <span className="text-[11px] text-brand-gray-500 font-medium">
                        {o.shippingAddress.district || 'Downtown'} • {o.customerDetails.fullName}
                      </span>
                    </div>
                    <div className="text-right">
                      <AdminBadge
                        variant={
                          o.orderStatus === 'DELIVERED'
                            ? 'emerald'
                            : o.orderStatus === 'SHIPPED'
                            ? 'black'
                            : 'amber'
                        }
                        size="sm"
                      >
                        {o.orderStatus}
                      </AdminBadge>
                      <span className="block text-[10px] text-brand-gray-400 mt-1 font-mono">
                        SAR {o.totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </AdminCard>

        {/* Dammam Hub Card */}
        <AdminCard className="p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-brand-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-red-light flex items-center justify-center text-brand-red flex-shrink-0">
                <Navigation className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-brand-black flex items-center gap-2">
                  <span>Dammam Hub</span>
                  <span className="text-xs font-arabic text-brand-gray-500 font-semibold">(المنطقة الشرقية)</span>
                </h2>
                <span className="text-[11px] text-brand-gray-500 font-semibold">
                  Standard Courier Fee: <strong className="text-brand-black font-mono">SAR {settings?.cityDeliveryFees.Dammam || 25}</strong>
                </span>
              </div>
            </div>
            <AdminBadge variant="emerald" size="sm">
              {dammamOrders.length} Active Orders
            </AdminBadge>
          </div>

          <div className="p-3.5 rounded-2xl bg-brand-gray-50 border border-brand-gray-200 text-xs text-brand-gray-600 leading-relaxed">
            <strong className="text-brand-black font-semibold">Dispatch Route:</strong> Express shipping covering Dammam, Khobar, and Dhahran with local stock collected from Adamah Technology Market distributors.
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wider">
                Recent Eastern Province Dispatches
              </span>
              <span className="text-[11px] text-brand-gray-500 font-medium font-mono">
                {dammamOrders.length} Total
              </span>
            </div>

            {dammamOrders.length === 0 ? (
              <div className="py-6">
                <AdminEmptyState
                  icon={Package}
                  title="No Dammam Orders"
                  description="New orders destined for Dammam and Khobar will appear here."
                />
              </div>
            ) : (
              <div className="space-y-2">
                {dammamOrders.slice(0, 4).map((o) => (
                  <div
                    key={o.id}
                    className="p-3 rounded-2xl bg-brand-gray-50/80 border border-brand-gray-200 flex items-center justify-between hover:bg-brand-gray-100/50 transition-colors"
                  >
                    <div>
                      <span className="font-mono font-bold text-brand-black text-xs block">
                        {o.orderNumber}
                      </span>
                      <span className="text-[11px] text-brand-gray-500 font-medium">
                        {o.shippingAddress.district || 'East District'} • {o.customerDetails.fullName}
                      </span>
                    </div>
                    <div className="text-right">
                      <AdminBadge
                        variant={
                          o.orderStatus === 'DELIVERED'
                            ? 'emerald'
                            : o.orderStatus === 'SHIPPED'
                            ? 'black'
                            : 'amber'
                        }
                        size="sm"
                      >
                        {o.orderStatus}
                      </AdminBadge>
                      <span className="block text-[10px] text-brand-gray-400 mt-1 font-mono">
                        SAR {o.totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </AdminCard>

      </div>
    </AdminLayout>
  );
}
