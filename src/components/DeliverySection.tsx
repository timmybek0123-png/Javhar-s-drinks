import { Clock, CreditCard, Phone, Send, Truck } from 'lucide-react';
import { DELIVERY_IMAGE, PHONE_DISPLAY, PHONE_TEL, UI_COPY } from '../data/catalog';
import type { Language } from '../types';

export function DeliverySection({ lang }: { lang: Language }) {
  const t = UI_COPY[lang].delivery;

  return (
    <section
      id="delivery"
      className="bg-light-surface-container-lowest border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-sm lg:py-section-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          {/* Left copy + tiers */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-md lg:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="self-start inline-flex items-center gap-1.5 font-label font-semibold text-label-sm lg:text-label-md bg-light-secondary-container text-light-on-secondary-container px-2.5 lg:px-3 py-1 rounded-sm">
                <Truck className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span>{t.badge}</span>
              </span>

              <h2 className="font-headline font-bold text-headline-md lg:text-headline-lg text-light-on-surface text-balance">
                {t.title}
              </h2>

              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {t.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm lg:gap-gutter-md items-stretch">
              {t.tiers.map((tier, idx) => (
                <div
                  key={tier.name}
                  className={`h-full flex flex-col justify-between gap-gutter-sm p-gutter-md rounded-md border ${
                    idx === 1
                      ? 'bg-light-surface-container-low border-accent'
                      : 'bg-light-surface-container-lowest border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title font-semibold text-title-md text-light-on-surface">
                      {tier.name}
                    </h3>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {tier.time}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-headline font-bold text-title-lg text-light-primary tabular-nums">
                      {tier.price}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {tier.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm sm:gap-gutter-lg text-body-sm text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-light-on-surface font-medium">{t.scheduleLabel}:</strong>{' '}
                    {t.scheduleValue}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-light-on-surface font-medium">{t.paymentLabel}:</strong>{' '}
                    {t.paymentValue}
                  </span>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-gutter-sm lg:gap-gutter-md">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span>{t.callCta}</span>
              </a>
              <a
                href="https://t.me/javhars_drinks"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label font-semibold text-label-lg hover:border-light-primary transition-colors whitespace-nowrap"
              >
                <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span>{t.tgCta}</span>
              </a>
            </div>
          </div>

          {/* Right Delivery Van photo */}
          <div className="lg:col-span-5 relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[240px] lg:min-h-full">
            <img
              src={DELIVERY_IMAGE}
              alt="JAVHARS DRINKS yetkazib berish xizmati"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-primary/90 via-light-primary/50 to-transparent p-gutter-md lg:p-gutter-lg flex flex-col gap-1">
              <span className="font-label font-semibold text-label-md text-light-secondary-container tabular-nums">
                {PHONE_DISPLAY}
              </span>
              <p className="font-body text-body-sm text-light-on-primary">
                {t.freeNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
