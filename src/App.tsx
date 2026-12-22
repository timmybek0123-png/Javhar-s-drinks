import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { AdvantageIcon, CategoryIcon } from './components/CategoryIcon';
import { DeliverySection } from './components/DeliverySection';
import { Header } from './components/Header';
import { InquiryModal } from './components/InquiryModal';
import { ProductArtwork } from './components/ProductArtwork';
import { WholesaleModal } from './components/WholesaleModal';
import {
  CATEGORIES,
  formatUzs,
  HERO_IMAGE,
  PHONE_DISPLAY,
  PHONE_TEL,
  PRODUCTS,
  UI_COPY,
} from './data/catalog';
import type { CategoryId, CategoryItem, Language, ProductItem, SubmittedInquiry } from './types';

const STORAGE_LANG_KEY = 'javhars_lang';
const STORAGE_INQUIRIES_KEY = 'javhars_recent_inquiries';

function ProductCard({
  product,
  lang,
  onSelect,
}: {
  product: ProductItem;
  lang: Language;
  onSelect: (p: ProductItem) => void;
}) {
  const t = UI_COPY[lang];
  return (
    <article className="group h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md gap-gutter-md transition-shadow duration-200 hover:shadow-sm">
      <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
        <div className="relative w-full h-48 bg-light-surface-container-low rounded-sm overflow-hidden">
          <ProductArtwork product={product} />
          {product.is21Plus && (
            <span className="absolute top-2 right-2 bg-light-secondary-container text-light-on-secondary-container font-label font-semibold text-label-sm px-2 py-0.5 rounded-sm">
              21+
            </span>
          )}
        </div>

        <header className="flex flex-col gap-gutter-xs">
          <h3 className="font-title font-semibold text-title-md lg:text-title-lg text-light-on-surface">
            {product.name}
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {product.brand} · {product.volume} ·{' '}
            <span className="tabular-nums">
              {product.packSize} {t.products.packUnit}
            </span>
          </p>
        </header>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <div className="grid grid-cols-2 gap-gutter-sm bg-light-surface-container-low rounded-sm p-gutter-sm">
          <div className="flex flex-col min-w-0">
            <span className="font-label font-semibold text-label-sm text-light-on-surface-variant">
              {t.products.retailShort}
            </span>
            <span className="font-title font-semibold text-body-md lg:text-title-md text-light-on-surface tabular-nums truncate">
              {formatUzs(product.retailPrice)} {t.products.currency}
            </span>
          </div>
          <div className="flex flex-col border-l border-light-outline-variant pl-gutter-sm min-w-0">
            <span className="font-label font-semibold text-label-sm text-light-secondary">
              {t.products.wholesaleShort(product.wholesaleMinUnits)}
            </span>
            <span className="font-title font-semibold text-body-md lg:text-title-md text-light-primary tabular-nums truncate">
              {formatUzs(product.wholesalePrice)} {t.products.currency}
            </span>
          </div>
        </div>

        <footer>
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap"
          >
            <span>{product.is21Plus ? t.products.inquireBtn : t.products.orderBtn}</span>
          </button>
        </footer>
      </div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'ru' ? 'ru' : 'uz';
    } catch {
      return 'uz';
    }
  });
  const [activeSection, setActiveSection] = useState('top');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [wholesaleOpen, setWholesaleOpen] = useState(false);
  const [recentInquiry, setRecentInquiry] = useState<SubmittedInquiry | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_INQUIRIES_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as SubmittedInquiry[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : null;
    } catch {
      return null;
    }
  });

  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const sections = ['top', 'catalog', 'delivery', 'wholesale', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Build separate category sections with live filtered products
  const separateSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const targetCategories: CategoryItem[] =
      selectedCategory === 'all'
        ? CATEGORIES
        : CATEGORIES.filter((c) => c.id === selectedCategory);

    return targetCategories
      .map((category) => {
        const items = PRODUCTS.filter((p) => {
          if (p.category !== category.id) return false;
          if (!q) return true;
          return (
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            category.name.uz.toLowerCase().includes(q) ||
            category.name.ru.toLowerCase().includes(q) ||
            p.origin.uz.toLowerCase().includes(q) ||
            p.origin.ru.toLowerCase().includes(q)
          );
        });
        return { category, items };
      })
      .filter((section) => section.items.length > 0);
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of PRODUCTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const handleSelectCategory = (catId: CategoryId, scrollToCatalogContent = false) => {
    setSelectedCategory(catId);
    if (scrollToCatalogContent) {
      requestAnimationFrame(() => {
        const targetId = catId === 'all' ? 'catalog-sections' : 'catalog-sections';
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleInquirySubmitted = (inquiry: SubmittedInquiry) => {
    setRecentInquiry(inquiry);
    try {
      const raw = localStorage.getItem(STORAGE_INQUIRIES_KEY);
      const prev = raw ? (JSON.parse(raw) as SubmittedInquiry[]) : [];
      const next = [inquiry, ...(Array.isArray(prev) ? prev : [])].slice(0, 5);
      localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main id="top" className="flex-1">
        {/* Hero Banner */}
        <section className="relative bg-light-primary-container text-light-on-primary overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="JAVHARS DRINKS ichimliklar, sirniy palochka va shokoladlar kolleksiyasi"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-40 lg:opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-light-primary/85 via-light-primary/80 to-light-primary lg:bg-gradient-to-r lg:from-light-primary lg:via-light-primary/85 lg:to-light-primary/40" />

          <div className="relative max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-sm lg:py-section-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-xs lg:gap-gutter-sm self-start bg-light-secondary-container text-light-on-secondary-container px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-sm">
                <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="font-label font-semibold text-label-sm lg:text-label-md">
                  <span className="lg:hidden">{t.hero.badgeMobile}</span>
                  <span className="hidden lg:inline">{t.hero.badge}</span>
                </span>
              </div>

              <h1 className="font-display font-extrabold text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                <span className="lg:hidden">{t.hero.titleMobile}</span>
                <span className="hidden lg:inline">{t.hero.title}</span>
              </h1>

              <p className="font-body text-body-md lg:text-body-lg text-light-on-primary-container text-pretty max-w-prose">
                <span className="lg:hidden">{t.hero.subtitleMobile}</span>
                <span className="hidden lg:inline">{t.hero.subtitle}</span>
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs">
                <a
                  href="#catalog"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md lg:px-gutter-lg py-3 lg:py-3.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label font-semibold text-label-lg hover:opacity-95 transition-opacity duration-150 ease-out whitespace-nowrap"
                >
                  <span>{t.hero.ctaCatalog}</span>
                  <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href="#delivery"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md lg:px-gutter-lg py-3 lg:py-3.5 rounded-md bg-light-primary lg:bg-light-primary-container text-light-on-primary border border-light-on-primary-container/40 font-label font-semibold text-label-lg hover:bg-light-primary transition-colors duration-150 ease-out whitespace-nowrap"
                >
                  <Truck className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2} aria-hidden="true" />
                  <span>{t.hero.ctaDelivery}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Brief Store Info Strip */}
        <section
          id="about"
          className="bg-light-surface-container-lowest border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-gutter-lg lg:py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-xs">
              <h2 className="font-headline font-bold text-headline-sm text-light-on-surface">
                {t.about.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                <span className="lg:hidden">{t.about.descriptionMobile}</span>
                <span className="hidden lg:inline">{t.about.description}</span>
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-3 gap-gutter-sm lg:gap-gutter-md">
              {t.about.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-sm lg:p-gutter-md flex flex-col gap-0.5 lg:gap-gutter-xs"
                >
                  <span className="font-headline font-bold text-title-lg lg:text-headline-md text-light-primary tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="lg:hidden">{stat.mobileLabel}</span>
                    <span className="hidden lg:inline">{stat.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Separate Categories Directory & Filter Controls */}
        <section
          id="catalog"
          className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop pt-section-sm lg:pt-section-lg pb-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline font-bold text-headline-md lg:text-headline-lg text-light-on-surface">
                <span className="lg:hidden">{t.categories.titleMobile}</span>
                <span className="hidden lg:inline">{t.categories.title}</span>
              </h2>
              <p className="hidden lg:block font-body text-body-md text-light-on-surface-variant">
                {t.categories.subtitle}
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.products.searchPlaceholder}
                aria-label={t.products.searchPlaceholder}
                className="w-full h-10 pl-9 pr-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.products.resetFilter}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-outline hover:text-light-on-surface cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* 5x2 Desktop Category Directory Grid (all 10 catalogs) */}
          <div className="hidden lg:grid grid-cols-5 gap-gutter-md items-stretch">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id, true)}
                  className={`text-left h-full flex flex-col justify-between bg-light-surface-container-lowest border rounded-md p-gutter-md gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? 'border-accent bg-light-surface-container-low/70'
                      : 'border-light-outline-variant hover:border-accent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <h3 className="font-title font-semibold text-title-md text-light-on-surface leading-snug">
                      {cat.name[lang]}
                    </h3>
                    <CategoryIcon icon={cat.icon} className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="tabular-nums">{count}</span> · {cat.meta[lang]}
                    {cat.isNew ? ` · ${t.categories.newLabel}` : ''}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Mobile 2x2 Quick Category Highlight (Sirniy palochka & Shokoladlar featured!) */}
          <div className="grid grid-cols-2 gap-gutter-sm lg:hidden">
            {t.categories.mobileCards.map((card) => {
              const cat = CATEGORIES.find((c) => c.id === card.filter)!;
              const active = selectedCategory === card.filter;
              return (
                <button
                  key={card.filter}
                  type="button"
                  onClick={() => handleSelectCategory(card.filter, true)}
                  className={`text-left bg-light-surface-container-lowest border rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors cursor-pointer ${
                    active ? 'border-accent' : 'border-light-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <CategoryIcon icon={cat.icon} className="w-5 h-5 text-accent" />
                    <span className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                      {categoryCounts[cat.id] ?? 0}
                    </span>
                  </div>
                  <span className="font-title font-semibold text-title-md text-light-on-surface">
                    {card.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Horizontal Category Tabs (switches between All separate sections & single dedicated catalog view) */}
          <div
            className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
            role="tablist"
            aria-label={t.categories.title}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => handleSelectCategory('all')}
              className={`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full font-label font-semibold text-label-md transition-colors duration-150 ease-out whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-light-primary text-light-on-primary border border-light-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
              }`}
            >
              <span>{t.categories.allChip}</span>
            </button>

            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat.id, true)}
                  className={`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full font-label font-semibold text-label-md transition-colors duration-150 ease-out whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary border border-light-primary'
                      : cat.isNew || cat.is21Plus
                        ? 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-accent'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {(cat.isNew || cat.is21Plus) && (
                    <CategoryIcon
                      icon={cat.icon}
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-light-secondary-container' : 'text-accent'
                      }`}
                    />
                  )}
                  <span>{cat.shortName[lang]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Separate Dedicated Catalog Sections (each category cleanly separated!) */}
        <div id="catalog-sections">
          {separateSections.length === 0 ? (
            <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section-lg px-page-margin-mobile lg:px-page-margin-desktop">
              <div className="max-w-lg mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                <h3 className="font-title font-semibold text-title-lg text-light-on-surface">
                  {t.products.emptyTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.products.emptySubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-2 px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg cursor-pointer"
                >
                  {t.products.resetFilter}
                </button>
              </div>
            </section>
          ) : (
            separateSections.map(({ category, items }, index) => {
              const isIsolated = selectedCategory === category.id;
              const isTinted = index % 2 === 0;
              return (
                <section
                  key={category.id}
                  id={`cat-${category.id}`}
                  className={`border-t border-light-outline-variant ${
                    isTinted ? 'bg-light-surface-container-low' : 'bg-light-surface'
                  }`}
                >
                  <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-sm lg:py-12 flex flex-col gap-gutter-md lg:gap-gutter-lg">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-gutter-sm">
                          <CategoryIcon icon={category.icon} className="w-5 h-5 text-accent shrink-0" />
                          <h2 className="font-headline font-bold text-headline-md text-light-on-surface">
                            {category.name[lang]}
                          </h2>
                        </div>
                        <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant">
                          {category.description[lang]} ·{' '}
                          <span className="tabular-nums font-medium text-light-on-surface">
                            {t.categories.sectionCount(items.length)}
                          </span>
                          {category.isNew ? ` · ${t.categories.newLabel}` : ''}
                        </p>
                      </div>

                      <div className="shrink-0">
                        {isIsolated ? (
                          <button
                            type="button"
                            onClick={() => handleSelectCategory('all')}
                            className="inline-flex items-center gap-1.5 font-label font-semibold text-label-md text-light-primary hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>{t.categories.backToAll}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSelectCategory(category.id, true)}
                            className="inline-flex items-center gap-1.5 font-label font-semibold text-label-md text-light-primary hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <span>{t.categories.openOnly}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                      {items.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          lang={lang}
                          onSelect={setActiveProduct}
                        />
                      ))}
                    </div>
                  </div>
                </section>
              );
            })
          )}
        </div>

        {/* Dedicated Delivery Service Section (Dostavka xizmati) */}
        <DeliverySection lang={lang} />

        {/* Dark-Accent Wholesale Partnership Band */}
        <section id="wholesale" className="bg-light-primary-container text-light-on-primary">
          <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="self-start font-label font-semibold text-label-sm lg:text-label-md bg-light-secondary-container text-light-on-secondary-container px-2.5 lg:px-3 py-1 rounded-sm">
                {t.wholesale.badge}
              </span>

              <h2 className="font-headline font-bold text-headline-md lg:text-headline-lg text-light-on-primary text-balance">
                <span className="lg:hidden">{t.wholesale.titleMobile}</span>
                <span className="hidden lg:inline">{t.wholesale.title}</span>
              </h2>

              <p className="font-body text-body-md lg:text-body-lg text-light-on-primary-container text-pretty max-w-prose">
                <span className="lg:hidden">{t.wholesale.descriptionMobile}</span>
                <span className="hidden lg:inline">{t.wholesale.description}</span>
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs lg:pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => setWholesaleOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label font-semibold text-label-lg hover:opacity-95 transition-opacity duration-150 ease-out cursor-pointer"
                >
                  <span>{t.wholesale.ctaPrimary}</span>
                </button>

                <a
                  href="https://t.me/javhars_optom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border border-light-on-primary-container/40 text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary transition-colors duration-150 ease-out"
                >
                  <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>{t.wholesale.ctaTelegram}</span>
                </a>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-5 bg-light-primary border border-light-on-primary-container/25 rounded-md p-gutter-lg flex-col gap-gutter-md">
              <h3 className="font-title font-semibold text-title-lg text-light-on-primary">
                {t.wholesale.cardTitle}
              </h3>
              <div className="flex flex-col gap-gutter-sm border-t border-light-on-primary-container/20 pt-gutter-md">
                {t.wholesale.rows.map((row, idx) => (
                  <div key={row.label} className="flex items-center justify-between gap-4">
                    <span className="font-body text-body-md text-light-on-primary-container">
                      {row.label}
                    </span>
                    <span
                      className={`font-label font-semibold text-label-lg text-light-on-primary ${
                        idx === 0 || idx === 3 ? 'tabular-nums' : ''
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Advantages + Contact Split */}
        <section
          id="contact"
          className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start"
        >
          {/* Store Advantages (Desktop 2x2) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline font-bold text-headline-md text-light-on-surface">
                {t.advantages.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.advantages.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              {t.advantages.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <AdvantageIcon icon={item.icon} className="w-6 h-6 text-accent" />
                  <h3 className="font-title font-semibold text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="lg:hidden font-headline font-bold text-headline-md text-light-on-surface">
              {t.contact.title}
            </h2>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md">
              <div className="hidden lg:flex flex-col gap-gutter-xs">
                <h2 className="font-headline font-bold text-headline-md text-light-on-surface">
                  {t.contact.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm lg:border-y lg:border-light-outline-variant lg:py-gutter-md">
                <a
                  href={PHONE_TEL}
                  className="flex items-center gap-gutter-sm hover:text-light-primary transition-colors"
                >
                  <Phone className="w-5 h-5 text-light-primary shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <span className="font-title font-semibold text-title-md text-light-on-surface tabular-nums">
                    {t.contact.phone}
                  </span>
                </a>
                <a
                  href="https://t.me/javhars_drinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-gutter-sm hover:text-light-primary transition-colors"
                >
                  <Send className="w-5 h-5 text-light-primary shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <span className="font-body text-body-md text-light-on-surface">
                    {t.contact.telegram}
                  </span>
                </a>
                <div className="flex items-center gap-gutter-sm">
                  <MapPin className="w-5 h-5 text-light-primary shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <span className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant lg:text-light-on-surface">
                    <span className="lg:hidden">{t.contact.addressShort}</span>
                    <span className="hidden lg:inline">{t.contact.address}</span>
                  </span>
                </div>
                <div className="hidden lg:flex items-center gap-gutter-sm">
                  <Clock className="w-5 h-5 text-light-primary shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {t.contact.hours}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md">
                <a
                  href={PHONE_TEL}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors duration-150 ease-out tabular-nums"
                >
                  <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href="https://t.me/javhars_drinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label font-semibold text-label-lg hover:bg-light-surface-container transition-colors duration-150 ease-out"
                >
                  <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>{t.contact.telegramBtn}</span>
                </a>
              </div>

              {recentInquiry && (
                <div className="border-t border-light-outline-variant pt-gutter-sm flex items-center justify-between gap-2 text-body-sm">
                  <span className="text-light-on-surface-variant truncate">
                    {t.modal.recentInquiries}:{' '}
                    <strong className="text-light-on-surface font-medium">
                      {recentInquiry.productName || recentInquiry.company || recentInquiry.name}
                    </strong>
                  </span>
                  <span className="font-mono text-success tabular-nums shrink-0">
                    {recentInquiry.id}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-primary text-light-on-primary border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-gutter-lg lg:py-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-headline font-bold text-title-md lg:text-title-lg text-light-on-primary">
                JAVHARS DRINKS
              </span>
              <span className="font-label font-semibold text-label-sm bg-light-secondary-container text-light-on-secondary-container px-2 py-0.5 rounded-sm">
                21+
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md text-body-sm text-light-on-primary-container">
              <a
                href={PHONE_TEL}
                className="font-medium text-light-on-primary hover:underline tabular-nums"
              >
                {PHONE_DISPLAY}
              </a>
              <span className="hidden sm:inline">{t.footer.copyright}</span>
            </div>
          </div>
          <p className="font-body text-body-sm text-light-on-primary-container lg:border-t lg:border-light-on-primary-container/20 lg:pt-gutter-md">
            <span className="sm:hidden">{t.footer.legalMobile}</span>
            <span className="hidden sm:inline">{t.footer.legal}</span>
          </p>
        </div>
      </footer>

      {/* Interactive Product Inquiry / Order Modal */}
      <InquiryModal
        product={activeProduct}
        lang={lang}
        onClose={() => setActiveProduct(null)}
        onSubmitted={handleInquirySubmitted}
      />

      {/* Interactive B2B Wholesale Modal */}
      <WholesaleModal
        open={wholesaleOpen}
        lang={lang}
        onClose={() => setWholesaleOpen(false)}
        onSubmitted={handleInquirySubmitted}
      />
    </div>
  );
}
