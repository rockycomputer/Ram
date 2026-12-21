import { FPO_INFO } from '../data/fpoData';

export function SiteFooter() {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-title text-title-md text-light-inverse-on-surface">
            {FPO_INFO.fullName}
          </span>
          <span className="font-body text-body-md text-light-inverse-on-surface/80">
            {FPO_INFO.footerAddress}
          </span>
        </div>
        <span className="font-mono text-mono-sm text-light-inverse-on-surface/80 tabular-nums whitespace-nowrap">
          CIN: {FPO_INFO.cin}
        </span>
      </div>
    </footer>
  );
}
