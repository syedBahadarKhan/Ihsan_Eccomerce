import React, { useState, useRef, ChangeEvent, DragEvent } from 'react';
import {
  UploadCloud,
  X,
  Star,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  RefreshCw,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { ProductImage } from '../../types';

export interface ImageUploadItem {
  id: string;
  url: string;
  publicId?: string;
  isPrimary: boolean;
  alt?: string;
  isUploading?: boolean;
  error?: string;
}

interface ProductImageUploaderProps {
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
  maxImages?: number;
  onUploadStateChange?: (isUploading: boolean) => void;
}

const SUPPORTED_FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const MAX_FILE_SIZE_MB = 5;

export const ProductImageUploader: React.FC<ProductImageUploaderProps> = ({
  images,
  onChange,
  maxImages = 8,
  onUploadStateChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const [items, setItems] = useState<ImageUploadItem[]>(() => {
    return images.map((img, idx) => ({
      id: img.publicId || `img-${idx}-${Date.now()}`,
      url: img.url,
      publicId: img.publicId,
      isPrimary: Boolean(img.isPrimary || idx === 0),
      alt: img.alt || '',
    }));
  });

  const [isDragging, setIsDragging] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [replacingIndex, setReplacingIndex] = useState<number | null>(null);

  // Sync back to parent form whenever items change
  const syncToParent = (updatedItems: ImageUploadItem[]) => {
    setItems(updatedItems);
    const validImages: ProductImage[] = updatedItems
      .filter((item) => !item.isUploading && !item.error && item.url)
      .map((item, index) => ({
        url: item.url,
        publicId: item.publicId,
        isPrimary: item.isPrimary,
        alt: item.alt,
      }));

    // Ensure at least one image is marked as primary if we have images
    if (validImages.length > 0 && !validImages.some((img) => img.isPrimary)) {
      validImages[0].isPrimary = true;
    }

    onChange(validImages);
  };

  const processAndUploadFiles = async (fileList: FileList | File[]) => {
    setGlobalError(null);
    const files = Array.from(fileList);

    if (files.length === 0) return;

    if (items.length + files.length > maxImages) {
      setGlobalError(`You can upload a maximum of ${maxImages} images per product.`);
      return;
    }

    // Validate types and sizes
    const validFiles: File[] = [];
    for (const file of files) {
      if (!SUPPORTED_FORMATS.includes(file.type)) {
        setGlobalError(`'${file.name}' has an unsupported format. Use JPG, PNG, or WEBP.`);
        return;
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setGlobalError(`'${file.name}' exceeds the maximum allowed size of ${MAX_FILE_SIZE_MB}MB.`);
        return;
      }
      validFiles.push(file);
    }

    onUploadStateChange?.(true);
    setUploadProgress(10);

    // Create temporary optimistic items for instant preview
    const tempItems: ImageUploadItem[] = validFiles.map((file, idx) => ({
      id: `temp-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      isPrimary: items.length === 0 && idx === 0,
      isUploading: true,
    }));

    const currentItemsWithTemp = [...items, ...tempItems];
    setItems(currentItemsWithTemp);

    try {
      const uploadResults = await adminService.uploadMultipleImages(validFiles, (percent) => {
        setUploadProgress(percent);
      });

      // Replace temporary items with confirmed Cloudinary data
      const updated = currentItemsWithTemp.map((item) => {
        const foundUploadedIdx = tempItems.findIndex((t) => t.id === item.id);
        if (foundUploadedIdx !== -1 && uploadResults[foundUploadedIdx]) {
          const res = uploadResults[foundUploadedIdx];
          return {
            id: res.publicId || item.id,
            url: res.url,
            publicId: res.publicId,
            isPrimary: item.isPrimary,
            isUploading: false,
          };
        }
        return item;
      });

      syncToParent(updated);
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || err.message || 'Image upload failed.';
      setGlobalError(msg);
      // Remove temp uploading items on failure
      const reverted = currentItemsWithTemp.filter((it) => !it.isUploading);
      syncToParent(reverted);
    } finally {
      onUploadStateChange?.(false);
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      processAndUploadFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processAndUploadFiles(e.target.files);
    }
  };

  const setPrimary = (index: number) => {
    const updated = items.map((it, idx) => ({
      ...it,
      isPrimary: idx === index,
    }));
    syncToParent(updated);
  };

  const removeItem = async (index: number) => {
    const target = items[index];
    const updated = items.filter((_, idx) => idx !== index);

    // If removed item was primary, assign first remaining item as primary
    if (target.isPrimary && updated.length > 0) {
      updated[0].isPrimary = true;
    }

    syncToParent(updated);

    // If item had a publicId, delete asynchronously in background
    if (target.publicId && !target.publicId.startsWith('local_')) {
      try {
        await adminService.deleteUploadedImage(target.publicId);
      } catch (e) {
        console.warn('Failed to delete image on Cloudinary:', e);
      }
    }
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length) return;
    const updated = [...items];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);

    // Ensure first item remains primary if none specified
    if (!updated.some((it) => it.isPrimary)) {
      updated[0].isPrimary = true;
    }
    syncToParent(updated);
  };

  const triggerReplace = (index: number) => {
    setReplacingIndex(index);
    replaceInputRef.current?.click();
  };

  const handleReplaceFile = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || replacingIndex === null) return;
    const file = e.target.files[0];

    if (!SUPPORTED_FORMATS.includes(file.type)) {
      setGlobalError('Unsupported image format. Please select JPG, PNG, or WEBP.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setGlobalError(`Image exceeds maximum allowed size of ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    onUploadStateChange?.(true);
    const prevItem = items[replacingIndex];

    // Show temporary preview while uploading
    const updatedWithTemp = [...items];
    updatedWithTemp[replacingIndex] = {
      ...prevItem,
      url: URL.createObjectURL(file),
      isUploading: true,
    };
    setItems(updatedWithTemp);

    try {
      const res = await adminService.uploadSingleImage(file);
      const finalized = [...items];
      finalized[replacingIndex] = {
        ...prevItem,
        id: res.publicId,
        url: res.url,
        publicId: res.publicId,
        isUploading: false,
      };
      syncToParent(finalized);

      // Clean up previous Cloudinary asset if existed
      if (prevItem.publicId && !prevItem.publicId.startsWith('local_')) {
        adminService.deleteUploadedImage(prevItem.publicId).catch(() => {});
      }
    } catch (err: any) {
      setGlobalError('Failed to replace image.');
      setItems(items);
    } finally {
      onUploadStateChange?.(false);
      setReplacingIndex(null);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-xs font-bold text-brand-black uppercase tracking-wider">
            Product Images & Gallery *
          </label>
          <span className="text-[11px] text-brand-gray-500 font-medium">
            Upload from device or drag & drop. First/Starred image serves as the primary card cover.
          </span>
        </div>
        <span className="text-[11px] font-mono font-bold text-brand-gray-400">
          {items.length}/{maxImages} Images
        </span>
      </div>

      {globalError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-semibold text-brand-red animate-fadeIn">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{globalError}</span>
        </div>
      )}

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleFileInputChange}
        className="hidden"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleReplaceFile}
        className="hidden"
      />

      {/* Upload Dropzone */}
      {items.length < maxImages && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 select-none ${
            isDragging
              ? 'border-brand-red bg-brand-red-light scale-[0.99]'
              : 'border-brand-gray-300 bg-brand-gray-50 hover:border-brand-red hover:bg-white'
          }`}
        >
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-white border border-brand-gray-200 shadow-subtle flex items-center justify-center text-brand-red">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-black">
                <span className="text-brand-red underline">Click to upload</span> or drag and drop
                images here
              </p>
              <p className="text-[11px] text-brand-gray-400 mt-0.5">
                Supports JPG, PNG, WEBP (Max 5MB per file, up to {maxImages} images)
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upload Progress Bar */}
      {uploadProgress !== null && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-brand-gray-600">
            <span>Uploading to Cloudinary...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="w-full h-1.5 bg-brand-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-red transition-all duration-300 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Image Previews Grid */}
      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`group relative rounded-2xl border overflow-hidden bg-white shadow-subtle transition-all duration-200 flex flex-col justify-between ${
                item.isPrimary
                  ? 'border-brand-red ring-2 ring-brand-red/20'
                  : 'border-brand-gray-200 hover:border-brand-gray-400'
              }`}
            >
              {/* Primary Badge */}
              <div className="absolute top-2 left-2 z-10">
                {item.isPrimary ? (
                  <span className="inline-flex items-center gap-1 bg-brand-red text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full shadow-sm">
                    <Star className="w-3 h-3 fill-current" /> Primary
                  </span>
                ) : (
                  <button
                    type="button"
                    title="Set as Primary Image"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPrimary(index);
                    }}
                    className="opacity-0 group-hover:opacity-100 bg-brand-black/70 hover:bg-brand-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full transition-opacity shadow-sm flex items-center gap-1"
                  >
                    <Star className="w-3 h-3" /> Set Primary
                  </button>
                )}
              </div>

              {/* Delete Button */}
              <button
                type="button"
                title="Remove Image"
                onClick={(e) => {
                  e.stopPropagation();
                  removeItem(index);
                }}
                className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-brand-black/60 hover:bg-brand-red text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Image Preview Box */}
              <div className="relative aspect-square w-full bg-brand-gray-50 flex items-center justify-center p-2">
                <img
                  src={item.url}
                  alt={item.alt || `Product image ${index + 1}`}
                  className="w-full h-full object-contain select-none"
                />

                {item.isUploading && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center gap-1.5 z-20">
                    <Loader2 className="w-6 h-6 text-brand-red animate-spin" />
                    <span className="text-[10px] font-bold text-brand-gray-600">Uploading...</span>
                  </div>
                )}
              </div>

              {/* Action Controls Toolbar */}
              <div className="p-2 bg-brand-gray-50/80 border-t border-brand-gray-100 flex items-center justify-between text-[11px]">
                <button
                  type="button"
                  title="Replace with another file"
                  onClick={() => triggerReplace(index)}
                  className="inline-flex items-center gap-1 text-brand-gray-600 hover:text-brand-black font-semibold"
                >
                  <RefreshCw className="w-3 h-3" /> Replace
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title="Move left"
                    disabled={index === 0}
                    onClick={() => moveItem(index, index - 1)}
                    className="p-1 text-brand-gray-500 hover:text-brand-black disabled:opacity-20"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Move right"
                    disabled={index === items.length - 1}
                    onClick={() => moveItem(index, index + 1)}
                    className="p-1 text-brand-gray-500 hover:text-brand-black disabled:opacity-20"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
