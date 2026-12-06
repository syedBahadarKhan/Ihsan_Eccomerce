import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminButton } from '../../components/ui/Button';
import { AdminCard } from '../../components/ui/Card';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminModal } from '../../components/feedback/Modal';
import { AdminEmptyState } from '../../components/feedback/EmptyState';
import { adminService } from '../../services/adminService';
import { OrderItem } from '../../types';

export default function OrdersPage() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get('id');

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);

  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin-orders', selectedStatus, selectedCity, search],
    queryFn: () => adminService.getOrders({ status: selectedStatus, city: selectedCity, search }),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status, notes }: { id: string; status: string; notes?: string }) =>
      adminService.updateOrderStatus(id, status, notes),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard-analytics'] });
      if (selectedOrder?.id === updated.id) {
        setSelectedOrder(updated);
      }
    },
  });

  const statusOptions = [
    'PENDING',
    'CONFIRMED',
    'SUPPLIER_PURCHASED',
    'PREPARING',
    'SHIPPED',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'CANCELLED',
    'RETURNED',
    'REFUNDED',
  ];

  return (
    <AdminLayout
      title="Order Management & Dropshipping Fulfillment"
      subtitle="Track customer orders, assign runner pickup at wholesale shops, and update delivery statuses in Riyadh & Dammam."
      breadcrumbs={[{ label: 'Admin' }, { label: 'Orders' }]}
    >
      {/* Filter Row */}
      <AdminCard padding="sm" className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-brand-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order #, customer, phone..."
            className="w-full h-11 pl-10 pr-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-11 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-semibold text-brand-black focus:outline-none focus:border-brand-red cursor-pointer"
          >
            <option value="">All Statuses</option>
            {statusOptions.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="h-11 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-semibold text-brand-black focus:outline-none focus:border-brand-red cursor-pointer"
          >
            <option value="">All Cities</option>
            <option value="Riyadh">Riyadh (الرياض)</option>
            <option value="Dammam">Dammam (الدمام)</option>
          </select>
        </div>
      </AdminCard>

      {/* Orders Table */}
      <AdminCard padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/80 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 sm:px-6">Order #</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Destination</th>
                <th className="py-3.5 px-4">Items</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Lifecycle Status</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-brand-gray-400">
                    Loading orders...
                  </td>
                </tr>
              ) : orders?.length === 0 ? (
                <tr>
                  <td colSpan={9}>
                    <AdminEmptyState
                      title="No orders found"
                      description="No customer orders match the current filters."
                    />
                  </td>
                </tr>
              ) : (
                orders?.map((ord) => {
                  const isHighlighted = highlightId === ord.id;
                  return (
                    <tr
                      key={ord.id}
                      className={`hover:bg-brand-gray-50/60 transition-colors ${
                        isHighlighted ? 'bg-brand-red-light/40 ring-1 ring-brand-red' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 sm:px-6 font-mono font-bold text-brand-black">
                        {ord.orderNumber}
                      </td>
                      <td className="py-3.5 px-4 text-brand-gray-500 text-[11px]">
                        {new Date(ord.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-brand-black block">
                          {ord.customerDetails.fullName}
                        </span>
                        <span className="text-[11px] text-brand-gray-500 font-mono">
                          {ord.customerDetails.phone}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-brand-gray-700">
                        {ord.shippingAddress.city} - {ord.shippingAddress.district}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-brand-black">
                        {ord.items.length} {ord.items.length === 1 ? 'item' : 'items'}
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-brand-black">
                        SAR {ord.totalAmount.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-gray-100 text-brand-gray-800">
                          {ord.paymentMethod}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={ord.orderStatus}
                          onChange={(e) =>
                            updateStatusMutation.mutate({
                              id: ord.id,
                              status: e.target.value,
                            })
                          }
                          className="text-[10px] font-bold px-2.5 py-1 rounded-full border border-brand-gray-300 bg-white cursor-pointer focus:outline-none focus:border-brand-red shadow-subtle"
                        >
                          {statusOptions.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(ord)}
                          className="px-2.5 py-1 text-xs font-bold text-brand-red hover:underline transition-colors"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {/* Order Details Drawer/Modal */}
      {selectedOrder && (
        <AdminModal
          isOpen={Boolean(selectedOrder)}
          onClose={() => setSelectedOrder(null)}
          title={`Order ${selectedOrder.orderNumber}`}
          subtitle="Customer procurement & courier fulfillment details."
          maxWidth="2xl"
        >
          <div className="space-y-6 text-xs">
            
            {/* Customer & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-brand-gray-50 border border-brand-gray-200">
              <div>
                <span className="font-bold text-brand-gray-400 uppercase text-[10px] block mb-1">
                  Customer Information
                </span>
                <span className="font-extrabold text-brand-black text-sm block">
                  {selectedOrder.customerDetails.fullName}
                </span>
                <span className="text-brand-gray-600 block mt-0.5 font-mono">
                  {selectedOrder.customerDetails.phone}
                </span>
                {selectedOrder.customerDetails.email && (
                  <span className="text-brand-gray-500 block text-[11px]">
                    {selectedOrder.customerDetails.email}
                  </span>
                )}
              </div>

              <div>
                <span className="font-bold text-brand-gray-400 uppercase text-[10px] block mb-1">
                  Delivery Destination
                </span>
                <span className="font-bold text-brand-black block">
                  {selectedOrder.shippingAddress.city} - {selectedOrder.shippingAddress.district}
                </span>
                <span className="text-brand-gray-600 block mt-0.5">
                  {selectedOrder.shippingAddress.street}
                </span>
                {selectedOrder.shippingAddress.postalCode && (
                  <span className="text-brand-gray-400 block text-[11px]">
                    Postal Code: {selectedOrder.shippingAddress.postalCode}
                  </span>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div>
              <span className="font-bold text-brand-gray-400 uppercase text-[10px] block mb-2">
                Items to Fulfill ({selectedOrder.items.length})
              </span>
              <div className="divide-y divide-brand-gray-200 border border-brand-gray-200 rounded-2xl overflow-hidden bg-white">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-brand-gray-50 border border-brand-gray-200 p-1 flex items-center justify-center overflow-hidden flex-shrink-0">
                        <img
                          src={item.image || '/cat_smart.jpg'}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <span className="font-bold text-brand-black block text-xs">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-brand-gray-500">
                          Qty: {item.quantity} × SAR {item.unitPrice.toFixed(2)}
                        </span>
                        {item.variantAttributes && (
                          <div className="flex gap-1.5 mt-0.5">
                            {Object.entries(item.variantAttributes).map(([k, v]) => (
                              <span key={k} className="text-[10px] bg-brand-gray-100 text-brand-gray-700 px-1.5 py-0.5 rounded font-medium">
                                {k}: {v}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="font-extrabold text-brand-black text-xs">
                      SAR {(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Totals */}
            <div className="p-4 rounded-2xl bg-brand-gray-50 border border-brand-gray-200 space-y-2">
              <div className="flex justify-between text-brand-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-brand-black">SAR {selectedOrder.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-brand-gray-600">
                <span>Shipping Fee ({selectedOrder.shippingAddress.city})</span>
                <span className="font-bold text-brand-black">
                  {selectedOrder.shippingFee === 0 ? 'FREE' : `SAR ${selectedOrder.shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-2 border-t border-brand-gray-200 flex justify-between text-sm font-black text-brand-black">
                <span>Total Amount</span>
                <span className="text-brand-red">SAR {selectedOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Status Update Control */}
            <div className="p-4 rounded-2xl border border-brand-gray-200 space-y-3">
              <span className="font-bold text-brand-black block">Update Order Lifecycle</span>
              <div className="flex items-center gap-3">
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) =>
                    updateStatusMutation.mutate({
                      id: selectedOrder.id,
                      status: e.target.value,
                    })
                  }
                  className="flex-1 h-11 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-bold text-brand-black focus:outline-none focus:border-brand-red cursor-pointer"
                >
                  {statusOptions.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>

                <span className="text-[11px] text-brand-gray-500 font-semibold">
                  Payment: <span className="text-brand-black font-bold">{selectedOrder.paymentMethod}</span> ({selectedOrder.paymentStatus})
                </span>
              </div>
            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-brand-gray-200 flex justify-end">
            <AdminButton
              variant="secondary"
              size="md"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </AdminButton>
          </div>
        </AdminModal>
      )}
    </AdminLayout>
  );
}
