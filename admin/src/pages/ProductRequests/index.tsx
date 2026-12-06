import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search, ClipboardList, Mail, Phone, Edit3, X, Check } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { adminService } from '../../services/adminService';
import { ProductRequestItem } from '../../types';

const STATUS_OPTIONS: ProductRequestItem['status'][] = [
  'PENDING',
  'REVIEWING',
  'AVAILABLE',
  'UNAVAILABLE',
  'COMPLETED',
];

const STATUS_STYLES: Record<ProductRequestItem['status'], string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  REVIEWING: 'bg-blue-50 text-blue-700 border-blue-200',
  AVAILABLE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  UNAVAILABLE: 'bg-red-50 text-brand-red border-red-200',
  COMPLETED: 'bg-brand-gray-100 text-brand-black border-brand-gray-300',
};

export default function ProductRequestsPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<ProductRequestItem | null>(null);
  const [newStatus, setNewStatus] = useState<ProductRequestItem['status']>('PENDING');
  const [adminNotes, setAdminNotes] = useState('');

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ['admin-product-requests', statusFilter, searchTerm],
    queryFn: () =>
      adminService.getProductRequests({
        status: statusFilter || undefined,
        search: searchTerm.trim() || undefined,
      }),
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      status,
      notes,
    }: {
      id: string;
      status: ProductRequestItem['status'];
      notes: string;
    }) => adminService.updateProductRequest(id, { status, adminNotes: notes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-product-requests'] });
      setEditingItem(null);
    },
  });

  const openEditor = (item: ProductRequestItem) => {
    setEditingItem(item);
    setNewStatus(item.status);
    setAdminNotes(item.adminNotes || '');
  };

  return (
    <AdminLayout
      title="Product Requests"
      subtitle="Review customer sourcing requests submitted from empty search results"
    >
      {/* Filter Toolbar */}
      <div className="bg-white border border-brand-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-brand-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by request #, product, brand, or customer..."
            className="w-full h-10 pl-10 pr-4 bg-brand-gray-50 border border-brand-gray-200 rounded-xl text-xs focus:outline-none focus:border-brand-red focus:bg-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-3 bg-brand-gray-50 border border-brand-gray-200 rounded-xl text-xs font-bold text-brand-black focus:outline-none focus:border-brand-red"
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Requests Table */}
      <div className="bg-white border border-brand-gray-200 rounded-2xl overflow-hidden shadow-subtle">
        {isLoading ? (
          <div className="p-10 text-center text-xs font-semibold text-brand-gray-500">
            Loading product requests...
          </div>
        ) : requests.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList className="w-8 h-8 text-brand-gray-400 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-brand-black">No Product Requests Found</h3>
            <p className="text-xs text-brand-gray-500 mt-1">
              Customer requests from zero-result searches will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-gray-50 border-b border-brand-gray-200 text-[11px] font-extrabold text-brand-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Request #</th>
                  <th className="py-3.5 px-4">Requested Product</th>
                  <th className="py-3.5 px-4">Customer Contact</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Submitted</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-100 text-xs">
                {requests.map((item) => {
                  const id = item.id || item._id || item.requestNumber;
                  return (
                    <tr key={id} className="hover:bg-brand-gray-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-brand-black whitespace-nowrap">
                        {item.requestNumber}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-brand-black">{item.productName}</div>
                        {item.preferredBrand && (
                          <span className="text-[11px] text-brand-gray-500">
                            Brand: {item.preferredBrand}
                          </span>
                        )}
                        {item.productDescription && (
                          <p className="text-[11px] text-brand-gray-500 line-clamp-1 mt-0.5">
                            {item.productDescription}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-brand-black">{item.customerName}</div>
                        <div className="flex items-center gap-1 text-[11px] text-brand-gray-500">
                          <Mail className="w-3 h-3" />
                          <span>{item.customerEmail}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-brand-gray-500">
                          <Phone className="w-3 h-3" />
                          <span>{item.customerPhone}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${
                            STATUS_STYLES[item.status]
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-brand-gray-500 whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditor(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-gray-200 hover:border-brand-red hover:text-brand-red font-bold text-[11px] transition-colors"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Review</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Review / Update Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl border border-brand-gray-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-brand-gray-100">
              <div>
                <span className="text-[11px] font-mono font-bold text-brand-red">
                  {editingItem.requestNumber}
                </span>
                <h3 className="text-base font-extrabold text-brand-black">
                  {editingItem.productName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg text-brand-gray-400 hover:text-brand-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs space-y-1.5 bg-brand-gray-50 p-3.5 rounded-xl border border-brand-gray-200">
              <p>
                <span className="font-bold">Customer:</span> {editingItem.customerName} (
                {editingItem.customerEmail}, {editingItem.customerPhone})
              </p>
              {editingItem.preferredBrand && (
                <p>
                  <span className="font-bold">Preferred Brand:</span> {editingItem.preferredBrand}
                </p>
              )}
              {editingItem.productDescription && (
                <p>
                  <span className="font-bold">Description:</span> {editingItem.productDescription}
                </p>
              )}
              {editingItem.notes && (
                <p>
                  <span className="font-bold">Customer Notes:</span> {editingItem.notes}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider mb-1.5">
                Request Status
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as ProductRequestItem['status'])}
                className="w-full h-10 px-3 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-bold focus:outline-none focus:border-brand-red"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider mb-1.5">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Sourcing notes, supplier availability, follow-up status..."
                className="w-full p-3 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs focus:outline-none focus:border-brand-red"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded-xl border border-brand-gray-300 text-xs font-bold text-brand-black"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={updateMutation.isPending}
                onClick={() =>
                  updateMutation.mutate({
                    id: editingItem.id || editingItem._id || '',
                    status: newStatus,
                    notes: adminNotes,
                  })
                }
                className="px-5 py-2 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{updateMutation.isPending ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
