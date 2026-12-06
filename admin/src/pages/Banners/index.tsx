import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, ExternalLink, Eye, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminCard } from '../../components/ui/Card';
import { AdminButton } from '../../components/ui/Button';
import { AdminInput } from '../../components/ui/Input';
import { AdminBadge } from '../../components/ui/Badge';
import { AdminModal } from '../../components/feedback/Modal';
import { AdminEmptyState } from '../../components/feedback/EmptyState';

interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  link: string;
  imageUrl: string;
  placement: string;
  isActive: boolean;
}

const INITIAL_BANNERS: BannerItem[] = [
  {
    id: 'b1',
    title: 'Top Tier Gaming Laptops & GPUs',
    subtitle: 'Direct delivery in Riyadh & Dammam from trusted tech vendors.',
    link: '/products?category=laptops',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60',
    placement: 'Hero Main',
    isActive: true,
  },
  {
    id: 'b2',
    title: 'Smart Home & Audio Gear',
    subtitle: 'Mada, Apple Pay and COD supported.',
    link: '/products?category=audio',
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=60',
    placement: 'Secondary Carousel',
    isActive: true,
  },
];

export default function BannersPage() {
  const [banners, setBanners] = useState<BannerItem[]>(INITIAL_BANNERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [link, setLink] = useState('');

  const handleCreateBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;

    const newBanner: BannerItem = {
      id: Date.now().toString(),
      title,
      subtitle,
      link: link || '/products',
      imageUrl,
      placement: 'Hero Main',
      isActive: true,
    };

    setBanners([newBanner, ...banners]);
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setLink('');
    setIsModalOpen(false);
  };

  const toggleBannerStatus = (id: string) => {
    setBanners(
      banners.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const deleteBanner = (id: string) => {
    setBanners(banners.filter((b) => b.id !== id));
  };

  return (
    <AdminLayout
      title="Store Banners & Hero Showcase"
      subtitle="Control homepage banners and promotional graphic campaigns across the customer site."
      actions={
        <AdminButton
          icon={<Plus className="w-4 h-4" />}
          variant="primary"
          onClick={() => setIsModalOpen(true)}
        >
          Add New Banner
        </AdminButton>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.length === 0 ? (
          <div className="col-span-2 py-10">
            <AdminEmptyState
              icon={ImageIcon}
              title="No Active Banners"
              description="Add homepage promotional banners to engage Saudi shoppers."
            />
          </div>
        ) : (
          banners.map((banner) => (
            <AdminCard key={banner.id} className="p-0 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full bg-brand-gray-100 overflow-hidden">
                  <img
                    src={banner.imageUrl}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <AdminBadge variant={banner.isActive ? 'emerald' : 'gray'} size="sm">
                      {banner.isActive ? 'PUBLISHED' : 'PAUSED'}
                    </AdminBadge>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-brand-black/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[10px] font-bold">
                    {banner.placement}
                  </div>
                </div>

                <div className="p-5 space-y-1.5">
                  <h3 className="text-sm font-extrabold text-brand-black">
                    {banner.title}
                  </h3>
                  <p className="text-xs text-brand-gray-500 font-medium">
                    {banner.subtitle}
                  </p>
                  <div className="pt-2 text-[11px] text-brand-gray-400 font-mono">
                    Target: <span className="text-brand-red font-bold">{banner.link}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-brand-gray-50 border-t border-brand-gray-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => toggleBannerStatus(banner.id)}
                  className="font-bold text-brand-black hover:text-brand-red transition-colors"
                >
                  {banner.isActive ? 'Pause Banner' : 'Publish Banner'}
                </button>

                <button
                  type="button"
                  onClick={() => deleteBanner(banner.id)}
                  className="text-brand-gray-400 hover:text-brand-red transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </AdminCard>
          ))
        )}
      </div>

      {/* Add Banner Modal */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Promotional Banner"
      >
        <form onSubmit={handleCreateBanner} className="space-y-4">
          <AdminInput
            label="Banner Title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Next-Gen Gaming Deals"
          />

          <AdminInput
            label="Subtitle / Supporting Text"
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="e.g. Up to 30% discount on graphic cards"
          />

          <AdminInput
            label="Image URL"
            type="url"
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://..."
          />

          <AdminInput
            label="Target Link (Path or URL)"
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="/products"
          />

          <div className="flex justify-end gap-2.5 pt-4 border-t border-brand-gray-100">
            <AdminButton variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton variant="primary" type="submit">
              Save Banner
            </AdminButton>
          </div>
        </form>
      </AdminModal>
    </AdminLayout>
  );
}
