import React, { useState } from 'react';
import { Star, Search, CheckCircle, XCircle, Trash2, MessageSquare, ThumbsUp } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminCard } from '../../components/ui/Card';
import { AdminButton } from '../../components/ui/Button';
import { AdminInput } from '../../components/ui/Input';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminEmptyState } from '../../components/feedback/EmptyState';

interface ReviewItem {
  id: string;
  customerName: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    customerName: 'Abdulrahman Al-Otaibi',
    productName: 'Sony WH-1000XM5 Wireless Headphones',
    rating: 5,
    comment: 'Exceptional sound quality, and the Riyadh runner delivered it the exact same afternoon. Authentic product with Saudi warranty.',
    date: '2026-10-28',
    status: 'APPROVED',
  },
  {
    id: 'r2',
    customerName: 'Fahad Al-Dossary',
    productName: 'Logitech G PRO X Superlight 2',
    rating: 5,
    comment: 'Original Olaya vendor stock. Ultra-light and responsive for competitive FPS gaming.',
    date: '2026-10-25',
    status: 'APPROVED',
  },
  {
    id: 'r3',
    customerName: 'Sara Al-Ghamdi',
    productName: 'Apple MacBook Pro 14 M3 Max',
    rating: 4,
    comment: 'Great laptop, packaging was very secure. Dammam courier arrived right on time.',
    date: '2026-10-22',
    status: 'PENDING',
  },
  {
    id: 'r4',
    customerName: 'Tariq Mansour',
    productName: 'Keychron Q1 Pro Wireless Mechanical Keyboard',
    rating: 2,
    comment: 'Keycaps were Arabic but switches were red instead of brown. Had to contact support for swap.',
    date: '2026-10-18',
    status: 'REJECTED',
  },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filtered = reviews.filter((r) => {
    const matchesSearch =
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.productName.toLowerCase().includes(search.toLowerCase()) ||
      r.comment.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || r.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id: string, status: 'APPROVED' | 'PENDING' | 'REJECTED') => {
    setReviews(reviews.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const deleteReview = (id: string) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <AdminLayout
      title="Customer Reviews & Ratings"
      subtitle="Moderate feedback, approve verified buyer reviews, and track product ratings."
    >
      {/* Top Filter and Search Bar */}
      <AdminCard className="p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="w-full sm:w-80">
            <AdminInput
              leftIcon={<Search className="w-4 h-4 text-brand-gray-400" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reviews by customer, product, keywords..."
            />
          </div>

          <div className="flex items-center gap-1 bg-brand-gray-100 p-1 rounded-xl">
            {['ALL', 'APPROVED', 'PENDING', 'REJECTED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filterStatus === st
                    ? 'bg-white text-brand-black shadow-subtle'
                    : 'text-brand-gray-500 hover:text-brand-black'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </AdminCard>

      {/* Reviews Table */}
      <AdminCard noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/90 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Reviewer</th>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4">Feedback Comment</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8">
                    <AdminEmptyState
                      icon={MessageSquare}
                      title="No Reviews Found"
                      description={
                        search
                          ? `No reviews match "${search}".`
                          : "Customer reviews submitted on product detail pages will appear here for verification."
                      }
                    />
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-brand-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-brand-black block">{r.customerName}</span>
                      <span className="text-[11px] text-brand-gray-400">{r.date}</span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-brand-gray-800 max-w-xs truncate">
                      {r.productName}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= r.rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-brand-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-brand-gray-600 max-w-md">
                      <p className="line-clamp-2 leading-relaxed">{r.comment}</p>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <AdminBadge
                        variant={
                          r.status === 'APPROVED'
                            ? 'emerald'
                            : r.status === 'PENDING'
                            ? 'amber'
                            : 'gray'
                        }
                        size="sm"
                      >
                        {r.status}
                      </AdminBadge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {r.status !== 'APPROVED' && (
                          <button
                            type="button"
                            title="Approve Review"
                            onClick={() => updateStatus(r.id, 'APPROVED')}
                            className="p-1 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {r.status !== 'REJECTED' && (
                          <button
                            type="button"
                            title="Reject Review"
                            onClick={() => updateStatus(r.id, 'REJECTED')}
                            className="p-1 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          title="Delete Review"
                          onClick={() => deleteReview(r.id)}
                          className="p-1 rounded-lg text-brand-gray-400 hover:text-brand-red hover:bg-brand-red-light transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
