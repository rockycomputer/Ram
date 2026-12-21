import { BadgeCheck, Wheat } from 'lucide-react';
import { FPO_INFO } from '../data/fpoData';
import { ResilientImage } from './ResilientImage';

export function CollectiveSection() {
  return (
    <section
      id="collective"
      className="py-section-sm md:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-label text-label-sm text-light-secondary">
            {FPO_INFO.clusterLabel}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Collective Strength for Smallholder Women Farmers
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {FPO_INFO.fullName} unites women cultivators across Gram Hathitara and surrounding
            villages in Niwas, Mandla. By pooling harvest volumes, cleaning and grading grain at the
            cluster level, and selling directly to mills and institutional buyers, members retain
            fair value for every quintal grown.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3">
              <BadgeCheck
                className="w-5 h-5 text-light-tertiary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Direct Procurement
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Zero middlemen between farm gate and wholesale buyer.
                </span>
              </div>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3">
              <Wheat className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Cluster Grading
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Cleaned, moisture-checked lots ready for dispatch.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col items-center text-center gap-4">
            <ResilientImage
              src={FPO_INFO.crestUrl}
              alt={`Official Emblem of ${FPO_INFO.fullName}`}
              fallbackVariant="crest"
              className="w-48 h-48 rounded-full object-cover border border-light-outline-variant"
            />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-light-on-surface">Registered Office</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {FPO_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
