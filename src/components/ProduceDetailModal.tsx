import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProduceItem } from '../data/fpoData';
import { ResilientImage } from './ResilientImage';

interface ProduceDetailModalProps {
  item: ProduceItem | null;
  onClose: () => void;
  onRequestQuoteForItem: (item: ProduceItem) => void;
}

export function ProduceDetailModal({
  item,
  onClose,
  onRequestQuoteForItem,
}: ProduceDetailModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="produce-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/55"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-56 w-full bg-light-surface-container overflow-hidden">
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt}
            fallbackVariant="produce"
            fallbackLabel={item.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lot specifications"
            className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface hover:text-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-tertiary">{item.kicker}</span>
            <h3
              id="produce-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {item.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant pt-1">
              {item.gradingNote}
            </p>
          </div>

          <dl className="divide-y divide-light-outline-variant border-y border-light-outline-variant text-body-md">
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Harvest Cycle
              </dt>
              <dd className="font-body text-body-md text-light-on-surface text-right">
                {item.seasonWindow}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Moisture &amp; Drying
              </dt>
              <dd className="font-body text-body-md text-light-on-surface text-right">
                {item.moistureSpec}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">Packaging</dt>
              <dd className="font-mono text-mono-sm text-light-on-surface tabular-nums text-right">
                {item.packaging}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Minimum Order Lot
              </dt>
              <dd className="font-label text-label-sm text-light-secondary text-right">
                {item.minOrderLabel}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Dispatch Point
              </dt>
              <dd className="font-body text-body-md text-light-on-surface text-right">
                {item.dispatchHub}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestQuoteForItem(item)}
              className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Request Quote for This Lot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
