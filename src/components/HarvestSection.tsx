import { PRODUCE_ITEMS, type ProduceItem } from '../data/fpoData';
import { ResilientImage } from './ResilientImage';

interface HarvestSectionProps {
  onSelectProduce: (item: ProduceItem) => void;
}

export function HarvestSection({ onSelectProduce }: HarvestSectionProps) {
  return (
    <section
      id="harvest"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-tertiary">
              Seasonal Procurement
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Direct FPO Harvest Produce
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Aggregated in standardized bulk lots for flour mills, food processors, and institutional
            buyers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRODUCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group h-full flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden transition-colors duration-state-change ease-state-change hover:border-light-primary/60"
            >
              <button
                type="button"
                onClick={() => onSelectProduce(item)}
                className="text-left h-full flex flex-col focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary cursor-pointer"
              >
                <div className="h-52 w-full bg-light-surface-container overflow-hidden">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackVariant="produce"
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 w-full flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-light-tertiary">
                        {item.kicker}
                      </span>
                      <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2 w-full">
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums whitespace-nowrap">
                      {item.packaging}
                    </span>
                    <span className="font-label text-label-sm text-light-secondary whitespace-nowrap">
                      {item.minOrderLabel}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
