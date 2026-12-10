"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Tool Feedback / Bug Report");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<"api" | "mailto" | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildMailtoHref = () => {
    const subject = `[${SITE_CONFIG.name}] ${topic}`;
    const body = `Name: ${name.trim()}\nReply-To: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setErrorMsg(null);

    if (SITE_CONFIG.contactEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(SITE_CONFIG.contactEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, topic, message }),
        });
        if (!res.ok) {
          throw new Error("Submission failed");
        }
        setSubmittedMode("api");
      } catch {
        setErrorMsg(
          `Direct form delivery failed. Please use the email link to send to ${SITE_CONFIG.email}.`
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Static hosting fallback: launch pre-filled email client and show confirmation
    const mailtoUrl = buildMailtoHref();
    window.location.href = mailtoUrl;
    setSubmittedMode("mailto");
  };

  if (submittedMode) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h2 className="mt-3 text-xl font-bold text-slate-900">
          {submittedMode === "api"
            ? "Message Sent Successfully"
            : "Email Draft Opened"}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Thanks, {name}.{" "}
          {submittedMode === "api"
            ? "Our team received your note and will reply within 1–2 business days."
            : "If your email app did not open automatically, click below to email"}{" "}
          <a
            href={buildMailtoHref()}
            className="font-semibold text-emerald-700 underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedMode(null);
            setMessage("");
          }}
          className="mt-5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
          {errorMsg}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-slate-700">Your Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Lee"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-slate-700">
            Email Address
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold text-slate-700">Topic</span>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
        >
          <option>Tool Feedback / Bug Report</option>
          <option>State Fee or Tax Rate Correction</option>
          <option>New Calculator Request</option>
          <option>Privacy / Advertising Inquiry</option>
        </select>
      </label>

      <label className="block">
        <span className="text-xs font-semibold text-slate-700">Message</span>
        <textarea
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can improve our tools..."
          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        <Mail className="h-4 w-4" />
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
