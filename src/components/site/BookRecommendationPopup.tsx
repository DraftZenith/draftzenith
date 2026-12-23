import { useEffect, useState } from "react";
import { X, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function BookRecommendationPopup() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState("");
  const [bookTitle, setBookTitle] = useState("");
  const [bookLink, setBookLink] = useState("");
  const [mainGoal, setMainGoal] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("dz-book-recommendation-dismissed") === "1") {
        setDismissed(true);
        return;
      }
    } catch {}
    const timer = window.setTimeout(() => setOpen(true), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  function closePopup() {
    setOpen(false);
    setDismissed(true);
    try { sessionStorage.setItem("dz-book-recommendation-dismissed", "1"); } catch {}
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (website.trim()) return;
    if (!consent) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const { error } = await supabase.from("book_recommendation_leads").insert({
      email: email.trim().toLowerCase(),
      book_title: bookTitle.trim(),
      book_link: bookLink.trim() || null,
      main_goal: mainGoal.trim(),
      consent: true,
    });
    if (error) {
      console.error("[Book recommendation request]", error);
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  return (
    <>
      {!open && dismissed && (
        <button
          type="button"
          onClick={() => { setOpen(true); setDismissed(false); }}
          className="fixed left-0 top-1/2 z-[58] -translate-y-1/2 rounded-r-xl border border-l-0 border-primary/40 bg-background/95 px-3 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground shadow-xl backdrop-blur hover:bg-card"
          aria-label="Open free book recommendation offer"
        >
          <span className="[writing-mode:vertical-rl] rotate-180">Free book campaign</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/65 px-4 py-8 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="dz-popup-title">
          <div className="relative my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-primary/25 bg-background shadow-2xl">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <button type="button" onClick={closePopup} aria-label="Close offer" className="absolute right-4 top-4 z-10 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground">
              <X size={18} />
            </button>

            <div className="p-6 pt-9 sm:p-8 sm:pt-10">
              {status === "success" ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto mb-4 text-primary" size={42} />
                  <h2 className="font-serif text-2xl text-foreground">Your book is in the picture.</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">Thank you. Our team has received your request for the free 14-day targeted book-recommendation campaign. We’ll review the details and contact you by email.</p>
                  <button type="button" onClick={closePopup} className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Close</button>
                </div>
              ) : (
                <>
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    <Sparkles size={13} /> Complimentary 14-day campaign
                  </div>
                  <h2 id="dz-popup-title" className="max-w-sm font-serif text-3xl leading-tight text-foreground sm:text-4xl">Put your book in front of the right readers.</h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Request a free 14-day targeted book-recommendation campaign and introduce your book to readers interested in its subject and message.</p>

                  <form onSubmit={submit} className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="dz-lead-email" className="mb-1.5 block text-xs font-medium text-foreground">Your email</label>
                      <input id="dz-lead-email" type="email" required maxLength={320} autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    </div>
                    <div>
                      <label htmlFor="dz-lead-title" className="mb-1.5 block text-xs font-medium text-foreground">Book title</label>
                      <input id="dz-lead-title" required maxLength={200} value={bookTitle} onChange={e => setBookTitle(e.target.value)} placeholder="Title of your book" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    </div>
                    <div>
                      <label htmlFor="dz-lead-link" className="mb-1.5 block text-xs font-medium text-foreground">Book link <span className="text-muted-foreground">(optional)</span></label>
                      <input id="dz-lead-link" type="url" maxLength={1000} value={bookLink} onChange={e => setBookLink(e.target.value)} placeholder="Amazon or publisher page" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    </div>
                    <div>
                      <label htmlFor="dz-lead-goal" className="mb-1.5 block text-xs font-medium text-foreground">What would you most like to achieve?</label>
                      <textarea id="dz-lead-goal" required maxLength={500} rows={2} value={mainGoal} onChange={e => setMainGoal(e.target.value)} placeholder="Tell us briefly about the readers you want to reach." className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    </div>

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="dz-lead-website">Website</label>
                      <input id="dz-lead-website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs leading-5 text-muted-foreground">
                      <input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-0.5 accent-primary" />
                      I agree that Draft Zenith may use these details to review my request and contact me about this campaign.
                    </label>

                    {status === "error" && <p role="alert" className="text-xs text-red-600">We couldn’t submit your request. Please check the details and try again.</p>}
                    <button type="submit" disabled={status === "sending"} className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
                      {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending request…</> : "Request my free campaign"}
                    </button>
                    <p className="text-center text-[10px] leading-4 text-muted-foreground">No payment required. Your details are used only to respond to this request.</p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
