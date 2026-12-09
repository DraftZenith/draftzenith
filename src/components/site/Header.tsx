import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/get-started", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#FBF4E5]/95 shadow-sm backdrop-blur-md" : "bg-[#FBF4E5]"}`}>
      <div className="container-luxe flex h-[76px] items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <img src="/draft-zenith-logo.jpg" alt="Draft Zenith" width="48" height="48" className="size-12 shrink-0 rounded-full object-contain" />
          <span className="flex flex-col leading-none"><span className="font-serif text-lg font-semibold tracking-[0.12em] text-[#03111E]">DRAFT ZENITH</span><span className="mt-1 text-[9px] uppercase tracking-[0.22em] text-[#B8895A]">Author & creative services</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-4 text-sm 2xl:gap-6">
          {NAV.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{n.label}</Link>)}
        </nav>
        <div className="hidden xl:block">
          <Link to="/get-started" className="inline-flex items-center gap-2 bg-[#03111E] px-5 py-2.5 text-sm font-medium text-[#FBF4E5] transition hover:bg-[#03111E]">Request a Free Assessment</Link>
        </div>
        <button ref={menuButtonRef} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-primary-navigation" className="p-2 text-[#03111E] xl:hidden" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <div id="mobile-primary-navigation" className="border-t border-[#B8895A] bg-[#FBF4E5] xl:hidden">
        <nav aria-label="Mobile navigation" className="container-luxe flex flex-col gap-5 py-6 text-sm">
          {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{n.label}</Link>)}
          <Link to="/get-started" onClick={() => setOpen(false)} className="inline-flex items-center justify-center bg-[#03111E] px-5 py-3 text-sm font-medium text-[#FBF4E5]">Start a Conversation</Link>
        </nav>
      </div>}
    </header>
  );
}
