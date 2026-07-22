"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { PaymentInfo } from "@/types";
import {
  detectCardBrand,
  formatCardNumber,
  formatExpiry,
  isValidCvc,
  isValidExpiry,
  luhnCheck,
} from "@/lib/card";

interface PaymentFormProps {
  amountLabel: string;
  onBack: () => void;
  onSubmit: (payment: PaymentInfo) => Promise<void>;
}

type Errors = Partial<Record<keyof PaymentInfo, string>>;

const BRAND_LABEL: Record<string, string> = {
  visa: "VISA",
  mastercard: "Mastercard",
  amex: "American Express",
  discover: "Discover",
  unknown: "",
};

export function PaymentForm({ amountLabel, onBack, onSubmit }: PaymentFormProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [processing, setProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);

  const brand = useMemo(() => detectCardBrand(cardNumber), [cardNumber]);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!luhnCheck(cardNumber)) next.cardNumber = "Enter a valid card number";
    if (!cardName.trim()) next.cardName = "Cardholder name is required";
    if (!isValidExpiry(expiry)) next.expiry = "Enter a valid, non-expired date (MM/YY)";
    if (!isValidCvc(cvc, brand)) next.cvc = `CVC must be ${brand === "amex" ? 4 : 3} digits`;
    return next;
  };

  const PROCESSING_STAGES = [
    "Contacting secure payment gateway...",
    "Verifying card details...",
    "Authorizing transaction...",
  ];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setServerError(null);
    setProcessing(true);
    for (let i = 0; i < PROCESSING_STAGES.length; i += 1) {
      setProcessingStage(i);
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => setTimeout(resolve, 550));
    }

    try {
      await onSubmit({ cardNumber, cardName, expiry, cvc });
    } catch {
      setServerError("Payment could not be processed. Please check your details and try again.");
      setProcessing(false);
    }
  };

  const fieldClass = (hasError?: string) =>
    `w-full rounded-xl border bg-white px-4 py-2.5 text-sm outline-none transition dark:bg-white/5 dark:text-white ${
      hasError
        ? "border-rose-400 focus:border-rose-500"
        : "border-black/10 focus:border-indigo-400 dark:border-white/10"
    }`;

  if (processing) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-black/5 bg-white/60 py-16 text-center dark:border-white/10 dark:bg-white/[0.03]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Processing your payment</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {PROCESSING_STAGES[processingStage]}
          </p>
        </div>
        <p className="text-xs text-slate-400">Charging {amountLabel} — do not close this window</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Payment Details</h2>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
            <rect x="3" y="11" width="18" height="10" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Secured &amp; Encrypted
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-fuchsia-950 p-5 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-slate-300">Card Preview</span>
          <span className="text-sm font-semibold">{BRAND_LABEL[brand]}</span>
        </div>
        <p className="mt-6 font-mono text-lg tracking-widest">
          {cardNumber ? formatCardNumber(cardNumber) : "•••• •••• •••• ••••"}
        </p>
        <div className="mt-4 flex justify-between text-xs text-slate-300">
          <span>{cardName || "CARDHOLDER NAME"}</span>
          <span>{expiry || "MM/YY"}</span>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Card Number</label>
        <input
          value={formatCardNumber(cardNumber)}
          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
          inputMode="numeric"
          placeholder="4242 4242 4242 4242"
          className={fieldClass(errors.cardNumber)}
        />
        {errors.cardNumber && <p className="mt-1 text-xs text-rose-500">{errors.cardNumber}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Cardholder Name</label>
        <input
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          placeholder="Jane Doe"
          className={fieldClass(errors.cardName)}
        />
        {errors.cardName && <p className="mt-1 text-xs text-rose-500">{errors.cardName}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Expiry (MM/YY)</label>
          <input
            value={expiry}
            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
            inputMode="numeric"
            placeholder="12/28"
            className={fieldClass(errors.expiry)}
          />
          {errors.expiry && <p className="mt-1 text-xs text-rose-500">{errors.expiry}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">CVC</label>
          <input
            value={cvc}
            onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            placeholder="123"
            className={fieldClass(errors.cvc)}
          />
          {errors.cvc && <p className="mt-1 text-xs text-rose-500">{errors.cvc}</p>}
        </div>
      </div>

      {serverError && <p className="text-sm text-rose-500">{serverError}</p>}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          type="button"
          className="flex-1 rounded-full border border-black/10 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-white/10 dark:text-slate-200"
        >
          Back
        </button>
        <button
          type="submit"
          className="flex-1 rounded-full bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400"
        >
          Pay {amountLabel}
        </button>
      </div>
      <p className="text-center text-[11px] text-slate-400">
        This is a simulated gateway for demo purposes. Use any valid-format card number (e.g. 4242 4242 4242 4242).
      </p>
    </form>
  );
}
