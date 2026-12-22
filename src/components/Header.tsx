import { useState } from 'react';
import { Menu, Phone, Send, Wine, X } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, UI_COPY } from '../data/catalog';
import type { Language } from '../types';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: string;
  onSelectSection: (section: string) => void;
}

export function Header({ lang, onChangeLang, activeSection, onSelectSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const navItems = [
    { id: 'top', label: t.nav.home, href: '#top' },
    { id: 'catalog', label: t.nav.catalog, href: '#catalog' },
    { id: 'delivery', label: t.nav.delivery, href: '#delivery' },
    { id: 'wholesale', label: t.nav.wholesale, href: '#wholesale' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  const handleNavClick = (id: string) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        {/* Brand */}
        <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
          <a
            href="#top"
            onClick={() => handleNavClick('top')}
            className="flex items-center gap-gutter-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 lg:w-9 lg:h-9 rounded-md bg-light-primary text-light-on-primary shrink-0">
              <Wine className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="font-headline font-bold text-title-md lg:text-title-lg text-light-on-surface tracking-tight whitespace-nowrap">
              JAVHARS DRINKS
            </span>
          </a>
          <span className="font-label font-semibold text-label-sm bg-light-secondary-container text-light-on-secondary-container px-1.5 lg:px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
            21+
          </span>
        </div>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-gutter-lg"
          aria-label={lang === 'uz' ? 'Asosiy navigatsiya' : 'Основная навигация'}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`font-label font-semibold text-label-lg whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-light-primary border-accent'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-gutter-xs lg:gap-gutter-sm shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant p-0.5 lg:p-1"
            role="group"
            aria-label={lang === 'uz' ? 'Tilni tanlash' : 'Выбор языка'}
          >
            <button
              type="button"
              onClick={() => onChangeLang('uz')}
              aria-pressed={lang === 'uz'}
              className={`px-2.5 lg:px-3 py-1 rounded-full font-label font-semibold text-label-sm lg:text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer ${
                lang === 'uz'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              O‘Z
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              aria-pressed={lang === 'ru'}
              className={`px-2.5 lg:px-3 py-1 rounded-full font-label font-semibold text-label-sm lg:text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer ${
                lang === 'ru'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              RU
            </button>
          </div>

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="hidden lg:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-lg hover:bg-light-primary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>Telegram</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin-mobile py-gutter-md flex flex-col gap-gutter-sm">
          <nav className="flex flex-col" aria-label="Mobil navigatsiya">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-3 border-b border-light-outline-variant/60 font-label font-semibold text-body-lg transition-colors ${
                    isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-gutter-sm">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-gutter-xs px-3 py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label font-semibold text-label-md tabular-nums"
            >
              <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href="https://t.me/javhars_drinks"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-3 py-3 rounded-md bg-light-primary text-light-on-primary font-label font-semibold text-label-md"
            >
              <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
