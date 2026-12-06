import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Package,
  Plus,
  Search,
  Edit2,
  Trash2,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminButton } from '../../components/ui/Button';
import { AdminCard } from '../../components/ui/Card';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminInput } from '../../components/ui/Input';
import { AdminSelect } from '../../components/ui/Select';
import { AdminModal } from '../../components/feedback/Modal';
import { AdminEmptyState } from '../../components/feedback/EmptyState';
import { ProductImageUploader } from '../../components/products/ProductImageUploader';
import { adminService } from '../../services/adminService';
import { ProductDetailItem, ProductImage } from '../../types';

export default function ProductsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<ProductDetailItem> | null>(null);

  // Form states
  const [titleEn, setTitleEn] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descAr, setDescAr] = useState('');
  const [sku, setSku] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [categoryId, setCategoryId] = useState('cat-gadgets');
  const [stockQuantity, setStockQuantity] = useState('25');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [promoActive, setPromoActive] = useState(true);
  const [promoStartsAt, setPromoStartsAt] = useState('');
  const [promoEndsAt, setPromoEndsAt] = useState('');
  const [isFeaturedOffer, setIsFeaturedOffer] = useState(false);
  const [images, setImages] = useState<ProductImage[]>([
    { url: '/cat_smart.jpg', isPrimary: true, alt: 'Default Product Image' },
  ]);
  const [isImageUploading, setIsImageUploading] = useState(false);

  // Fetch products
  const { data: products, isLoading } = useQuery({
    queryKey: ['admin-products', selectedCategory, search],
    queryFn: () => adminService.getProducts({ category: selectedCategory, search }),
  });

  // Fetch categories for dropdown
  const { data: categories } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: () => adminService.getCategories(),
  });

  // Create or Update mutation
  const saveMutation = useMutation({
    mutationFn: async () => {
      const selectedCatObj = categories?.find((c) => c.id === categoryId) || {
        id: categoryId,
        name: { en: 'Gadgets', ar: 'الأجهزة الذكية' },
        slug: 'gadgets',
      };

      const payload: Partial<ProductDetailItem> = {
        title: { en: titleEn, ar: titleAr },
        description: { en: descEn, ar: descAr },
        sku,
        sellingPrice: Number(sellingPrice),
        compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
        images: images.length > 0 ? images : [{ url: '/cat_smart.jpg', isPrimary: true, alt: titleEn }],
        category: {
          id: selectedCatObj.id,
          name: selectedCatObj.name,
          slug: selectedCatObj.slug,
        },
        inventory: {
          inStock: Number(stockQuantity) > 0,
          quantityEstimated: Number(stockQuantity),
          badge: isNewArrival ? 'New Arrival' : isFeatured ? 'Sale' : 'In Stock',
        },
        serviceableCities: ['Riyadh', 'Dammam'],
        isActive: true,
        promotion: {
          isActive: promoActive,
          startsAt: promoStartsAt || undefined,
          endsAt: promoEndsAt || undefined,
          isFeaturedOffer,
        },
      };

      (payload as any).isFeatured = isFeatured;
      (payload as any).isNewArrival = isNewArrival;

      if (editingProduct?.id) {
        return adminService.updateProduct(editingProduct.id, payload);
      } else {
        return adminService.createProduct(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard-analytics'] });
      setModalOpen(false);
      resetForm();
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard-analytics'] });
    },
  });

  const resetForm = () => {
    setEditingProduct(null);
    setTitleEn('');
    setTitleAr('');
    setDescEn('');
    setDescAr('');
    setSku('');
    setSellingPrice('');
    setCompareAtPrice('');
    setStockQuantity('25');
    setIsFeatured(false);
    setIsNewArrival(true);
    setPromoActive(true);
    setPromoStartsAt('');
    setPromoEndsAt('');
    setIsFeaturedOffer(false);
    setImages([{ url: '/cat_smart.jpg', isPrimary: true, alt: 'Default Product Image' }]);
    setIsImageUploading(false);
  };

  const handleOpenAdd = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleOpenEdit = (p: ProductDetailItem) => {
    setEditingProduct(p);
    setTitleEn(p.title.en);
    setTitleAr(p.title.ar);
    setDescEn(p.description.en);
    setDescAr(p.description.ar);
    setSku(p.sku || '');
    setSellingPrice(p.sellingPrice.toString());
    setCompareAtPrice(p.compareAtPrice ? p.compareAtPrice.toString() : '');
    setCategoryId(p.category.id);
    setStockQuantity((p.inventory.quantityEstimated || 0).toString());
    setIsFeatured(Boolean((p as any).isFeatured || p.inventory.badge === 'Sale'));
    setIsNewArrival(Boolean((p as any).isNewArrival || p.inventory.badge === 'New Arrival'));
    setPromoActive(p.promotion?.isActive !== false);
    setPromoStartsAt(p.promotion?.startsAt ? p.promotion.startsAt.slice(0, 10) : '');
    setPromoEndsAt(p.promotion?.endsAt ? p.promotion.endsAt.slice(0, 10) : '');
    setIsFeaturedOffer(Boolean(p.promotion?.isFeaturedOffer));
    setImages(
      p.images && p.images.length > 0
        ? p.images
        : [{ url: '/cat_smart.jpg', isPrimary: true, alt: p.title.en }]
    );
    setIsImageUploading(false);
    setModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete product "${name}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <AdminLayout
      title="Product Catalog Management"
      subtitle="Manage items, physical shop sources, pricing in SAR, inventory stock, and homepage showcase tags."
      breadcrumbs={[{ label: 'Admin' }, { label: 'Products' }]}
      actions={
        <AdminButton variant="primary" size="md" onClick={handleOpenAdd}>
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </AdminButton>
      }
    >
      {/* Filters Strip */}
      <AdminCard padding="sm" className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-brand-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by title, SKU..."
            className="w-full h-11 pl-10 pr-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-11 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs font-semibold text-brand-black focus:outline-none focus:border-brand-red transition-all cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name.en} ({cat.name.ar})
              </option>
            ))}
          </select>
        </div>
      </AdminCard>

      {/* Products Table */}
      <AdminCard padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-gray-50/80 border-b border-brand-gray-200 text-brand-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 sm:px-6">Product</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price (SAR)</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Showcase Tags</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-brand-gray-400">
                    Loading products...
                  </td>
                </tr>
              ) : products?.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <AdminEmptyState
                      title="No products found"
                      description="Try adjusting your search criteria or add a new product."
                      action={
                        <AdminButton variant="primary" size="sm" onClick={handleOpenAdd}>
                          Add Product
                        </AdminButton>
                      }
                    />
                  </td>
                </tr>
              ) : (
                products?.map((p) => {
                  const isLowStock = (p.inventory.quantityEstimated ?? 0) <= 15;
                  return (
                    <tr key={p.id} className="hover:bg-brand-gray-50/60 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-brand-gray-50 border border-brand-gray-200 p-1 flex items-center justify-center flex-shrink-0 overflow-hidden">
                            <img
                              src={p.images[0]?.url || '/prod_charger.jpg'}
                              alt={p.title.en}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/cat_smart.jpg';
                              }}
                            />
                          </div>
                          <div>
                            <span className="font-bold text-brand-black block text-xs hover:text-brand-red transition-colors">
                              {p.title.en}
                            </span>
                            <span className="text-[11px] text-brand-gray-500 font-arabic">
                              {p.title.ar}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] font-bold text-brand-gray-700">
                        {p.sku || '—'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-[11px] font-bold bg-brand-gray-100 text-brand-gray-800 px-2.5 py-0.5 rounded-full border border-brand-gray-200">
                          {p.category.name.en}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-brand-black">
                        SAR {p.sellingPrice.toFixed(2)}
                        {p.compareAtPrice && (
                          <span className="text-[10px] text-brand-gray-400 line-through block font-normal">
                            SAR {p.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <AdminBadge
                          variant={
                            p.inventory.inStock && !isLowStock
                              ? 'emerald'
                              : isLowStock
                              ? 'amber'
                              : 'red'
                          }
                        >
                          {p.inventory.inStock
                            ? `${p.inventory.quantityEstimated ?? 0} in stock`
                            : 'Out of stock'}
                        </AdminBadge>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {p.inventory.badge && (
                            <AdminBadge variant="red">
                              {p.inventory.badge}
                            </AdminBadge>
                          )}
                          {(p as any).isFeatured && (
                            <AdminBadge variant="black">
                              Featured
                            </AdminBadge>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(p)}
                            title="Edit Product"
                            className="p-1.5 rounded-lg text-brand-gray-500 hover:text-brand-black hover:bg-brand-gray-100 transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(p.id, p.title.en)}
                            title="Delete Product"
                            className="p-1.5 rounded-lg text-brand-gray-400 hover:text-brand-red hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {/* Product Add/Edit Modal */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Saudi Store Product'}
        subtitle="Products added here immediately reflect on the customer storefront and homepage."
        maxWidth="2xl"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-4"
        >
          {/* English & Arabic Titles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminInput
              label="Product Title (English) *"
              required
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder="e.g. Wireless Smart Speaker"
            />
            <AdminInput
              label="Product Title (Arabic) *"
              required
              dir="rtl"
              value={titleAr}
              onChange={(e) => setTitleAr(e.target.value)}
              placeholder="مثال: مكبر صوت لاسلكي ذكي"
              className="font-arabic"
            />
          </div>

          {/* SKU & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminInput
              label="SKU"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="TECH-SPK-007"
            />
            <AdminSelect
              label="Category *"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name.en} ({cat.name.ar})
                </option>
              ))}
            </AdminSelect>
          </div>

          {/* Selling Price & Compare Price */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminInput
              label="Selling Price (SAR) *"
              type="number"
              step="0.01"
              required
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              placeholder="199.99"
              className="font-bold text-brand-black"
            />
            <AdminInput
              label="Compare At Price (SAR)"
              type="number"
              step="0.01"
              value={compareAtPrice}
              onChange={(e) => setCompareAtPrice(e.target.value)}
              placeholder="249.99"
            />
            <AdminInput
              label="Initial Stock Units"
              type="number"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
              placeholder="30"
            />
          </div>

          {/* Product Image Uploader */}
          <ProductImageUploader
            images={images}
            onChange={(newImages) => setImages(newImages)}
            maxImages={8}
            onUploadStateChange={(isUploading) => setIsImageUploading(isUploading)}
          />

          {/* Descriptions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider">
                Description (English)
              </label>
              <textarea
                rows={3}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                placeholder="Enter customer-facing product summary..."
                className="w-full p-3 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider">
                Description (Arabic)
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={descAr}
                onChange={(e) => setDescAr(e.target.value)}
                placeholder="أدخل وصف المنتج..."
                className="w-full p-3 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white transition-all font-arabic"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="pt-2 flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-brand-black">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
                className="rounded text-brand-red focus:ring-brand-red"
              />
              <span>Mark as New Arrival (Homepage Showcase)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-brand-black">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded text-brand-red focus:ring-brand-red"
              />
              <span>Mark as Featured Product</span>
            </label>
          </div>

          {/* Promotion & Deals Controls */}
          <div className="p-4 rounded-2xl bg-brand-gray-50 border border-brand-gray-200 space-y-3">
            <div className="text-xs font-extrabold text-brand-black uppercase tracking-wider">
              Promotion &amp; Deals Settings
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-brand-black">
                <input
                  type="checkbox"
                  checked={promoActive}
                  onChange={(e) => setPromoActive(e.target.checked)}
                  className="rounded text-brand-red focus:ring-brand-red"
                />
                <span>Enable Promotion (when Compare At Price &gt; Selling Price)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-brand-black">
                <input
                  type="checkbox"
                  checked={isFeaturedOffer}
                  onChange={(e) => setIsFeaturedOffer(e.target.checked)}
                  className="rounded text-brand-red focus:ring-brand-red"
                />
                <span>Featured Offer on Deals Page</span>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-brand-gray-600 mb-1">
                  Promotion Start Date (Optional)
                </label>
                <input
                  type="date"
                  value={promoStartsAt}
                  onChange={(e) => setPromoStartsAt(e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-brand-gray-300 rounded-xl text-xs focus:outline-none focus:border-brand-red"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-brand-gray-600 mb-1">
                  Promotion End Date (Optional)
                </label>
                <input
                  type="date"
                  value={promoEndsAt}
                  onChange={(e) => setPromoEndsAt(e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-brand-gray-300 rounded-xl text-xs focus:outline-none focus:border-brand-red"
                />
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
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
              disabled={isImageUploading}
              isLoading={saveMutation.isPending || isImageUploading}
            >
              {isImageUploading
                ? 'Uploading Images...'
                : editingProduct
                ? 'Update Product'
                : 'Create Product'}
            </AdminButton>
          </div>
        </form>
      </AdminModal>
    </AdminLayout>
  );
}
