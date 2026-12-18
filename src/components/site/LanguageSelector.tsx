import { useEffect, useState } from "react";
import { LOCALE_DEFINITIONS, normalizeLocale, resolvePreferredLocale, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "draft-zenith-locale";

const LABELS: Record<Locale, Record<string, string>> = {
  en: { home: "Home", about: "About", services: "Services", pricing: "Pricing", portfolio: "Portfolio", process: "How It Works", contact: "Contact", translation: "Book Translation", allServices: "All Services", translationService: "Translation service", quote: "Request a quote", assessment: "Request a Free Assessment", language: "Language" },
  es: { home: "Inicio", about: "Acerca de", services: "Servicios", pricing: "Precios", portfolio: "Portafolio", process: "Cómo funciona", contact: "Contacto", translation: "Traducción de libros", allServices: "Todos los servicios", translationService: "Servicio de traducción", quote: "Solicitar presupuesto", assessment: "Solicitar evaluación gratuita", language: "Idioma" },
  fr: { home: "Accueil", about: "À propos", services: "Services", pricing: "Tarifs", portfolio: "Portfolio", process: "Comment ça marche", contact: "Contact", translation: "Traduction de livres", allServices: "Tous les services", translationService: "Service de traduction", quote: "Demander un devis", assessment: "Demander une évaluation gratuite", language: "Langue" },
  de: { home: "Startseite", about: "Über uns", services: "Leistungen", pricing: "Preise", portfolio: "Portfolio", process: "So funktioniert es", contact: "Kontakt", translation: "Buchübersetzung", allServices: "Alle Leistungen", translationService: "Übersetzungsservice", quote: "Angebot anfordern", assessment: "Kostenlose Einschätzung anfordern", language: "Sprache" },
  pt: { home: "Início", about: "Sobre", services: "Serviços", pricing: "Preços", portfolio: "Portfólio", process: "Como funciona", contact: "Contato", translation: "Tradução de livros", allServices: "Todos os serviços", translationService: "Serviço de tradução", quote: "Solicitar orçamento", assessment: "Solicitar avaliação gratuita", language: "Idioma" },
  zh: { home: "首页", about: "关于我们", services: "服务", pricing: "价格", portfolio: "作品集", process: "服务流程", contact: "联系", translation: "图书翻译", allServices: "全部服务", translationService: "翻译服务", quote: "申请报价", assessment: "申请免费评估", language: "语言" },
  hi: { home: "होम", about: "हमारे बारे में", services: "सेवाएँ", pricing: "मूल्य", portfolio: "पोर्टफोलियो", process: "यह कैसे काम करता है", contact: "संपर्क", translation: "पुस्तक अनुवाद", allServices: "सभी सेवाएँ", translationService: "अनुवाद सेवा", quote: "मूल्य पूछें", assessment: "निःशुल्क मूल्यांकन का अनुरोध करें", language: "भाषा" },
  ja: { home: "ホーム", about: "概要", services: "サービス", pricing: "料金", portfolio: "実績", process: "ご利用の流れ", contact: "お問い合わせ", translation: "書籍翻訳", allServices: "すべてのサービス", translationService: "翻訳サービス", quote: "見積もりを依頼", assessment: "無料アセスメントを依頼", language: "言語" },
  it: { home: "Home", about: "Chi siamo", services: "Servizi", pricing: "Prezzi", portfolio: "Portfolio", process: "Come funziona", contact: "Contatti", translation: "Traduzione di libri", allServices: "Tutti i servizi", translationService: "Servizio di traduzione", quote: "Richiedi un preventivo", assessment: "Richiedi una valutazione gratuita", language: "Lingua" },
  ar: { home: "الرئيسية", about: "من نحن", services: "الخدمات", pricing: "الأسعار", portfolio: "الأعمال", process: "كيف نعمل", contact: "اتصل بنا", translation: "ترجمة الكتب", allServices: "جميع الخدمات", translationService: "خدمة الترجمة", quote: "اطلب عرض سعر", assessment: "اطلب تقييماً مجانياً", language: "اللغة" },
};

export function useSiteLocale() {
  const [locale, setLocale] = useState<Locale>("en");
  useEffect(() => {
    let selected: Locale | null = null;
    selected = normalizeLocale(new URLSearchParams(window.location.search).get("lang"));
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!selected && stored && LOCALE_DEFINITIONS.some((item) => item.code === stored)) selected = stored as Locale;
    } catch { /* Storage may be unavailable. */ }
    const next = selected ?? resolvePreferredLocale(navigator.languages?.length ? navigator.languages : [navigator.language]);
    setLocale(next);
  }, []);
  useEffect(() => {
    const syncLocale = (event: Event) => {
      const next = (event as CustomEvent<Locale>).detail;
      if (LOCALE_DEFINITIONS.some((item) => item.code === next)) setLocale(next);
    };
    window.addEventListener("draftzenith:locale-change", syncLocale);
    return () => window.removeEventListener("draftzenith:locale-change", syncLocale);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  const changeLocale = (next: Locale) => {
    setLocale(next);
    window.dispatchEvent(new CustomEvent("draftzenith:locale-change", { detail: next }));
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* URL selection still applies. */ }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState(window.history.state, "", url);
    } catch { /* Selection still applies for this visit. */ }
  };
  const t = (key: string) => LABELS[locale][key] ?? LABELS.en[key] ?? key;
  return { locale, changeLocale, t };
}

export function LanguageSelector() {
  const { locale, changeLocale, t } = useSiteLocale();
  return (
    <label className="inline-flex items-center gap-2 text-xs text-[#03111E]">
      <span className="sr-only">{t("language")}</span>
      <select aria-label={t("language")} value={locale} onChange={(event) => changeLocale(event.target.value as Locale)} className="max-w-32 rounded border border-[#B8895A]/60 bg-transparent px-2 py-2 text-xs">
        {LOCALE_DEFINITIONS.map((item) => <option key={item.code} value={item.code}>{item.nativeName}</option>)}
      </select>
    </label>
  );
}
