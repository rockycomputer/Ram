import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROVENANCE_METRICS } from '../data/fpoData';

export function ProvenanceStrip() {
  const [copiedCin, setCopiedCin] = useState(false);

  const handleCopyCin = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedCin(true);
      window.setTimeout(() => setCopiedCin(false), 2000);
    } catch {
      setCopiedCin(false);
    }
  };

  return (
    <section
      aria-label="Company Registration and Provenance"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {PROVENANCE_METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1">
            {metric.copyableValue ? (
              <div className="flex items-center gap-1.5 pt-2">
                <span className="font-mono text-mono-sm text-light-tertiary tabular-nums">
                  {metric.value}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCin(metric.copyableValue!)}
                  aria-label={copiedCin ? 'CIN copied to clipboard' : 'Copy MCA CIN number'}
                  title={copiedCin ? 'Copied' : 'Copy CIN'}
                  className="inline-flex items-center justify-center p-1 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  {copiedCin ? (
                    <Check className="w-3.5 h-3.5 text-light-tertiary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            ) : (
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {metric.value}
              </span>
            )}
            <span className="font-body text-body-md text-light-on-surface-variant">
              {metric.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
