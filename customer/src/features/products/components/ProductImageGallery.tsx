import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ZoomIn } from 'lucide-react';
import { ProductImage } from '@saudi-ecommerce/shared';

interface ProductImageGalleryProps {
  images: ProductImage[];
  productTitle: string;
}

export function ProductImageGallery({ images, productTitle }: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  // Default fallback if images array is empty
  const galleryImages = images && images.length > 0
    ? images
    : [{ url: '/prod_charger.jpg', alt: productTitle }];

  const activeImage = galleryImages[selectedIndex] || galleryImages[0];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="product-gallery-container flex flex-col-reverse md:flex-row gap-4 items-start w-full">
      {/* 1. Vertical Thumbnail Strip (Desktop Left, Mobile Bottom) */}
      {galleryImages.length > 1 && (
        <div className="relative flex md:flex-col items-center gap-2.5 w-full md:w-20 overflow-x-auto md:overflow-y-auto no-scrollbar py-1">
          {/* Scroll Up arrow for vertical list on desktop if > 4 items */}
          {galleryImages.length > 4 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous thumbnail"
              className="hidden md:flex items-center justify-center w-full py-1 text-brand-gray-400 hover:text-brand-red transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}

          {galleryImages.map((img, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Select image ${idx + 1}`}
                className={`relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-brand-gray-50 border-2 transition-all p-1.5 flex items-center justify-center ${
                  isSelected
                    ? 'border-brand-red shadow-sm ring-1 ring-brand-red/30'
                    : 'border-brand-gray-200 hover:border-brand-gray-300 opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.alt || `${productTitle} - thumbnail ${idx + 1}`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/cat_wearables.jpg';
                  }}
                  loading="lazy"
                />
              </button>
            );
          })}

          {/* Scroll Down arrow for vertical list on desktop */}
          {galleryImages.length > 4 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next thumbnail"
              className="hidden md:flex items-center justify-center w-full py-1 text-brand-gray-400 hover:text-brand-red transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* 2. Primary Showcase Large Image */}
      <div className="relative flex-1 w-full bg-brand-gray-50/70 border border-brand-gray-200 rounded-2xl md:rounded-3xl overflow-hidden flex items-center justify-center p-6 sm:p-10 min-h-[380px] sm:min-h-[500px]">
        <div
          className="relative w-full h-[360px] sm:h-[460px] flex items-center justify-center cursor-crosshair overflow-hidden"
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
        >
          <img
            src={activeImage.url}
            alt={activeImage.alt || productTitle}
            className={`w-full h-full object-contain transition-transform duration-200 select-none ${
              isZoomed ? 'scale-150' : 'scale-100'
            }`}
            style={
              isZoomed
                ? {
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  }
                : undefined
            }
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/cat_wearables.jpg';
            }}
          />

          {/* Subtle Zoom Hint Icon badge in bottom corner */}
          <div className="absolute bottom-3 right-3 rtl:right-auto rtl:left-3 bg-white/90 backdrop-blur-sm border border-brand-gray-200 rounded-full p-2 text-brand-gray-600 shadow-sm pointer-events-none">
            <ZoomIn className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
