import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Plus,
  Edit2,
  Trash2,
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminButton } from '../../components/ui/Button';
import { AdminCard } from '../../components/ui/Card';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminInput } from '../../components/ui/Input';
import { AdminModal } from '../../components/feedback/Modal';
import { AdminEmptyState } from '../../components/feedback/EmptyState';
import { adminService } from '../../services/adminService';
import { CategoryItem } from '../../types';

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Partial<CategoryItem> | null>(null);

  const [nameEn, setNameEn] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [slug, setSlug] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descAr, setDescAr] = useState('');
  const [image, setImage] = useState('/cat_smart.jpg');
  const [displayOrder, setDisplayOrder] = useState('1');
  const [isActive, setIsActive] = useState(true);

  const { data: categories, isLoading } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: () => adminService.getCategories(),
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload: Partial<CategoryItem> = {
        name: { en: nameEn, ar: nameAr },
        slug: slug.toLowerCase(),
        description: { en: descEn, ar: descAr },
        image,
        displayOrder: Number(displayOrder),
        isActive,
      };

      if (editingCategory?.id) {
        return adminService.updateCategory(editingCategory.id, payload);
      } else {
        return adminService.createCategory(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      setModalOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
    },
  });

  const resetForm = () => {
    setEditingCategory(null);
    setNameEn('');
    setNameAr('');
    setSlug('');
    setDescEn('');
    setDescAr('');
    setImage('/cat_smart.jpg');
    setDisplayOrder((categories ? categories.length + 1 : 1).toString());
    setIsActive(true);
  };

  const handleOpenAdd = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleOpenEdit = (c: CategoryItem) => {
    setEditingCategory(c);
    setNameEn(c.name.en);
    setNameAr(c.name.ar);
    setSlug(c.slug);
    setDescEn(c.description?.en || '');
    setDescAr(c.description?.ar || '');
    setImage(c.image);
    setDisplayOrder(c.displayOrder.toString());
    setIsActive(c.isActive);
    setModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete category "${name}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <AdminLayout
      title="Store Category Management"
      subtitle="Organize product categories across Arabic and English storefront navigations."
      breadcrumbs={[{ label: 'Admin' }, { label: 'Categories' }]}
      actions={
        <AdminButton variant="primary" size="md" onClick={handleOpenAdd}>
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </AdminButton>
      }
    >
      <AdminCard padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/80 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 sm:px-6">Category</th>
                <th className="py-3.5 px-4">Slug</th>
                <th className="py-3.5 px-4">Display Order</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-brand-gray-400">
                    Loading categories...
                  </td>
                </tr>
              ) : categories?.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <AdminEmptyState
                      title="No categories defined"
                      description="Create your first category to organize products."
                      action={
                        <AdminButton variant="primary" size="sm" onClick={handleOpenAdd}>
                          Add Category
                        </AdminButton>
                      }
                    />
                  </td>
                </tr>
              ) : (
                categories?.map((cat) => (
                  <tr key={cat.id} className="hover:bg-brand-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-brand-gray-100 border border-brand-gray-200 overflow-hidden flex-shrink-0">
                          <img
                            src={cat.image}
                            alt={cat.name.en}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/cat_smart.jpg';
                            }}
                          />
                        </div>
                        <div>
                          <span className="font-bold text-brand-black block text-xs">
                            {cat.name.en}
                          </span>
                          <span className="text-[11px] text-brand-gray-500 font-arabic">
                            {cat.name.ar}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] font-bold text-brand-gray-600">
                      /{cat.slug}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-brand-black">
                      #{cat.displayOrder}
                    </td>
                    <td className="py-3.5 px-4">
                      <AdminBadge variant={cat.isActive ? 'emerald' : 'gray'}>
                        {cat.isActive ? 'Active' : 'Inactive'}
                      </AdminBadge>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(cat)}
                          title="Edit Category"
                          className="p-1.5 rounded-lg text-brand-gray-500 hover:text-brand-black hover:bg-brand-gray-100 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(cat.id, cat.name.en)}
                          title="Delete Category"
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

      {/* Modal */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Create New Category'}
        subtitle="Manage category titles in English and Arabic for customer navigation."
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
              label="English Name *"
              required
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
              placeholder="Smart Home"
            />
            <AdminInput
              label="Arabic Name *"
              required
              dir="rtl"
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
              placeholder="المنزل الذكي"
              className="font-arabic"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <AdminInput
              label="Slug URL *"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="smarthome"
              className="font-mono"
            />
            <AdminInput
              label="Display Order"
              type="number"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
            />
          </div>

          <AdminInput
            label="Cover Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="/cat_smart.jpg"
          />

          <div className="pt-2 flex items-center gap-2">
            <input
              type="checkbox"
              id="activeCat"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded text-brand-red focus:ring-brand-red"
            />
            <label htmlFor="activeCat" className="text-xs font-bold text-brand-black cursor-pointer">
              Category is Active on Storefront
            </label>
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
              {editingCategory ? 'Update' : 'Create'}
            </AdminButton>
          </div>
        </form>
      </AdminModal>
    </AdminLayout>
  );
}
