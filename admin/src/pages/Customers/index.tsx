import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, Search, ShoppingBag, DollarSign, Calendar, MapPin, Mail, Phone } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { adminService } from '../../services/adminService';
import { AdminCard } from '../../components/ui/Card';
import { AdminInput } from '../../components/ui/Input';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminEmptyState } from '../../components/feedback/EmptyState';
import { TableSkeleton } from '../../components/feedback/Skeleton';

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => adminService.getOrders(),
  });

  // Extract distinct customers from orders
  const customerMap = React.useMemo(() => {
    const map = new Map<string, {
      fullName: string;
      phone: string;
      email?: string;
      city: string;
      orderCount: number;
      totalSpent: number;
      lastOrder: string;
    }>();

    orders?.forEach((o) => {
      const key = o.customerDetails.phone;
      if (!map.has(key)) {
        map.set(key, {
          fullName: o.customerDetails.fullName,
          phone: o.customerDetails.phone,
          email: o.customerDetails.email,
          city: o.shippingAddress.city,
          orderCount: 1,
          totalSpent: o.totalAmount,
          lastOrder: o.createdAt,
        });
      } else {
        const existing = map.get(key)!;
        existing.orderCount += 1;
        existing.totalSpent += o.totalAmount;
        if (new Date(o.createdAt).getTime() > new Date(existing.lastOrder).getTime()) {
          existing.lastOrder = o.createdAt;
        }
      }
    });

    return Array.from(map.values());
  }, [orders]);

  const filtered = customerMap.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.fullName.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (c.email && c.email.toLowerCase().includes(q))
    );
  });

  const totalRevenue = customerMap.reduce((acc, c) => acc + c.totalSpent, 0);

  return (
    <AdminLayout
      title="Customer Directory"
      subtitle="Saudi shoppers with active and completed orders in Riyadh, Dammam, and beyond."
    >
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Total Customers
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              {customerMap.length}
            </div>
            <span className="text-[11px] text-brand-gray-500 font-medium">Unique verified buyers</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-red-light flex items-center justify-center text-brand-red">
            <Users className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Total Lifetime Revenue
            </span>
            <div className="text-2xl font-black text-brand-red mt-0.5">
              SAR {totalRevenue.toFixed(2)}
            </div>
            <span className="text-[11px] text-brand-gray-500 font-medium">Cumulative order spend</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-gray-100 flex items-center justify-center text-brand-black">
            <DollarSign className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Average Order Value
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              SAR {orders && orders.length > 0 ? (totalRevenue / orders.length).toFixed(2) : '0.00'}
            </div>
            <span className="text-[11px] text-brand-gray-500 font-medium">Per checkout transaction</span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-gray-100 flex items-center justify-center text-brand-black">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </AdminCard>
      </div>

      {/* Filter and Search Bar */}
      <AdminCard className="p-4">
        <div className="w-full sm:w-80">
          <AdminInput
            leftIcon={<Search className="w-4 h-4 text-brand-gray-400" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers by name, phone, email..."
          />
        </div>
      </AdminCard>

      {/* Customers Table */}
      <AdminCard noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/90 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Customer Name & Contact</th>
                <th className="py-3.5 px-4">Phone Number</th>
                <th className="py-3.5 px-4">Hub / City</th>
                <th className="py-3.5 px-4 text-center">Total Orders</th>
                <th className="py-3.5 px-4 text-right">Total Spent</th>
                <th className="py-3.5 px-4 text-right">Last Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="p-4">
                    <TableSkeleton rows={5} />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8">
                    <AdminEmptyState
                      icon={Users}
                      title="No Customers Found"
                      description={
                        search
                          ? `No customer profiles matching "${search}". Try searching by phone or name.`
                          : "Customer records will appear here as soon as orders are placed."
                      }
                    />
                  </td>
                </tr>
              ) : (
                filtered.map((c, i) => (
                  <tr key={i} className="hover:bg-brand-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-red-light text-brand-red flex items-center justify-center font-bold text-xs uppercase flex-shrink-0">
                          {c.fullName.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-brand-black block text-xs">
                            {c.fullName}
                          </span>
                          {c.email && (
                            <span className="text-[11px] text-brand-gray-500 font-medium">
                              {c.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-brand-gray-700">
                      {c.phone}
                    </td>
                    <td className="py-3.5 px-4">
                      <AdminBadge variant="gray" size="sm">
                        <MapPin className="w-3 h-3 mr-1 inline text-brand-red" />
                        {c.city || 'Riyadh'}
                      </AdminBadge>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="font-bold text-brand-black bg-brand-gray-100 px-2.5 py-1 rounded-full text-xs">
                        {c.orderCount}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-brand-red text-xs">
                      SAR {c.totalSpent.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-brand-gray-500 text-[11px] font-medium">
                      {new Date(c.lastOrder).toLocaleDateString()}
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
