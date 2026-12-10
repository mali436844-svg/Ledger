"use client";

import { useState, useSyncExternalStore } from "react";
import { Plus, Printer, RotateCcw, Save, Trash2 } from "lucide-react";
import { formatCurrencyExact } from "@/lib/format";
import { trackEvent } from "@/lib/analytics";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

interface InvoiceState {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  fromName: string;
  fromEmail: string;
  fromAddress: string;
  toName: string;
  toEmail: string;
  toAddress: string;
  taxRatePct: number;
  discountPct: number;
  notes: string;
  items: LineItem[];
}

const STORAGE_KEY = "dailyledger_invoice_draft_v1";
const LEGACY_STORAGE_KEY = "sololedger_invoice_draft_v1";

const DEFAULT_INVOICE: InvoiceState = {
  invoiceNumber: "INV-2026-001",
  issueDate: "2026-12-07",
  dueDate: "2026-12-21",
  currency: "USD",
  fromName: "Alex Rivera Studio LLC",
  fromEmail: "billing@alexrivera.studio",
  fromAddress: "410 Congress Ave, Austin, TX 78701",
  toName: "Northstar Consulting Group",
  toEmail: "ap@northstar.example",
  toAddress: "1200 Market St, San Francisco, CA 94102",
  taxRatePct: 0,
  discountPct: 0,
  notes:
    "Payment due within 14 days via ACH transfer or direct bank deposit. Thank you for your business!",
  items: [
    {
      id: "item-1",
      description: "Website Redesign & Responsive Landing Page Build",
      quantity: 1,
      unitPrice: 1850,
    },
    {
      id: "item-2",
      description: "Technical SEO & Core Web Vitals Optimization (Hours)",
      quantity: 5,
      unitPrice: 120,
    },
  ],
};

let cachedInvoiceRaw: string | null = null;
let cachedInvoiceParsed: InvoiceState | null = null;

function subscribeInvoiceStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStoredInvoiceSnapshot(): InvoiceState | null {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw === cachedInvoiceRaw) return cachedInvoiceParsed;
    cachedInvoiceRaw = raw;
    if (!raw) {
      cachedInvoiceParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as InvoiceState;
    cachedInvoiceParsed =
      parsed && Array.isArray(parsed.items) ? parsed : null;
    return cachedInvoiceParsed;
  } catch {
    return null;
  }
}

function getServerInvoiceSnapshot(): InvoiceState | null {
  return null;
}

