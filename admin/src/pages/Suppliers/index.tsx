import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Store,
  Plus,
  MapPin,
  Edit2,
  Trash2,
  Shield,
  Search,
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminButton } from '../../components/ui/Button';
import { AdminCard } from '../../components/ui/Card';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminInput } from '../../components/ui/Input';
import { AdminSelect } from '../../components/ui/Select';
import { AdminModal } from '../../components/feedback/Modal';
import { AdminEmptyState } from '../../components/feedback/EmptyState';
import { adminService } from '../../services/adminService';
import { SupplierItem } from '../../types';

export default function SuppliersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Partial<SupplierItem> | null>(null);

  const [name, setName] = useState('');
  const [shopName, setShopName] = useState('');
  const [contact, setContact] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState<'Riyadh' | 'Dammam'>('Riyadh');
  const [district, setDistrict] = useState('');
  const [streetDetails, setStreetDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'ACTIVE' | 'INACTIVE'>('ACTIVE');

  const { data: suppliers, isLoading } = useQuery({
    queryKey: ['admin-suppliers', selectedCity, search],
    queryFn: () => adminService.getSuppliers({ city: selectedCity, search }),
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload: Partial<SupplierItem> = {
        name,
        shopName,
        contact,
        phone,
        email,
        address: {
          city,
          district,
          streetDetails,
        },
        notes,
        status,
      };

      if (editingSupplier?.id) {
        return adminService.updateSupplier(editingSupplier.id, payload);
      } else {
        return adminService.createSupplier(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-suppliers'] });
      setModalOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteSupplier(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-suppliers'] });
    },
  });

  const resetForm = () => {
    setEditingSupplier(null);
    setName('');
    setShopName('');
    setContact('');
    setPhone('');
    setEmail('');
    setCity('Riyadh');
    setDistrict('');
    setStreetDetails('');
    setNotes('');
    setStatus('ACTIVE');
  };

  const handleOpenAdd = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleOpenEdit = (s: SupplierItem) => {
    setEditingSupplier(s);
    setName(s.name);
    setShopName(s.shopName);
    setContact(s.contact);
    setPhone(s.phone || '');
    setEmail(s.email || '');
    setCity((s.address.city as any) || 'Riyadh');
    setDistrict(s.address.district);
    setStreetDetails(s.address.streetDetails);
    setNotes(s.notes || '');
    setStatus((s.status as any) || 'ACTIVE');
    setModalOpen(true);
  };

  const handleDelete = (id: string, shop: string) => {
    if (window.confirm(`Delete supplier shop "${shop}"? This will not affect existing customer orders.`)) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <AdminLayout
      title="Supplier & Physical Shop Directory"
      subtitle="Strictly private records of physical retail shops, wholesale stalls, and runner pickup points in Riyadh & Dammam."
      breadcrumbs={[{ label: 'Admin' }, { label: 'Suppliers' }]}
      actions={
        <AdminButton variant="primary" size="md" onClick={handleOpenAdd}>
          <Plus className="w-4 h-4" />
          <span>Register New Shop</span>
        </AdminButton>
      }
    >
      {/* Strict Privacy Notice Banner */}
      <div className="p-4 rounded-2xl bg-white border border-brand-gray-200 shadow-subtle flex items-start gap-3 text-xs">
        <div className="w-8 h-8 rounded-xl bg-brand-gray-100 flex items-center justify-center flex-shrink-0 text-brand-black">
          <Shield className="w-4 h-4" />
        </div>
        <div className="space-y-0.5">
          <span className="font-extrabold text-brand-black block">Private Operational Dropshipping Directory</span>
          <p className="text-[11px] text-brand-gray-500">
            Supplier shop names, representative contacts, and physical wholesale locations are never exposed to customer APIs or storefront responses.
          </p>
        </div>
      </div>

      {/* Filter Row */}
      <AdminCard padding="sm" className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-brand-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by shop name, representative, district..."
            className="w-full h-11 pl-10 pr-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
          />
        </div>

        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="h-11 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-semibold text-brand-black focus:outline-none focus:border-brand-red cursor-pointer"
        >
          <option value="">All Sourcing Cities</option>
          <option value="Riyadh">Riyadh (الرياض)</option>
          <option value="Dammam">Dammam (الدمام)</option>
        </select>
      </AdminCard>

      {/* Suppliers Table */}
      <AdminCard padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/80 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 sm:px-6">Physical Shop / Stall</th>
                <th className="py-3.5 px-4">Representative</th>
                <th className="py-3.5 px-4">Location (Pickup Address)</th>
                <th className="py-3.5 px-4">Direct Contact</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-brand-gray-400">
                    Loading suppliers...
                  </td>
                </tr>
              ) : suppliers?.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <AdminEmptyState
                      title="No supplier shops registered"
                      description="Register your first wholesale physical shop source in Riyadh or Dammam."
                      action={
                        <AdminButton variant="primary" size="sm" onClick={handleOpenAdd}>
                          Register Shop
                        </AdminButton>
                      }
                    />
                  </td>
                </tr>
              ) : (
                suppliers?.map((s) => (
                  <tr key={s.id} className="hover:bg-brand-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-brand-gray-100 text-brand-black flex items-center justify-center flex-shrink-0">
                          <Store className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-brand-black block">{s.shopName}</span>
                          {s.notes && (
                            <span className="text-[10px] text-brand-gray-400 line-clamp-1">
                              {s.notes}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-brand-gray-800">
                      {s.name}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-start gap-1.5 text-brand-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-brand-red flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-brand-black block">
                            {s.address.city} - {s.address.district}
                          </span>
                          <span className="text-[10px] text-brand-gray-500">
                            {s.address.streetDetails}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-brand-black">
                      {s.contact}
                    </td>
                    <td className="py-3.5 px-4">
                      <AdminBadge variant={s.status === 'ACTIVE' ? 'emerald' : 'gray'}>
                        {s.status}
                      </AdminBadge>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(s)}
                          title="Edit Shop Details"
                          className="p-1.5 rounded-lg text-brand-gray-500 hover:text-brand-black hover:bg-brand-gray-100 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(s.id, s.shopName)}
                          title="Delete Supplier"
                          className="p-1.5 rounded-lg text-brand-gray-400 hover:text-brand-red hover:bg-red-50 transition-colors"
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

      {/* Supplier Modal */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingSupplier ? 'Edit Supplier Shop' : 'Register Supplier Shop'}
        subtitle="Internal dropshipping physical source location for runner dispatch."
        maxWidth="xl"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <AdminInput
              label="Shop / Stall Title *"
              required
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="Al-Batha Wholesale Stall #12"
            />
            <AdminInput
              label="Contact Person Name *"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Abu Fahad"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <AdminInput
              label="Primary Mobile / WhatsApp *"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+966 50 123 4567"
              className="font-mono"
            />
            <AdminSelect
              label="City (Service Hub) *"
              value={city}
              onChange={(e) => setCity(e.target.value as any)}
            >
              <option value="Riyadh">Riyadh (الرياض)</option>
              <option value="Dammam">Dammam (الدمام)</option>
            </AdminSelect>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <AdminInput
              label="District / Area *"
              required
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Al Batha Commercial Area"
            />
            <AdminInput
              label="Street & Stall Details"
              value={streetDetails}
              onChange={(e) => setStreetDetails(e.target.value)}
              placeholder="Gate 2, Building 4, Shop 22"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-brand-black uppercase tracking-wider">
              Procurement Notes (Payment terms, pickup hours)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Cash on collection, STC Pay accepted, closed between Dhuhr and Asr..."
              className="w-full p-3 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
            />
          </div>

          <div className="pt-5 border-t border-brand-gray-200 flex items-center justify-end gap-3">
            <AdminButton
              type="button"
              variant="outline"
              size="md"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </AdminButton>
            <AdminButton
              type="submit"
              variant="primary"
              size="md"
              isLoading={saveMutation.isPending}
            >
              {editingSupplier ? 'Update Shop' : 'Register Shop'}
            </AdminButton>
          </div>
        </form>
      </AdminModal>
    </AdminLayout>
  );
}
