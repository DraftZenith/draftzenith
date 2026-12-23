import { useEffect, useState } from "react";
import { X, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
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

  const serif: React.CSSProperties = { fontFamily: '"Times New Roman", Times, serif' };
  const field = "w-full rounded-lg border border-[#c9c0b2] bg-white px-3.5 py-2.5 text-[14px] text-[#18283a] outline-none transition placeholder:text-[#8c887f] focus:border-[#a97842] focus:ring-2 focus:ring-[#a97842]/15";
  const label = "mb-1 block text-[12px] font-semibold tracking-wide text-[#29384a]";

  return (
    <>
      {!open && dismissed && (
        <button
          type="button"
          onClick={() => { setOpen(true); setDismissed(false); }}
          className="fixed left-0 top-1/2 z-[58] -translate-y-1/2 rounded-r-lg border border-l-0 border-[#b58a55] bg-[#17283b] px-3 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#fffaf1] shadow-xl hover:bg-[#263c53]"
          style={serif}
          aria-label="Open free international book recommendation offer"
        >
          <span className="[writing-mode:vertical-rl] rotate-180">Free 14-day offer</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#101923]/75 px-3 py-5 sm:px-5 sm:py-8" role="dialog" aria-modal="true" aria-labelledby="dz-popup-title">
          <div className="relative my-auto w-full max-w-[510px] overflow-hidden border border-[#b58a55]/70 bg-[#f7f3eb] shadow-[0_24px_80px_rgba(0,0,0,0.38)]" style={serif}>
            <button type="button" onClick={closePopup} aria-label="Close offer" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-[#d8cfc1] bg-[#f7f3eb] text-[#29384a] transition hover:bg-white">
              <X size={18} />
            </button>

            <div className="bg-[#17283b] px-6 pb-6 pt-7 text-center text-[#fffaf1] sm:px-9 sm:pb-7 sm:pt-8">
              <div className="mb-3 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#d7b27f]">
                <span className="h-px w-8 bg-[#b58a55]" />
                A Draft Zenith invitation
                <span className="h-px w-8 bg-[#b58a55]" />
              </div>
              <p className="mb-1 text-[13px] uppercase tracking-[0.18em] text-[#e5c99f]">Free 14-day offer</p>
              <h2 id="dz-popup-title" className="mx-auto max-w-[410px] text-[34px] font-bold leading-[0.99] tracking-[-0.035em] sm:text-[42px]">
                14 Days of Free International Book Recommendations
              </h2>
              <div className="mx-auto mb-3 mt-4 h-[2px] w-16 bg-[#b58a55]" />
              <p className="mx-auto max-w-[370px] text-[15px] leading-[1.35] text-[#f1e8d9] sm:text-[16px]">
                Introduce your book to readers around the world who are interested in its subject and message.
              </p>
            </div>

            <div className="px-5 pb-5 pt-4 sm:px-8 sm:pb-7 sm:pt-5">
              {status === "success" ? (
                <div className="py-7 text-center text-[#17283b]">
                  <CheckCircle2 className="mx-auto mb-3 text-[#9a713e]" size={38} />
                  <h3 className="text-[26px] font-bold">Your request is received.</h3>
                  <p className="mx-auto mt-2 max-w-sm text-[15px] leading-6 text-[#5c5b56]">Thank you. Our team will review your book and contact you by email about the free 14-day international recommendation campaign.</p>
                  <button type="button" onClick={closePopup} className="mt-5 border border-[#17283b] bg-[#17283b] px-7 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#263c53]">Close</button>
                </div>
              ) : (
                <>
                  <div className="mb-3 text-center">
                    <p className="text-[15px] font-bold text-[#17283b]">Put your book before new readers.</p>
                    <p className="mt-0.5 text-[12px] text-[#6b665e]">Share a few details to request your complimentary campaign.</p>
                  </div>

                  <form onSubmit={submit} className="space-y-2.5">
                    <div>
                      <label htmlFor="dz-lead-email" className={label}>Email address</label>
                      <input id="dz-lead-email" type="email" required maxLength={320} autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className={field} />
                    </div>
                    <div>
                      <label htmlFor="dz-lead-title" className={label}>Book title</label>
                      <input id="dz-lead-title" required maxLength={200} value={bookTitle} onChange={e => setBookTitle(e.target.value)} placeholder="Enter your book title" className={field} />
                    </div>
                    <div>
                      <label htmlFor="dz-lead-link" className={label}>Book link <span className="font-normal text-[#777168]">(optional)</span></label>
                      <input id="dz-lead-link" type="url" maxLength={1000} value={bookLink} onChange={e => setBookLink(e.target.value)} placeholder="Amazon or publisher link" className={field} />
                    </div>
                    <div>
                      <label htmlFor="dz-lead-goal" className={label}>What would you like this campaign to achieve?</label>
                      <textarea id="dz-lead-goal" required maxLength={500} rows={2} value={mainGoal} onChange={e => setMainGoal(e.target.value)} placeholder="Briefly tell us about the readers you want to reach." className={field + " resize-y"} />
                    </div>

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="dz-lead-website">Website</label>
                      <input id="dz-lead-website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
                    </div>

                    <label className="flex items-start gap-2 text-[11px] leading-[1.35] text-[#625e57]">
                      <input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-0.5 accent-[#9a713e]" />
                      I agree that Draft Zenith may use these details to review my request and contact me about this campaign.
                    </label>

                    {status === "error" && <p role="alert" className="text-[12px] text-red-700">We couldn’t submit your request. Please check the details and try again.</p>}
                    <button type="submit" disabled={status === "sending"} className="flex w-full items-center justify-center gap-2 bg-[#a97842] px-5 py-3 text-[16px] font-bold text-white shadow-sm transition hover:bg-[#8e6337] disabled:cursor-not-allowed disabled:opacity-60">
                      {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Claim My Free 14-Day Campaign <ArrowRight size={17} /></>}
                    </button>
                    <p className="text-center text-[10px] text-[#777168]">Free to request. No payment details required.</p>
                  </form>
                </>
              )}
            </div>
            <div className="h-[5px] bg-[#b58a55]" />
          </div>
        </div>
      )}
    </>
  );
}