export function FreeInvoiceGenerator() {
  const storedInvoice = useSyncExternalStore(
    subscribeInvoiceStorage,
    getStoredInvoiceSnapshot,
    getServerInvoiceSnapshot
  );
  const [draftInvoice, setDraftInvoice] = useState<InvoiceState | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");

  const invoice = draftInvoice ?? storedInvoice ?? DEFAULT_INVOICE;

  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const discountAmount = subtotal * (Math.max(0, invoice.discountPct) / 100);
  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableSubtotal * (Math.max(0, invoice.taxRatePct) / 100);
  const total = taxableSubtotal + taxAmount;

  const updateField = <K extends keyof InvoiceState>(
    key: K,
    val: InvoiceState[K]
  ) => {
    setDraftInvoice((prev) => ({ ...(prev ?? invoice), [key]: val }));
  };

  const updateItem = (
    id: string,
    field: keyof Omit<LineItem, "id">,
    value: string | number
  ) => {
    setDraftInvoice((prev) => {
      const base = prev ?? invoice;
      return {
        ...base,
        items: base.items.map((item) =>
          item.id === id ? { ...item, [field]: value } : item
        ),
      };
    });
  };

  const addItem = () => {
    setDraftInvoice((prev) => {
      const base = prev ?? invoice;
      return {
        ...base,
        items: [
          ...base.items,
          {
            id: `item-${Date.now()}`,
            description: "Additional Service / Deliverable",
            quantity: 1,
            unitPrice: 150,
          },
        ],
      };
    });
  };

  const removeItem = (id: string) => {
    setDraftInvoice((prev) => {
      const base = prev ?? invoice;
      return {
        ...base,
        items: base.items.filter((i) => i.id !== id),
      };
    });
  };

  const handleSave = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } catch {
      // Ignore
    }
  };

  const handleReset = () => {
    setDraftInvoice(DEFAULT_INVOICE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Save className="h-4 w-4 text-indigo-600" />
            {savedNotice ? "Draft Saved Locally" : "Save Draft"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            trackEvent("export", "/tools/free-invoice-generator", "invoice-pdf");
            window.print();
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
        >
          <Printer className="h-4 w-4" />
          Download / Print PDF
        </button>
      </div>

      <MobileViewToggle mode={mobileMode} onChange={setMobileMode} />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Editor Form */}
        <div
          className={`space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6 print:hidden ${
            mobileMode === "results" ? "hidden lg:block" : "block"
          }`}
        >
          <h2 className="text-lg font-bold text-slate-900">Invoice Details</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Invoice Number
              </span>
              <input
                type="text"
                value={invoice.invoiceNumber}
                onChange={(e) => updateField("invoiceNumber", e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Currency
              </span>
              <select
                value={invoice.currency}
                onChange={(e) => updateField("currency", e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD ($)</option>
                <option value="AUD">AUD ($)</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Issue Date
              </span>
              <input
                type="date"
                value={invoice.issueDate}
                onChange={(e) => updateField("issueDate", e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Due Date
              </span>
              <input
                type="date"
                value={invoice.dueDate}
                onChange={(e) => updateField("dueDate", e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                From (Your Business)
              </p>
              <input
                type="text"
                placeholder="Your Name / LLC"
                value={invoice.fromName}
                onChange={(e) => updateField("fromName", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                value={invoice.fromEmail}
                onChange={(e) => updateField("fromEmail", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Address"
                value={invoice.fromAddress}
                onChange={(e) => updateField("fromAddress", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                Bill To (Client)
              </p>
              <input
                type="text"
                placeholder="Client Name"
                value={invoice.toName}
                onChange={(e) => updateField("toName", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Client Email"
                value={invoice.toEmail}
                onChange={(e) => updateField("toEmail", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Client Address"
                value={invoice.toAddress}
                onChange={(e) => updateField("toAddress", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-900">Line Items</p>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Item
              </button>
            </div>

            {invoice.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5"
              >
                <input
                  type="text"
                  aria-label="Description"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(item.id, "description", e.target.value)
                  }
                  className="col-span-6 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="number"
                  aria-label="Quantity"
                  min={0}
                  step={0.5}
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(
                      item.id,
                      "quantity",
                      Number(e.target.value) || 0
                    )
                  }
                  className="col-span-2 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-sans text-xs font-semibold tabular-nums"
                />
                <input
                  type="number"
                  aria-label="Unit Price"
                  min={0}
                  step={10}
                  value={item.unitPrice}
                  onChange={(e) =>
                    updateItem(
                      item.id,
                      "unitPrice",
                      Number(e.target.value) || 0
                    )
                  }
                  className="col-span-3 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-sans text-xs font-semibold tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remove item"
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Discount (%)
              </span>
              <input
                type="number"
                min={0}
                max={100}
                step={1}
                value={invoice.discountPct}
                onChange={(e) =>
                  updateField("discountPct", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Tax / VAT (%)
              </span>
              <input
                type="number"
                min={0}
                max={50}
                step={0.5}
                value={invoice.taxRatePct}
                onChange={(e) =>
                  updateField("taxRatePct", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Payment Terms & Notes
            </span>
            <textarea
              rows={2}
              value={invoice.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        {/* Live Printable Invoice Sheet */}
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-6 print:col-span-12 print:border-0 print:p-0 print:shadow-none ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="flex items-start justify-between border-b border-slate-200 pb-6">
            <div>
              <p className="text-xs font-bold tracking-widest text-indigo-700 uppercase">
                Invoice
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                {invoice.fromName || "Your Business"}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{invoice.fromEmail}</p>
              <p className="text-xs text-slate-500">{invoice.fromAddress}</p>
            </div>
            <div className="text-right text-xs text-slate-600">
              <p className="font-sans text-base font-bold text-slate-900 tabular-nums">
                {invoice.invoiceNumber}
              </p>
              <p className="mt-2">Issued: {invoice.issueDate}</p>
              <p className="font-semibold text-slate-800">
                Due: {invoice.dueDate}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Bill To
            </p>
            <p className="mt-1 font-semibold text-slate-900">
              {invoice.toName}
            </p>
            <p className="text-xs text-slate-500">{invoice.toEmail}</p>
            <p className="text-xs text-slate-500">{invoice.toAddress}</p>
          </div>

          <table className="mt-6 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <th className="py-2.5">Description</th>
                <th className="py-2.5 text-right">Qty</th>
                <th className="py-2.5 text-right">Rate</th>
                <th className="py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-3 text-slate-800">
                    {item.description}
                  </td>
                  <td className="py-3 text-right font-sans text-slate-600 tabular-nums">
                    {item.quantity}
                  </td>
                  <td className="py-3 text-right font-sans text-slate-600 tabular-nums">
                    {formatCurrencyExact(item.unitPrice, invoice.currency)}
                  </td>
                  <td className="py-3 text-right font-sans font-semibold text-slate-900 tabular-nums">
                    {formatCurrencyExact(
                      item.quantity * item.unitPrice,
                      invoice.currency
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
            <dl className="w-64 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Subtotal</dt>
                <dd className="font-sans tabular-nums">
                  {formatCurrencyExact(subtotal, invoice.currency)}
                </dd>
              </div>
              {invoice.discountPct > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Discount ({invoice.discountPct}%)</dt>
                  <dd className="font-sans tabular-nums">
                    -{formatCurrencyExact(discountAmount, invoice.currency)}
                  </dd>
                </div>
              )}
              {invoice.taxRatePct > 0 && (
                <div className="flex justify-between text-slate-600">
                  <dt>Tax ({invoice.taxRatePct}%)</dt>
                  <dd className="font-sans tabular-nums">
                    {formatCurrencyExact(taxAmount, invoice.currency)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <dt>Total Due</dt>
                <dd className="font-sans tabular-nums">
                  {formatCurrencyExact(total, invoice.currency)}
                </dd>
              </div>
            </dl>
          </div>

          {invoice.notes && (
            <div className="mt-8 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
              <p className="font-semibold text-slate-800">Notes & Terms</p>
              <p className="mt-1">{invoice.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
