import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import {
  searchService,
  ProductRequestReceipt,
} from '../../features/search/services/searchService';

interface ProductRequestModalProps {
  isOpen: boolean;
  initialQuery: string;
  onClose: () => void;
}

export function ProductRequestModal({
  isOpen,
  initialQuery,
  onClose,
}: ProductRequestModalProps) {
  const { t } = useTranslation();

  const [productName, setProductName] = useState(initialQuery);
  const [productDescription, setProductDescription] = useState('');
  const [preferredBrand, setPreferredBrand] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+966 ');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ProductRequestReceipt | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProductName(initialQuery);
      setErrorMsg(null);
      setReceipt(null);
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await searchService.submitProductRequest({
        productName,
        productDescription: productDescription || undefined,
        preferredBrand: preferredBrand || undefined,
        customerName,
        customerEmail,
        customerPhone,
        notes: notes || undefined,
        searchQuery: initialQuery || undefined,
      });
      setReceipt(res);
    } catch (err: any) {
      const message =
        err.response?.data?.error?.message ||
        'Unable to submit your request. Please check your details and try again.';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-white border border-brand-gray-200 rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 rtl:right-auto rtl:left-5 p-1.5 rounded-lg text-brand-gray-400 hover:text-brand-black hover:bg-brand-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {receipt ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-xl font-extrabold text-brand-black">
              {t('search.successTitle')}
            </h3>
            <p className="text-sm text-brand-gray-600 leading-relaxed">
              {t('search.successDesc')}
            </p>
            <div className="inline-block bg-brand-gray-50 border border-brand-gray-200 rounded-xl px-4 py-2.5 text-xs">
              <span className="text-brand-gray-500 block">{t('search.requestRef')}</span>
              <span className="font-mono font-extrabold text-brand-black text-sm">
                {receipt.requestNumber}
              </span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full h-11 rounded-xl bg-brand-black hover:bg-brand-red text-white text-sm font-bold transition-colors"
              >
                {t('search.done')}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-5 pr-8 rtl:pr-0 rtl:pl-8">
              <h3 className="text-xl font-extrabold text-brand-black">
                {t('search.modalTitle')}
              </h3>
              <p className="text-xs text-brand-gray-500 mt-1 leading-relaxed">
                {t('search.modalSubtitle')}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-brand-red font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-brand-black mb-1">
                  {t('search.productNameLabel')} *
                </label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full h-10 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-brand-black mb-1">
                    {t('search.preferredBrandLabel')}
                  </label>
                  <input
                    type="text"
                    value={preferredBrand}
                    onChange={(e) => setPreferredBrand(e.target.value)}
                    placeholder={t('search.preferredBrandPlaceholder')}
                    className="w-full h-10 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-black mb-1">
                    {t('search.customerNameLabel')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-10 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-brand-black mb-1">
                    {t('search.emailLabel')} *
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-10 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-black mb-1">
                    {t('search.phoneLabel')} *
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="w-full h-10 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-black mb-1">
                  {t('search.productDescLabel')}
                </label>
                <textarea
                  rows={2}
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  placeholder={t('search.productDescPlaceholder')}
                  className="w-full p-3 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-black mb-1">
                  {t('search.notesLabel')}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t('search.notesPlaceholder')}
                  className="w-full h-10 px-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black focus:outline-none focus:border-brand-red focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 mt-2"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting ? t('search.submittingRequest') : t('search.submitRequest')}
                </span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
