import { Leaf } from 'lucide-react';
import { FPO_INFO } from '../data/fpoData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[520px] flex items-end overflow-hidden border-b border-light-outline-variant">
      <ResilientImage
        src={FPO_INFO.heroBannerUrl}
        alt="Women farmers walking through sunrise wheat fields in Mandla, Madhya Pradesh"
        fallbackVariant="hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-light-on-surface/95 via-light-on-surface/80 to-light-on-surface/35"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="max-w-2xl flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant">
            <Leaf className="w-4 h-4 text-light-tertiary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface whitespace-nowrap">
              {FPO_INFO.tagline}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            From the Women Farmers of Mandla, Direct to Market
          </h1>

          <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
            A women-owned Farmer Producer Company in Niwas, Mandla aggregating Sharbati wheat,
            indigenous Kodo-Kutki millets, and pulses with transparent farm-gate pricing.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#inquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
            >
              <span>Request Bulk Quote</span>
            </a>

            <a
              href="#harvest"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
            >
              <span>Explore Harvest</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
