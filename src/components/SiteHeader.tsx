import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FPO_INFO, NAV_LINKS } from '../data/fpoData';
import { ResilientImage } from './ResilientImage';

interface SiteHeaderProps {
  activeSection: string;
}

export function SiteHeader({ activeSection }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-3 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded shrink-0"
          onClick={() => setMobileMenuOpen(false)}
        >
          <ResilientImage
            src={FPO_INFO.crestUrl}
            alt={`${FPO_INFO.fullName} Crest`}
            fallbackVariant="crest"
            className="w-12 h-12 rounded-full object-cover border border-light-outline-variant shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-surface leading-tight whitespace-nowrap">
              {FPO_INFO.shortName}
            </span>
            <span className="hidden sm:block font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              {FPO_INFO.subtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded ${
                  isActive
                    ? 'text-light-primary underline underline-offset-8 decoration-light-primary/60'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#inquiry"
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 md:px-5 md:py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Request Bulk Quote</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-light-surface-container-low text-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
