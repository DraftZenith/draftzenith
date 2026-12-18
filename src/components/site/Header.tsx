import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { LanguageSelector, useSiteLocale } from "./LanguageSelector";

const BEFORE_SERVICES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
] as const;

const AFTER_SERVICES = [
  { to: "/pricing", label: "Pricing" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/get-started", label: "Contact" },
] as const;

export function Header() {
  const { t } = useSiteLocale();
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
          <span className="flex flex-col leading-none"><span className="font-serif text-lg font-semibold tracking-[0.12em] text-[#03111E]">DRAFT ZENITH</span><span className="mt-1 text-[9px] uppercase tracking-[0.22em] text-[#B8895A]">Author &amp; creative services</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-4 text-sm 2xl:gap-6">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{t("home")}</Link><Link to="/about" activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{t("about")}</Link>
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[#03111E] transition-colors hover:text-[#B8895A]">
              {t("services")} <ChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden="true"/>
            </summary>
            <div className="absolute left-0 top-full z-50 mt-3 hidden min-w-52 border border-[#B8895A]/50 bg-[#FBF4E5] p-2 shadow-lg group-open:block">
              <Link to="/services" className="block px-3 py-2.5 text-sm text-[#03111E] hover:bg-[#f4e8d0]" activeProps={{ className: "font-semibold text-[#8a613a]" }}>{t("allServices")}</Link>
            </div>
          </details>
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[#03111E] transition-colors hover:text-[#B8895A]">
              {t("translation")} <ChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden="true"/>
            </summary>
            <div className="absolute left-0 top-full z-50 mt-3 hidden min-w-56 border border-[#B8895A]/50 bg-[#FBF4E5] p-2 shadow-lg group-open:block">
              <Link to="/book-translation" className="block px-3 py-2.5 text-sm text-[#03111E] hover:bg-[#f4e8d0]">{t("translationService")}</Link>
              <Link to="/get-started" search={{ service: "Book Translation" }} className="block px-3 py-2.5 text-sm text-[#03111E] hover:bg-[#f4e8d0]">{t("quote")}</Link>
            </div>
          </details>
          <Link to="/pricing" activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{t("pricing")}</Link><Link to="/portfolio" activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{t("portfolio")}</Link><Link to="/how-it-works" activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{t("process")}</Link><Link to="/get-started" activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E] transition-colors hover:text-[#B8895A]">{t("contact")}</Link>
        </nav>
        <div className="hidden xl:flex items-center gap-3">
          <LanguageSelector />
          <Link to="/get-started" className="inline-flex items-center gap-2 bg-[#03111E] px-5 py-2.5 text-sm font-medium text-[#FBF4E5] transition hover:bg-[#03111E]">{t("assessment")}</Link>
        </div>
        <button ref={menuButtonRef} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-primary-navigation" className="p-2 text-[#03111E] xl:hidden" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <div id="mobile-primary-navigation" className="border-t border-[#B8895A] bg-[#FBF4E5] xl:hidden">
        <nav aria-label="Mobile navigation" className="container-luxe flex flex-col gap-5 py-6 text-sm">
          <LanguageSelector />
          <Link to="/" onClick={() => setOpen(false)} activeOptions={{ exact: true }} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{t("home")}</Link><Link to="/about" onClick={() => setOpen(false)} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{t("about")}</Link>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[#03111E]">
              {t("services")} <ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden="true"/>
            </summary>
            <div className="mt-3 flex flex-col gap-4 border-l border-[#B8895A]/50 pl-4">
              <Link to="/services" onClick={() => setOpen(false)} className="text-[#03111E]">{t("allServices")}</Link>
            </div>
          </details>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[#03111E]">
              {t("translation")} <ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden="true"/>
            </summary>
            <div className="mt-3 flex flex-col gap-4 border-l border-[#B8895A]/50 pl-4">
              <Link to="/book-translation" onClick={() => setOpen(false)} className="text-[#03111E]">{t("translationService")}</Link>
              <Link to="/get-started" search={{ service: "Book Translation" }} onClick={() => setOpen(false)} className="text-[#03111E]">{t("quote")}</Link>
            </div>
          </details>
          <Link to="/pricing" onClick={() => setOpen(false)} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{t("pricing")}</Link><Link to="/portfolio" onClick={() => setOpen(false)} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{t("portfolio")}</Link><Link to="/how-it-works" onClick={() => setOpen(false)} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{t("process")}</Link><Link to="/get-started" onClick={() => setOpen(false)} activeProps={{ className: "text-[#B8895A]" }} className="text-[#03111E]">{t("contact")}</Link>
          <Link to="/get-started" onClick={() => setOpen(false)} className="inline-flex items-center justify-center bg-[#03111E] px-5 py-3 text-sm font-medium text-[#FBF4E5]">{t("assessment")}</Link>
        </nav>
      </div>}
    </header>
  );
}
