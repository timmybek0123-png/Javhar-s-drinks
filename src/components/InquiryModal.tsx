import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Phone, Plus, Send, ShieldCheck, Store, Truck, X } from 'lucide-react';
import {
  formatUzs,
  FREE_DELIVERY_THRESHOLD,
  PHONE_TEL,
  STANDARD_DELIVERY_FEE,
  UI_COPY,
} from '../data/catalog';
import type { Language, ProductItem, SubmittedInquiry } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface InquiryModalProps {
  product: ProductItem | null;
  lang: Language;
  onClose: () => void;
  onSubmitted: (inquiry: SubmittedInquiry) => void;
}

export function InquiryModal({ product, lang, onClose, onSubmitted }: InquiryModalProps) {
  const t = UI_COPY[lang].modal;
  const currency = UI_COPY[lang].products.currency;

  const [mode, setMode] = useState<'retail' | 'wholesale'>('retail');
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [comment, setComment] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    if (product) {
      setMode('retail');
      setDeliveryMethod('delivery');
      setAddress('');
      setQuantity(1);
      setError('');
      setSubmitted(null);
      setComment('');
      setAgeConfirmed(!product.is21Plus);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const effectiveMode: 'retail' | 'wholesale' =
    mode === 'wholesale' || quantity >= product.wholesaleMinUnits ? 'wholesale' : 'retail';
  const unitPrice = effectiveMode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
  const subtotal = unitPrice * quantity;
  const deliveryFee =
    deliveryMethod === 'pickup' ||
    effectiveMode === 'wholesale' ||
    subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const totalAmount = subtotal + deliveryFee;
  const wholesaleSavings =
    effectiveMode === 'wholesale' ? (product.retailPrice - product.wholesalePrice) * quantity : 0;

  const handleModeChange = (nextMode: 'retail' | 'wholesale') => {
    setMode(nextMode);
    if (nextMode === 'wholesale' && quantity < product.wholesaleMinUnits) {
      setQuantity(product.wholesaleMinUnits);
    }
    if (nextMode === 'retail' && quantity >= product.wholesaleMinUnits) {
      setQuantity(1);
    }
  };

  const handleQtyChange = (nextQty: number) => {
    const safe = Math.max(1, Math.min(999, nextQty));
    setQuantity(safe);
    if (safe >= product.wholesaleMinUnits) {
      setMode('wholesale');
    } else if (mode === 'wholesale') {
      setMode('retail');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim() || cleanedPhone.length < 9) {
      setError(t.errRequired);
      return;
    }
    if (product.is21Plus && !ageConfirmed) {
      setError(t.errAge);
      return;
    }

    const inquiry: SubmittedInquiry = {
      id: `JD-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'product',
      createdAt: new Date().toISOString(),
      productName: product.name,
      mode: effectiveMode,
      quantity,
      deliveryMethod,
      deliveryFee,
      address: deliveryMethod === 'delivery' ? address.trim() || undefined : undefined,
      totalAmount,
      name: name.trim(),
      phone: phone.trim(),
    };
    setError('');
    setSubmitted(inquiry);
    onSubmitted(inquiry);
  };

  const telegramMessage = encodeURIComponent(
    `JAVHARS DRINKS — ${product.name}\n` +
      `${effectiveMode === 'wholesale' ? t.modeWholesale : t.modeRetail}: ${quantity} x ${formatUzs(unitPrice)} ${currency}\n` +
      `${t.deliveryMethodLabel}: ${deliveryMethod === 'delivery' ? t.methodDelivery : t.methodPickup}` +
      `${deliveryMethod === 'delivery' && address ? ` (${address})` : ''}\n` +
      `${t.totalLabel}: ${formatUzs(totalAmount)} ${currency}\n` +
      `${t.nameLabel}: ${name || '-'}\n` +
      `${t.phoneLabel}: ${phone}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-light-primary/60 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-t-lg sm:rounded-md max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md lg:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="min-w-0">
            <h2
              id="inquiry-modal-title"
              className="font-headline font-bold text-title-lg text-light-on-surface truncate"
            >
              {submitted ? t.successTitle : product.name}
            </h2>
            {!submitted && (
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                {product.brand} · {product.categoryLabel[lang]} · {product.volume}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-md lg:p-gutter-lg">
          {submitted ? (
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <p className="font-body text-body-md text-light-on-surface">{t.successDesc}</p>
                  <p className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                    {t.orderNumber}: {submitted.id}
                  </p>
                </div>
              </div>

              <div className="border-y border-light-outline-variant py-gutter-md flex flex-col gap-2 text-body-md">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-light-on-surface-variant">{product.name}</span>
                  <span className="font-semibold text-light-on-surface tabular-nums">
                    {submitted.quantity} × {formatUzs(unitPrice)} {currency}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-light-on-surface-variant">{t.deliveryFeeLabel}</span>
                  <span className="font-semibold text-success tabular-nums">
                    {submitted.deliveryMethod === 'pickup'
                      ? t.methodPickup
                      : deliveryFee === 0
                        ? t.deliveryFree
                        : `${formatUzs(deliveryFee)} ${currency}`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1 border-t border-light-outline-variant/60">
                  <span className="text-light-on-surface-variant">{t.totalLabel}</span>
                  <span className="font-headline font-bold text-title-md text-light-primary tabular-nums">
                    {formatUzs(submitted.totalAmount ?? totalAmount)} {currency}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <a
                  href={`https://t.me/javhars_drinks?text=${telegramMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.sendViaTelegram}</span>
                </a>
                <a
                  href={PHONE_TEL}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label font-semibold text-label-lg tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{t.callDirect}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label font-semibold text-label-md hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                {t.doneBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              {/* Product Mini Summary */}
              <div className="flex items-center gap-gutter-md bg-light-surface-container-low rounded-md p-gutter-sm border border-light-outline-variant/60">
                <div className="w-20 h-16 rounded-sm overflow-hidden bg-light-surface-container shrink-0">
                  <ProductArtwork product={product} />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {product.origin[lang]}
                  </span>
                  <span className="font-label font-semibold text-label-md text-light-on-surface tabular-nums">
                    {t.packInfo(product.packSize)}
                  </span>
                  {product.is21Plus && (
                    <span className="inline-flex items-center gap-1 font-label font-semibold text-label-sm text-light-secondary">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      21+ · O‘RQ-844
                    </span>
                  )}
                </div>
              </div>

              {/* Retail / Wholesale Mode Toggle */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-light-surface-container-low border border-light-outline-variant rounded-md">
                <button
                  type="button"
                  onClick={() => handleModeChange('retail')}
                  className={`py-2 px-3 rounded-sm font-label font-semibold text-label-md transition-colors cursor-pointer tabular-nums ${
                    effectiveMode === 'retail'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {t.modeRetail} · {formatUzs(product.retailPrice)} {currency}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('wholesale')}
                  className={`py-2 px-3 rounded-sm font-label font-semibold text-label-md transition-colors cursor-pointer tabular-nums ${
                    effectiveMode === 'wholesale'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {t.modeWholesale} · {formatUzs(product.wholesalePrice)} {currency}
                </button>
              </div>

              {/* Delivery / Pickup Toggle */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label font-semibold text-label-md text-light-on-surface">
                  {t.deliveryMethodLabel}
                </span>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`py-2 px-3 rounded-md border inline-flex items-center justify-center gap-1.5 font-label font-semibold text-label-md transition-colors cursor-pointer ${
                      deliveryMethod === 'delivery'
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-accent'
                        : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.methodDelivery}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`py-2 px-3 rounded-md border inline-flex items-center justify-center gap-1.5 font-label font-semibold text-label-md transition-colors cursor-pointer ${
                      deliveryMethod === 'pickup'
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-accent'
                        : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.methodPickup}</span>
                  </button>
                </div>
              </div>

              {/* Quantity & Live Total */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-end">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-qty" className="font-label font-semibold text-label-md text-light-on-surface">
                    {t.quantityLabel}
                  </label>
                  <div className="inline-flex items-center border border-light-outline-variant rounded-md overflow-hidden bg-light-surface-container-lowest">
                    <button
                      type="button"
                      onClick={() => handleQtyChange(quantity - (mode === 'wholesale' ? product.packSize : 1))}
                      className="w-10 h-10 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                      aria-label="-"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      id="inquiry-qty"
                      type="number"
                      min={1}
                      max={999}
                      value={quantity}
                      onChange={(e) => handleQtyChange(Number(e.target.value) || 1)}
                      className="w-full h-10 text-center font-headline font-bold text-title-md text-light-on-surface tabular-nums focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleQtyChange(quantity + (mode === 'wholesale' ? product.packSize : 1))}
                      className="w-10 h-10 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                      aria-label="+"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-light-surface-container-low rounded-md p-3 flex flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2 text-body-sm">
                    <span className="font-label font-semibold text-light-on-surface-variant">
                      {t.totalLabel}
                    </span>
                    {deliveryMethod === 'delivery' && (
                      <span className={`font-medium tabular-nums ${deliveryFee === 0 ? 'text-success' : 'text-light-on-surface-variant'}`}>
                        {deliveryFee === 0
                          ? t.deliveryFree
                          : `+${formatUzs(deliveryFee)} ${currency}`}
                      </span>
                    )}
                  </div>
                  <span className="font-headline font-bold text-headline-sm text-light-primary tabular-nums">
                    {formatUzs(totalAmount)} {currency}
                  </span>
                  {wholesaleSavings > 0 ? (
                    <span className="font-body text-body-sm text-success tabular-nums">
                      {t.savingsLabel}: {formatUzs(wholesaleSavings)} {currency}
                    </span>
                  ) : (
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {t.wholesaleNote(product.wholesaleMinUnits)}
                    </span>
                  )}
                </div>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-name" className="font-label font-semibold text-label-md text-light-on-surface">
                    {t.nameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="h-11 px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-phone" className="font-label font-semibold text-label-md text-light-on-surface">
                    {t.phoneLabel}
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className="h-11 px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              {deliveryMethod === 'delivery' && (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="inquiry-address" className="font-label font-semibold text-label-md text-light-on-surface">
                    {t.addressLabel}
                  </label>
                  <input
                    id="inquiry-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.addressPlaceholder}
                    className="h-11 px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inquiry-comment" className="font-label font-semibold text-label-md text-light-on-surface">
                  {t.commentLabel}
                </label>
                <textarea
                  id="inquiry-comment"
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className="p-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary resize-none"
                />
              </div>

              {product.is21Plus && (
                <label className="flex items-start gap-2.5 p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ageConfirmed}
                    onChange={(e) => setAgeConfirmed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-light-primary"
                  />
                  <span className="font-body text-body-sm text-light-on-surface">{t.ageConfirm}</span>
                </label>
              )}

              {error && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>{product.is21Plus ? t.submitInquiry : t.submitOrder}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
