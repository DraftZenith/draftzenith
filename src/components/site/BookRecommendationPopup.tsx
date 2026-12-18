import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, LoaderCircle, X } from "lucide-react";

const FORM_ENABLED = import.meta.env.VITE_BOOK_RECOMMENDATION_FORM_ENABLED === "true";
const DISMISSED_KEY = "dz-book-recommendation-dismissed-until";
const DELAY_MS = 5_000;
const DISMISS_DAYS = 14;

export function BookRecommendationPopup() {
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!FORM_ENABLED) return;
    try {
      const until = Number(window.localStorage.getItem(DISMISSED_KEY) || 0);
      if (until > Date.now()) {
        return;
      }
    } catch {
      // If storage is unavailable, the popup still works for this visit.
    }

    const timer = window.setTimeout(() => setVisible(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function closePopup() {
    setVisible(false);
    try {
      window.localStorage.setItem(
        DISMISSED_KEY,
        String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000),
      );
    } catch {
      // Dismissal remains effective for the current mounted page.
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      email: String(form.get("email") ?? "").trim(),
      book_reference: String(form.get("book_reference") ?? "").trim(),
      goal: String(form.get("goal") ?? "").trim(),
      company_website: String(form.get("company_website") ?? "").trim(),
      consent: form.get("consent") === "on",
    };

    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError("Please enter a valid email address.");
      setBusy(false);
      return;
    }
    if (!payload.book_reference || payload.book_reference.length > 2048) {
      setError("Please add your book link or book title.");
      setBusy(false);
      return;
    }
    if (!payload.consent) {
      setError("Please confirm that we may contact you about this request.");
      setBusy(false);
      return;
    }
    if (!payload.goal || payload.goal.length > 1200) {
      setError("Please tell us what you want to achieve with your book.");
      setBusy(false);
      return;
    }

    try {
      const response = await fetch("/api/book-recommendation", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (response.ok && result?.ok) {
        setSuccess(true);
        try {
          window.localStorage.setItem(
            DISMISSED_KEY,
            String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000),
          );
        } catch {
          // The success state remains visible for this visit.
        }
      } else {
        setError(result?.error || "We couldn't submit your request. Please try again.");
      }
    } catch {
      setError("We couldn't connect. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes dz-breathe {
          0%, 100% { transform: translateY(0) scale(1); box-shadow: 0 18px 55px rgba(16, 24, 40, .20); }
          50% { transform: translateY(-4px) scale(1.012); box-shadow: 0 24px 62px rgba(16, 24, 40, .25); }
        }
        @media (prefers-reduced-motion: reduce) {
          .dz-breathe { animation: none !important; }
        }
      `}</style>
      <aside
        aria-label="Free 14-day targeted book recommendation"
        className="dz-breathe fixed bottom-4 right-4 z-[90] w-[min(410px,calc(100vw-2rem))] sm:bottom-7 sm:right-7"
        style={{ animation: "dz-breathe 3.8s ease-in-out infinite" }}
      >
        <div className="relative rounded-2xl border border-[#d9b477]/70 bg-[#111a2b] p-5 text-white shadow-2xl sm:p-6">
          <span aria-hidden="true" className="absolute -bottom-2 right-9 size-4 rotate-45 border-b border-r border-[#d9b477]/70 bg-[#111a2b]" />
          <button
            type="button"
            onClick={closePopup}
            aria-label="Close recommendation form"
            className="absolute right-3 top-3 rounded-full p-2 text-white/65 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d9b477]"
          >
            <X size={17} />
          </button>

          {success ? (
            <div role="status" className="relative space-y-3 pr-5">
              <CheckCircle2 className="text-[#e2bd82]" size={30} />
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#e2bd82]">Request received</p>
              <h2 className="font-serif text-2xl leading-tight">Your book is on our list.</h2>
              <p className="text-sm leading-relaxed text-white/75">
                Thank you. We’ll review the book details and the reader-reach goal you shared for your free 14-day targeted recommendation.
              </p>
              <button type="button" onClick={closePopup} className="pt-1 text-sm font-semibold text-[#e2bd82] underline underline-offset-4">
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 pr-7">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d9b477]/15 text-[#e2bd82]">
                  <BookOpen size={18} />
                </span>
                <span className="rounded-full border border-[#d9b477]/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.16em] text-[#e2bd82]">
                  Free author offer
                </span>
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[.2em] text-[#e2bd82]">14-day targeted book recommendation</p>
              <h2 className="mt-2 max-w-[19rem] font-serif text-[1.7rem] leading-[1.08] sm:text-3xl">
                Help your book reach the readers it was written for.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Tell us a little about your book and your current reader-reach goal. We’ll review it for a free, targeted 14-day recommendation.
              </p>

              <form onSubmit={handleSubmit} className="relative mt-5 space-y-3" noValidate>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-white/85">Your email address</span>
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="min-h-11 w-full rounded-lg border border-white/15 bg-white/[.08] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d9b477] focus:ring-2 focus:ring-[#d9b477]/25"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-white/85">Book link or book title</span>
                  <input
                    type="text"
                    name="book_reference"
                    required
                    maxLength={2048}
                    placeholder="Paste a book link or enter its title"
                    className="min-h-11 w-full rounded-lg border border-white/15 bg-white/[.08] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d9b477] focus:ring-2 focus:ring-[#d9b477]/25"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-white/85">What is your current goal for reaching new readers?</span>
                  <textarea
                    name="goal"
                    required
                    maxLength={1200}
                    rows={3}
                    placeholder="For example: reach readers in a new market, improve discoverability, or connect with readers interested in my subject."
                    className="w-full resize-y rounded-lg border border-white/15 bg-white/[.08] px-3 py-2.5 text-sm leading-relaxed text-white outline-none placeholder:text-white/35 focus:border-[#d9b477] focus:ring-2 focus:ring-[#d9b477]/25"
                  />
                </label>

                <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="dz-company-website">Leave this field empty</label>
                  <input id="dz-company-website" name="company_website" tabIndex={-1} autoComplete="off" />
                </div>

                <label className="flex items-start gap-2 text-[11px] leading-relaxed text-white/70">
                  <input name="consent" type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[#d9b477]" />
                  <span>I agree that Draft Zenith may use these details to review my book and contact me about this recommendation request.</span>
                </label>
                <p className="text-[11px] leading-relaxed text-white/55">
                  By submitting, you agree that Draft Zenith may contact you about this request. Your details will be handled according to our{" "}
                  <a href="/privacy" target="_blank" rel="noreferrer" className="text-[#e2bd82] underline underline-offset-2">Privacy Notice</a>.
                </p>
                {error && <p role="alert" className="rounded-md border border-red-300/30 bg-red-400/10 px-3 py-2 text-xs text-red-100">{error}</p>}
                <button
                  type="submit"
                  disabled={busy}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#d9b477] px-4 py-3 text-sm font-bold text-[#111a2b] transition hover:bg-[#e8c995] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2bd82] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {busy ? <LoaderCircle size={17} className="animate-spin" /> : <>Get my free recommendation <ArrowUpRight size={17} /></>}
                  {busy ? "Submitting…" : ""}
                </button>
              </form>
              <p className="mt-3 text-center text-[10px] tracking-wide text-white/45">No lengthy questionnaire. Just three details.</p>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
