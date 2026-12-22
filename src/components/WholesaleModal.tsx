import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { CATEGORIES, UI_COPY } from '../data/catalog';
import type { CategoryId, Language, SubmittedInquiry } from '../types';

interface WholesaleModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onSubmitted: (inquiry: SubmittedInquiry) => void;
}

export function WholesaleModal({ open, lang, onClose, onSubmitted }: WholesaleModalProps) {
  const t = UI_COPY[lang].modal;
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [volume, setVolume] = useState(t.volumeOptions[0]);
  const [selectedCats, setSelectedCats] = useState<Exclude<CategoryId, 'all'>[]>(['soft', 'water']);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    setVolume(UI_COPY[lang].modal.volumeOptions[0]);
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    setError('');
    setSubmitted(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleCategory = (id: Exclude<CategoryId, 'all'>) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim() || cleanedPhone.length < 9) {
      setError(t.errRequired);
      return;
    }

    const inquiry: SubmittedInquiry = {
      id: `B2B-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'wholesale',
      createdAt: new Date().toISOString(),
      company: company.trim() || undefined,
      name: name.trim(),
      phone: phone.trim(),
    };
    setError('');
    setSubmitted(inquiry);
    onSubmitted(inquiry);
  };

  const telegramMessage = encodeURIComponent(
    `JAVHARS DRINKS B2B Optom\n` +
      `${t.companyLabel}: ${company || '-'}\n` +
      `${t.nameLabel}: ${name || '-'}\n` +
      `${t.phoneLabel}: ${phone}\n` +
      `${t.volumeLabel}: ${volume}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-light-primary/60 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wholesale-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-t-lg sm:rounded-md max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-light-primary-container text-light-on-primary px-gutter-md lg:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div>
            <h2 id="wholesale-modal-title" className="font-headline font-bold text-title-lg">
              {submitted ? t.wsSuccessTitle : t.wsTitle}
            </h2>
            {!submitted && (
              <p className="font-body text-body-sm text-light-on-primary-container">{t.wsSubtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-light-on-primary-container/30 text-light-on-primary hover:bg-light-primary shrink-0 cursor-pointer"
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
                  <p className="font-body text-body-md text-light-on-surface">{t.wsSuccessDesc}</p>
                  <p className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                    {t.orderNumber}: {submitted.id}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <a
                  href={`https://t.me/javhars_optom?text=${telegramMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.sendViaTelegram}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 inline-flex items-center justify-center px-gutter-md py-3 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label font-semibold text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  {t.doneBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ws-company" className="font-label font-semibold text-label-md text-light-on-surface">
                  {t.companyLabel}
                </label>
                <input
                  id="ws-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.companyPlaceholder}
                  className="h-11 px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ws-name" className="font-label font-semibold text-label-md text-light-on-surface">
                    {t.nameLabel}
                  </label>
                  <input
                    id="ws-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="h-11 px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ws-phone" className="font-label font-semibold text-label-md text-light-on-surface">
                    {t.phoneLabel}
                  </label>
                  <input
                    id="ws-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className="h-11 px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label font-semibold text-label-md text-light-on-surface">
                  {t.volumeLabel}
                </span>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  {t.volumeOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setVolume(opt)}
                      className={`py-2 px-3 rounded-md border font-label font-semibold text-label-md tabular-nums transition-colors cursor-pointer ${
                        volume === opt
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label font-semibold text-label-md text-light-on-surface">
                  {t.catsInterestLabel}
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCats.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategory(cat.id)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 rounded-full border font-label font-semibold text-label-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-light-secondary-container text-light-on-secondary-container border-accent'
                            : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {cat.shortName[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label font-semibold text-label-lg hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>{t.wsSubmit}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
