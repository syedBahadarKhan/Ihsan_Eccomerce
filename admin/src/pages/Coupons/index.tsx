import React, { useState } from 'react';
import { Tag, Plus, Search, Calendar, Percent, Check, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminCard } from '../../components/ui/Card';
import { AdminButton } from '../../components/ui/Button';
import { AdminInput } from '../../components/ui/Input';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminModal } from '../../components/feedback/Modal';
import { AdminEmptyState } from '../../components/feedback/EmptyState';

interface CouponItem {
  id: string;
  code: string;
  discountPercent: number;
  minSpend: number;
  usageCount: number;
  expiryDate: string;
  isActive: boolean;
}

const INITIAL_COUPONS: CouponItem[] = [
  {
    id: 'c1',
    code: 'WELCOME10',
    discountPercent: 10,
    minSpend: 150,
    usageCount: 84,
    expiryDate: '2026-12-31',
    isActive: true,
  },
  {
    id: 'c2',
    code: 'RAMADAN20',
    discountPercent: 20,
    minSpend: 300,
    usageCount: 142,
    expiryDate: '2026-04-15',
    isActive: true,
  },
  {
    id: 'c3',
    code: 'RIYADH50',
    discountPercent: 15,
    minSpend: 250,
    usageCount: 29,
    expiryDate: '2026-06-30',
    isActive: true,
  },
  {
    id: 'c4',
    code: 'FLASH5',
    discountPercent: 5,
    minSpend: 100,
    usageCount: 310,
    expiryDate: '2025-12-31',
    isActive: false,
  },
];

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<CouponItem[]>(INITIAL_COUPONS);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState('10');
  const [newMinSpend, setNewMinSpend] = useState('150');

  const filtered = coupons.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;

    const newCoupon: CouponItem = {
      id: Date.now().toString(),
      code: newCode.toUpperCase().trim(),
      discountPercent: Number(newDiscount),
      minSpend: Number(newMinSpend),
      usageCount: 0,
      expiryDate: '2026-12-31',
      isActive: true,
    };

    setCoupons([newCoupon, ...coupons]);
    setNewCode('');
    setIsModalOpen(false);
  };

  const toggleStatus = (id: string) => {
    setCoupons(
      coupons.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
  };

  return (
    <AdminLayout
      title="Coupons & Discount Promotions"
      subtitle="Manage promotional discount codes for Saudi checkout campaigns."
      actions={
        <AdminButton
          icon={<Plus className="w-4 h-4" />}
          variant="primary"
          onClick={() => setIsModalOpen(true)}
        >
          Create Coupon
        </AdminButton>
      }
    >
      {/* Search Bar */}
      <AdminCard className="p-4">
        <div className="w-full sm:w-80">
          <AdminInput
            leftIcon={<Search className="w-4 h-4 text-brand-gray-400" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search coupon codes..."
          />
        </div>
      </AdminCard>

      {/* Coupons Table */}
      <AdminCard noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/90 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Coupon Code</th>
                <th className="py-3.5 px-4">Discount Rate</th>
                <th className="py-3.5 px-4">Minimum Spend</th>
                <th className="py-3.5 px-4 text-center">Times Used</th>
                <th className="py-3.5 px-4">Expiry Date</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8">
                    <AdminEmptyState
                      icon={Tag}
                      title="No Coupons Found"
                      description={
                        search
                          ? `No promo codes match "${search}".`
                          : "No coupons created yet. Click 'Create Coupon' to add one."
                      }
                    />
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-brand-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-black text-brand-black text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-gray-100 border border-brand-gray-200">
                        {c.code}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-brand-red">
                      {c.discountPercent}% OFF
                    </td>
                    <td className="py-3.5 px-4 font-medium text-brand-gray-800">
                      SAR {c.minSpend.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-brand-black">
                      {c.usageCount}
                    </td>
                    <td className="py-3.5 px-4 text-brand-gray-500 font-medium text-[11px]">
                      {c.expiryDate}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <AdminBadge variant={c.isActive ? 'emerald' : 'gray'} size="sm">
                        {c.isActive ? 'ACTIVE' : 'EXPIRED'}
                      </AdminBadge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleStatus(c.id)}
                        className={`text-[11px] font-bold underline transition-colors ${
                          c.isActive
                            ? 'text-brand-gray-500 hover:text-brand-red'
                            : 'text-emerald-700 hover:text-emerald-800'
                        }`}
                      >
                        {c.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {/* Create Coupon Modal */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Promotional Coupon"
      >
        <form onSubmit={handleCreateCoupon} className="space-y-4">
          <AdminInput
            label="Coupon Code"
            type="text"
            required
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
            placeholder="e.g. SUMMER15"
          />

          <div className="grid grid-cols-2 gap-4">
            <AdminInput
              label="Discount Percentage (%)"
              type="number"
              required
              value={newDiscount}
              onChange={(e) => setNewDiscount(e.target.value)}
            />
            <AdminInput
              label="Minimum Order Spend (SAR)"
              type="number"
              required
              value={newMinSpend}
              onChange={(e) => setNewMinSpend(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-brand-gray-100">
            <AdminButton variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton variant="primary" type="submit">
              Save Coupon
            </AdminButton>
          </div>
        </form>
      </AdminModal>
    </AdminLayout>
  );
}
