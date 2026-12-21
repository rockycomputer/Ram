import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import {
  BOARD_DIRECTORS,
  FPO_INFO,
  PRODUCE_ITEMS,
  type InquiryRecord,
  type ProduceItem,
} from '../data/fpoData';

interface LeadershipInquirySectionProps {
  selectedCommodity: ProduceItem['id'];
  prefilledQuantity: string;
  onCommodityChange: (commodity: ProduceItem['id']) => void;
  inquiries: InquiryRecord[];
  onSubmitInquiry: (record: InquiryRecord) => void;
}

interface FormErrors {
  buyerName?: string;
  email?: string;
  quantity?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LeadershipInquirySection({
  selectedCommodity,
  prefilledQuantity,
  onCommodityChange,
  inquiries,
  onSubmitInquiry,
}: LeadershipInquirySectionProps) {
  const [buyerName, setBuyerName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(prefilledQuantity);
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastSubmission, setLastSubmission] = useState<InquiryRecord | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showSavedInquiries, setShowSavedInquiries] = useState(false);

  useEffect(() => {
    if (prefilledQuantity) {
      setQuantity(prefilledQuantity);
      setErrors((prev) => ({ ...prev, quantity: undefined }));
    }
  }, [prefilledQuantity, selectedCommodity]);

  const activeProduce =
    PRODUCE_ITEMS.find((item) => item.id === selectedCommodity) ?? PRODUCE_ITEMS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FPO_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const trimmedName = buyerName.trim();
    const trimmedEmail = email.trim();
    const parsedQty = Number(quantity);

    if (trimmedName.length < 2) {
      nextErrors.buyerName = 'Please enter a buyer or organization name.';
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!quantity || Number.isNaN(parsedQty) || parsedQty < 1) {
      nextErrors.quantity = 'Enter an estimated quantity of at least 1 MT.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const refSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const newRecord: InquiryRecord = {
      referenceId: `JSMK-${refSuffix}`,
      buyerName: trimmedName,
      email: trimmedEmail,
      commodityId: activeProduce.id,
      commodityTitle: activeProduce.title,
      quantityMt: parsedQty,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSubmitInquiry(newRecord);
    setLastSubmission(newRecord);
    setBuyerName('');
    setEmail('');
    setQuantity('');
  };

  return (
    <section id="inquiry" className="py-section-sm md:py-section-lg">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Board of Directors */}
        <div id="leadership" className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">Governance</span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Board of Directors
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Led by five elected women farmer directors from the Niwas cluster.
            </p>
          </div>

          <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {BOARD_DIRECTORS.map((director) => (
              <li key={director.din} className="py-3 flex items-center justify-between gap-4">
                <span className="font-title text-title-md text-light-on-surface">
                  {director.name}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                  DIN {director.din}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Bulk Buyer Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-light-tertiary">
                  Wholesale &amp; Institutional
                </span>
                {inquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowSavedInquiries((prev) => !prev)}
                    className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
                  >
                    {showSavedInquiries
                      ? 'Hide Inquiries'
                      : `Recent Inquiries (${inquiries.length})`}
                  </button>
                )}
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Request a Produce Quote
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Share your commodity requirements and our FPO office will respond with current lot
                availability.
              </p>
            </div>

            {showSavedInquiries && inquiries.length > 0 && (
              <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-light-on-surface">
                  Saved Procurement Inquiries (Local Browser)
                </span>
                <ul className="divide-y divide-light-outline-variant">
                  {inquiries.map((record) => (
                    <li
                      key={record.referenceId}
                      className="py-2 flex flex-wrap items-center justify-between gap-2 text-body-md"
                    >
                      <div className="flex flex-col">
                        <span className="font-title text-label-lg text-light-on-surface">
                          {record.buyerName} · {record.commodityTitle}
                        </span>
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          {record.email} · {record.submittedAt}
                        </span>
                      </div>
                      <span className="font-mono text-mono-sm text-light-tertiary tabular-nums whitespace-nowrap">
                        {record.quantityMt} MT · {record.referenceId}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <form
              id="buyer-inquiry-form"
              noValidate
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Buyer or Organization Name
                </span>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(event) => {
                    setBuyerName(event.target.value);
                    if (errors.buyerName) {
                      setErrors((prev) => ({ ...prev, buyerName: undefined }));
                    }
                  }}
                  placeholder="e.g. Narmada Grain Mills"
                  aria-invalid={Boolean(errors.buyerName)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                {errors.buyerName && (
                  <span className="font-body text-label-sm text-light-error">
                    {errors.buyerName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="w-[18px] h-[18px] absolute left-3 text-light-on-surface-variant pointer-events-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="procurement@company.in"
                    inputMode="email"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
                {errors.email && (
                  <span className="font-body text-label-sm text-light-error">{errors.email}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">Commodity</span>
                <select
                  value={selectedCommodity}
                  onChange={(event) => onCommodityChange(event.target.value as ProduceItem['id'])}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                >
                  {PRODUCE_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Estimated Quantity (MT)
                </span>
                <input
                  type="number"
                  min={1}
                  step="any"
                  value={quantity}
                  onChange={(event) => {
                    setQuantity(event.target.value);
                    if (errors.quantity) {
                      setErrors((prev) => ({ ...prev, quantity: undefined }));
                    }
                  }}
                  placeholder={`e.g. ${activeProduce.minOrderMt * 2}`}
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.quantity)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                {errors.quantity ? (
                  <span className="font-body text-label-sm text-light-error">
                    {errors.quantity}
                  </span>
                ) : quantity && Number(quantity) > 0 && Number(quantity) < activeProduce.minOrderMt ? (
                  <span className="font-body text-label-sm text-light-secondary">
                    Standard lot starts at {activeProduce.minOrderMt} MT for {activeProduce.title}.
                  </span>
                ) : null}
              </label>

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Direct FPO Desk:{' '}
                    <a
                      href={`mailto:${FPO_INFO.email}`}
                      className="text-light-on-surface hover:text-light-primary underline-offset-4 hover:underline"
                    >
                      {FPO_INFO.email}
                    </a>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? 'Email copied' : 'Copy FPO desk email'}
                    title={copiedEmail ? 'Copied' : 'Copy email'}
                    className="inline-flex items-center justify-center p-1 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-light-tertiary" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  <span>Submit Procurement Inquiry</span>
                </button>
              </div>
            </form>

            {lastSubmission && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded bg-light-surface-container-low border border-light-tertiary flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-light-tertiary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <p className="font-body text-body-md text-light-on-surface">
                    Thank you. Your procurement inquiry for{' '}
                    <span className="font-title font-semibold tabular-nums">
                      {lastSubmission.quantityMt} MT of {lastSubmission.commodityTitle}
                    </span>{' '}
                    has been noted for our Niwas FPO desk.
                  </p>
                  <span className="font-mono text-mono-sm text-light-tertiary tabular-nums">
                    Reference: {lastSubmission.referenceId}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
