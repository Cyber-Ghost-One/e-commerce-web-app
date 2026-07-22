"use client";

import { useState, type FormEvent } from "react";
import type { ShippingInfo } from "@/types";

interface ShippingFormProps {
  initialValues: ShippingInfo;
  onSubmit: (values: ShippingInfo) => void;
}

type Errors = Partial<Record<keyof ShippingInfo, string>>;

export function ShippingForm({ initialValues, onSubmit }: ShippingFormProps) {
  const [values, setValues] = useState<ShippingInfo>(initialValues);
  const [errors, setErrors] = useState<Errors>({});

  const update = (field: keyof ShippingInfo, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.fullName.trim()) next.fullName = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = "Enter a valid email address";
    if (!/^[\d+()\-.\s]{7,}$/.test(values.phone)) next.phone = "Enter a valid phone number";
    if (!values.address.trim()) next.address = "Address is required";
    if (!values.city.trim()) next.city = "City is required";
    if (!values.state.trim()) next.state = "State / Province is required";
    if (!/^[\w\- ]{3,10}$/.test(values.zip)) next.zip = "Enter a valid postal code";
    if (!values.country.trim()) next.country = "Country is required";
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values);
    }
  };

  const fieldClass = (hasError?: string) =>
    `w-full rounded-xl border bg-white px-4 py-2.5 text-sm outline-none transition dark:bg-white/5 dark:text-white ${
      hasError
        ? "border-rose-400 focus:border-rose-500"
        : "border-black/10 focus:border-indigo-400 dark:border-white/10"
    }`;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Shipping & Delivery Info</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Full Name</label>
          <input
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            className={fieldClass(errors.fullName)}
            placeholder="Jane Doe"
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-500">{errors.fullName}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Email</label>
          <input
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={fieldClass(errors.email)}
            placeholder="jane@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Phone Number</label>
        <input
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={fieldClass(errors.phone)}
          placeholder="+1 (555) 123-4567"
        />
        {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Street Address</label>
        <input
          value={values.address}
          onChange={(e) => update("address", e.target.value)}
          className={fieldClass(errors.address)}
          placeholder="123 Market Street, Apt 4B"
        />
        {errors.address && <p className="mt-1 text-xs text-rose-500">{errors.address}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">City</label>
          <input
            value={values.city}
            onChange={(e) => update("city", e.target.value)}
            className={fieldClass(errors.city)}
            placeholder="San Francisco"
          />
          {errors.city && <p className="mt-1 text-xs text-rose-500">{errors.city}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">State / Province</label>
          <input
            value={values.state}
            onChange={(e) => update("state", e.target.value)}
            className={fieldClass(errors.state)}
            placeholder="CA"
          />
          {errors.state && <p className="mt-1 text-xs text-rose-500">{errors.state}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Postal Code</label>
          <input
            value={values.zip}
            onChange={(e) => update("zip", e.target.value)}
            className={fieldClass(errors.zip)}
            placeholder="94103"
          />
          {errors.zip && <p className="mt-1 text-xs text-rose-500">{errors.zip}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Country</label>
        <input
          value={values.country}
          onChange={(e) => update("country", e.target.value)}
          className={fieldClass(errors.country)}
          placeholder="United States"
        />
        {errors.country && <p className="mt-1 text-xs text-rose-500">{errors.country}</p>}
      </div>

      <button
        type="submit"
        className="mt-2 w-full rounded-full bg-slate-900 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400"
      >
        Continue to Review
      </button>
    </form>
  );
}
