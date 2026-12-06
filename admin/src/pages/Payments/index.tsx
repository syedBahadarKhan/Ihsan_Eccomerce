import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CreditCard, Search, DollarSign, CheckCircle, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { adminService } from '../../services/adminService';
import { AdminCard } from '../../components/ui/Card';
import { AdminInput } from '../../components/ui/Input';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminEmptyState } from '../../components/feedback/EmptyState';
import { TableSkeleton } from '../../components/feedback/Skeleton';

export default function PaymentsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => adminService.getOrders(),
  });

  const filtered = orders?.filter((o) => {
    const q = search.toLowerCase();
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerDetails.fullName.toLowerCase().includes(q) ||
      o.paymentMethod.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'ALL' || o.paymentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPaid = orders?.filter(o => o.paymentStatus === 'PAID').reduce((acc, o) => acc + o.totalAmount, 0) || 0;
  const totalPending = orders?.filter(o => o.paymentStatus === 'PENDING').reduce((acc, o) => acc + o.totalAmount, 0) || 0;

  return (
    <AdminLayout
      title="Payment Transactions & Auditing"
      subtitle="Track verified customer payments across Mada, Visa, Apple Pay, and Cash on Delivery."
    >
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Total Captured / Paid
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              SAR {totalPaid.toFixed(2)}
            </div>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
              <CheckCircle className="w-3.5 h-3.5 inline" /> Settled transactions
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700">
            <CreditCard className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Pending / COD Collections
            </span>
            <div className="text-2xl font-black text-brand-red mt-0.5">
              SAR {totalPending.toFixed(2)}
            </div>
            <span className="text-[11px] text-brand-gray-500 font-medium">To collect at doorstep</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-red-light flex items-center justify-center text-brand-red">
            <Clock className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Payment Gateway Health
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              100% Operational
            </div>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 inline" /> Saudi Mada & Cards active
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-gray-100 flex items-center justify-center text-brand-black">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </AdminCard>
      </div>

      {/* Filter and Search Bar */}
      <AdminCard className="p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="w-full sm:w-80">
            <AdminInput
              leftIcon={<Search className="w-4 h-4 text-brand-gray-400" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search payments by order #, customer, method..."
            />
          </div>

          <div className="flex items-center gap-1 bg-brand-gray-100 p-1 rounded-xl">
            {['ALL', 'PAID', 'PENDING'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === status
                    ? 'bg-white text-brand-black shadow-subtle'
                    : 'text-brand-gray-500 hover:text-brand-black'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </AdminCard>

      {/* Payments Table */}
      <AdminCard noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/90 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Order Reference</th>
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4 text-right">Amount (SAR)</th>
                <th className="py-3.5 px-4">Payment Method</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="p-4">
                    <TableSkeleton rows={5} />
                  </td>
                </tr>
              ) : filtered?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8">
                    <AdminEmptyState
                      icon={CreditCard}
                      title="No Payment Records Found"
                      description={
                        search
                          ? `No transactions match "${search}".`
                          : "Transactions will be recorded here when customer checkouts are placed."
                      }
                    />
                  </td>
                </tr>
              ) : (
                filtered?.map((o) => (
                  <tr key={o.id} className="hover:bg-brand-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-brand-black">
                      {o.orderNumber}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-brand-black">
                      {o.customerDetails.fullName}
                      <span className="block font-mono text-[11px] font-normal text-brand-gray-500">
                        {o.customerDetails.phone}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-brand-black text-xs">
                      SAR {o.totalAmount.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-gray-100 font-mono text-[11px] font-bold text-brand-gray-800 uppercase">
                        {o.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <AdminBadge
                        variant={o.paymentStatus === 'PAID' ? 'emerald' : 'amber'}
                        size="sm"
                      >
                        {o.paymentStatus}
                      </AdminBadge>
                    </td>
                    <td className="py-3.5 px-4 text-right text-brand-gray-500 text-[11px] font-medium">
                      {new Date(o.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </AdminLayout>
  );
}
