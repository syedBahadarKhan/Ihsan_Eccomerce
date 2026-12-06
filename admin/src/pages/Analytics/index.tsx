import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart3, TrendingUp, DollarSign, ShoppingCart, Users, ArrowUpRight } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminCard } from '../../components/ui/Card';
import { adminService } from '../../services/adminService';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export default function AnalyticsPage() {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => adminService.getDashboardAnalytics(),
  });

  const chartData = analytics?.salesTrend?.map((d) => ({
    name: d.month,
    revenue: d.revenue,
    orders: d.orders,
  })) || [
    { name: 'Sat', revenue: 4200, orders: 12 },
    { name: 'Sun', revenue: 6800, orders: 19 },
    { name: 'Mon', revenue: 5400, orders: 15 },
    { name: 'Tue', revenue: 7900, orders: 22 },
    { name: 'Wed', revenue: 9100, orders: 28 },
    { name: 'Thu', revenue: 11400, orders: 34 },
    { name: 'Fri', revenue: 8600, orders: 25 },
  ];

  return (
    <AdminLayout
      title="Analytics & Sales Performance"
      subtitle="Comprehensive metrics on revenue growth, conversion rates, and Saudi market sales trends."
    >
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Total Revenue
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              SAR {analytics?.kpis?.totalRevenue ? Number(analytics.kpis.totalRevenue).toFixed(2) : '53,400.00'}
            </div>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +14.2% this month
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-red-light flex items-center justify-center text-brand-red">
            <DollarSign className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Gross Orders
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              {analytics?.kpis?.totalOrders || '155'}
            </div>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +8.6% week-on-week
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-gray-100 flex items-center justify-center text-brand-black">
            <ShoppingCart className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Avg Basket Value
            </span>
            <div className="text-2xl font-black text-brand-red mt-0.5">
              SAR 344.50
            </div>
            <span className="text-[11px] text-brand-gray-500 font-medium mt-0.5 block">
              Saudi consumer average
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-gray-100 flex items-center justify-center text-brand-black">
            <BarChart3 className="w-5 h-5" />
          </div>
        </AdminCard>

        <AdminCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray-400">
              Customer Retention
            </span>
            <div className="text-2xl font-black text-brand-black mt-0.5">
              42.8%
            </div>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> Riyadh & Dammam hubs
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-brand-gray-100 flex items-center justify-center text-brand-black">
            <Users className="w-5 h-5" />
          </div>
        </AdminCard>
      </div>

      {/* Revenue Trend Chart */}
      <AdminCard className="p-6">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-gray-100">
          <div>
            <h2 className="text-sm font-bold text-brand-black uppercase tracking-wider">
              Revenue Dynamics (7-Day Period)
            </h2>
            <p className="text-xs text-brand-gray-500">
              Daily revenue volume generated in Saudi Riyals (SAR).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-brand-red" />
            <span className="text-xs font-bold text-brand-black">Daily Revenue</span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C8102E" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#C8102E" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#888888', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#888888', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(val) => `${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  borderRadius: '12px',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  fontWeight: 600,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                }}
                formatter={(val: any) => [`SAR ${Number(val).toLocaleString()}`, 'Revenue']}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#C8102E"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#analyticsRevenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </AdminCard>

      {/* Orders Volume Bar Chart */}
      <AdminCard className="p-6">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-gray-100">
          <div>
            <h2 className="text-sm font-bold text-brand-black uppercase tracking-wider">
              Order Volume & Dispatch Velocity
            </h2>
            <p className="text-xs text-brand-gray-500">
              Completed transactions handled by the warehouse and runner fleet.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-brand-black" />
            <span className="text-xs font-bold text-brand-black">Dispatched Orders</span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#888888', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#888888', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#171717',
                  borderRadius: '12px',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                formatter={(val: any) => [`${val} orders`, 'Volume']}
              />
              <Bar dataKey="orders" fill="#171717" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </AdminCard>
    </AdminLayout>
  );
}
