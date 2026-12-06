import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminButton } from '../../components/ui/Button';
import { AdminCard } from '../../components/ui/Card';
import { AdminBadge } from '../../components/ui/Badge';
import { adminService } from '../../services/adminService';

export default function DashboardPage() {
  const { data: analytics, isLoading, refetch } = useQuery({
    queryKey: ['admin-dashboard-analytics'],
    queryFn: () => adminService.getDashboardAnalytics(),
    refetchInterval: 30000,
  });

  const kpis = analytics?.kpis;

  return (
    <AdminLayout
      title="Operations Overview"
      subtitle="Real-time Saudi dropshipping performance, orders, inventory, and revenue analytics."
      breadcrumbs={[{ label: 'Admin' }, { label: 'Dashboard' }]}
      actions={
        <div className="flex items-center gap-2">
          <Link to="/products">
            <AdminButton variant="primary" size="md">
              + Add Product
            </AdminButton>
          </Link>
          <AdminButton
            variant="outline"
            size="md"
            onClick={() => refetch()}
          >
            Refresh
          </AdminButton>
        </div>
      }
    >
      {/* 1. KPI Cards Row - Strictly Clean Brand White with Brand Black & Red Accents */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Revenue */}
        <AdminCard hoverEffect className="flex flex-col justify-between">
          <div className="flex items-center justify-between text-brand-gray-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black tracking-tight">
              SAR {isLoading ? '...' : (kpis?.totalRevenue || 0).toFixed(2)}
            </span>
            <div className="flex items-center gap-1.5 text-[11px] text-brand-red font-bold mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.4% from last month</span>
            </div>
          </div>
        </AdminCard>

        {/* Total Orders */}
        <AdminCard hoverEffect className="flex flex-col justify-between">
          <div className="flex items-center justify-between text-brand-gray-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <div className="w-8 h-8 rounded-xl bg-brand-gray-100 text-brand-black flex items-center justify-center font-bold">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black tracking-tight">
              {isLoading ? '...' : kpis?.totalOrders || 0}
            </span>
            <p className="text-[11px] text-brand-gray-500 font-medium mt-1">
              {kpis?.pendingOrders || 0} pending fulfillment
            </p>
          </div>
        </AdminCard>

        {/* Total Products */}
        <AdminCard hoverEffect className="flex flex-col justify-between">
          <div className="flex items-center justify-between text-brand-gray-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Catalog Products</span>
            <div className="w-8 h-8 rounded-xl bg-brand-gray-100 text-brand-black flex items-center justify-center font-bold">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black tracking-tight">
              {isLoading ? '...' : kpis?.totalProducts || 0}
            </span>
            <p className="text-[11px] text-brand-gray-500 font-medium mt-1">
              Active in Riyadh & Dammam
            </p>
          </div>
        </AdminCard>

        {/* Customers */}
        <AdminCard hoverEffect className="flex flex-col justify-between">
          <div className="flex items-center justify-between text-brand-gray-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Customers</span>
            <div className="w-8 h-8 rounded-xl bg-brand-gray-100 text-brand-black flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black tracking-tight">
              {isLoading ? '...' : kpis?.totalCustomers || 0}
            </span>
            <p className="text-[11px] text-brand-gray-500 font-medium mt-1">
              Verified Saudi buyers
            </p>
          </div>
        </AdminCard>

      </div>

      {/* 2. Secondary Alert & Fulfillment Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-brand-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-subtle">
          <div className="w-9 h-9 rounded-xl bg-brand-gray-100 text-brand-black flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-brand-red" />
          </div>
          <div>
            <span className="text-xs font-bold text-brand-gray-500 block">Pending Orders</span>
            <span className="text-sm font-extrabold text-brand-black">
              {kpis?.pendingOrders || 0} orders await shop pickup
            </span>
          </div>
        </div>

        <div className="bg-white border border-brand-gray-200 rounded-2xl p-4 flex items-center gap-3 shadow-subtle">
          <div className="w-9 h-9 rounded-xl bg-brand-gray-100 text-brand-black flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-5 h-5 text-brand-black" />
          </div>
          <div>
            <span className="text-xs font-bold text-brand-gray-500 block">Delivered Orders</span>
            <span className="text-sm font-extrabold text-brand-black">
              {kpis?.deliveredOrders || 0} completed successfully
            </span>
          </div>
        </div>

        <div className="bg-brand-red-light/40 border border-brand-red/20 rounded-2xl p-4 flex items-center gap-3 shadow-subtle">
          <div className="w-9 h-9 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-brand-red block">Low Stock Alerts</span>
            <span className="text-sm font-extrabold text-brand-black">
              {kpis?.lowStockProducts || 0} items need sourcing
            </span>
          </div>
        </div>
      </div>

      {/* 3. Analytics Chart & Order Status Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Performance Chart */}
        <AdminCard className="lg:col-span-8 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider">
                Revenue & Monthly Performance (SAR)
              </h2>
              <p className="text-xs text-brand-gray-500">Gross sales across Saudi retail fulfillment</p>
            </div>
            <AdminBadge variant="red">
              SAR Currency
            </AdminBadge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.salesTrend || []}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C8102E" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#C8102E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                <XAxis dataKey="month" stroke="#A3A3A3" fontSize={11} />
                <YAxis stroke="#A3A3A3" fontSize={11} tickFormatter={(val) => `${val}`} />
                <Tooltip
                  formatter={(val: any) => [`SAR ${Number(val).toFixed(2)}`, 'Revenue']}
                  contentStyle={{
                    backgroundColor: '#171717',
                    borderRadius: '0.75rem',
                    border: 'none',
                    color: '#FFF',
                    fontSize: '12px',
                    fontWeight: 'bold',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#C8102E"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AdminCard>

        {/* Order Status Breakdown */}
        <AdminCard className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider mb-1">
              Order Status Distribution
            </h2>
            <p className="text-xs text-brand-gray-500 mb-4">Current order fulfillment lifecycle</p>

            <div className="space-y-3">
              {Object.entries(analytics?.statusDistribution || {}).map(([st, count]) => {
                const badgeVariant =
                  st === 'DELIVERED'
                    ? 'black'
                    : st === 'PENDING'
                    ? 'red'
                    : 'gray';

                return (
                  <div key={st} className="flex items-center justify-between text-xs font-semibold py-1">
                    <AdminBadge variant={badgeVariant}>
                      {st}
                    </AdminBadge>
                    <span className="font-mono font-bold text-brand-black">{count} orders</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-brand-gray-100 mt-4">
            <Link to="/orders">
              <AdminButton variant="outline" size="sm" className="w-full">
                <span>Manage All Orders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AdminButton>
            </Link>
          </div>
        </AdminCard>

      </div>

      {/* 4. Recent Orders Table */}
      <AdminCard className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider">
              Recent Customer Orders
            </h2>
            <p className="text-xs text-brand-gray-500">Live order queue from Riyadh and Dammam customers</p>
          </div>
          <Link
            to="/orders"
            className="text-xs font-bold text-brand-red hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto -mx-5 sm:-mx-6">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/80 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-5 sm:px-6">Order #</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {(analytics?.recentOrders || []).map((ord) => (
                <tr key={ord.id} className="hover:bg-brand-gray-50/70 transition-colors">
                  <td className="py-3.5 px-5 sm:px-6 font-mono font-bold text-brand-black">
                    {ord.orderNumber}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-brand-black block">{ord.customerDetails.fullName}</span>
                    <span className="text-[11px] text-brand-gray-500">{ord.customerDetails.phone}</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-brand-gray-700">
                    {ord.shippingAddress.city}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-brand-black">
                    SAR {ord.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-brand-gray-100 text-brand-gray-800">
                      {ord.paymentMethod}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <AdminBadge
                      variant={
                        ord.orderStatus === 'DELIVERED'
                          ? 'black'
                          : ord.orderStatus === 'PENDING'
                          ? 'red'
                          : 'gray'
                      }
                    >
                      {ord.orderStatus}
                    </AdminBadge>
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-right">
                    <Link
                      to={`/orders?id=${ord.id}`}
                      className="text-xs font-bold text-brand-red hover:underline"
                    >
                      Details →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </AdminLayout>
  );
}
