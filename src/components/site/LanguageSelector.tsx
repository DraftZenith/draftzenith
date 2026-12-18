import { useEffect, useState } from "react";
import { LOCALE_DEFINITIONS, normalizeLocale, resolvePreferredLocale, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "draft-zenith-locale";

const LABELS: Record<Locale, Record<string, string>> = {
  en: { home: "Home", about: "About", services: "Services", pricing: "Pricing", portfolio: "Portfolio", process: "How It Works", contact: "Contact", translation: "Book Translation", allServices: "All Services", translationService: "Translation service", quote: "Request a quote", assessment: "Request a Free Assessment", language: "Language", footerIntro: "Author services and creative visibility support for authors and artists. We bring branding, digital presentation, audience discovery and professional outreach together around your goals.", requestAssessment: "Request an assessment", explore: "Explore", ourServices: "Our services", contactHeading: "Contact", contactIntro: "Tell us about your book, author brand or creative project.", contactDraftZenith: "Contact Draft Zenith", privacyNotice: "Privacy Notice" },
  es: { home: "Inicio", about: "Acerca de", services: "Servicios", pricing: "Precios", portfolio: "Portafolio", process: "Cómo funciona", contact: "Contacto", translation: "Traducción de libros", allServices: "Todos los servicios", translationService: "Servicio de traducción", quote: "Solicitar presupuesto", assessment: "Solicitar evaluación gratuita", language: "Idioma", requestAssessment: "Solicitar uma avaliação", explore: "Explorar", ourServices: "Nossos serviços", contactHeading: "Contato", contactIntro: "Conte-nos sobre seu livro, sua marca de autor ou seu projeto criativo.", contactDraftZenith: "Fale com a Draft Zenith", privacyNotice: "Aviso de privacidade", footerIntro: "Servicios para autores y apoyo a la visibilidad creativa de escritores y artistas. Reunimos estrategia de marca, presentación digital, descubrimiento de públicos y difusión profesional en torno a tus objetivos.", requestAssessment: "Solicitar una evaluación", explore: "Explorar", ourServices: "Nuestros servicios", contactHeading: "Contacto", contactIntro: "Cuéntanos sobre tu libro, tu marca de autor o tu proyecto creativo.", contactDraftZenith: "Contactar con Draft Zenith", privacyNotice: "Aviso de privacidad" },
  fr: { home: "Accueil", about: "À propos", services: "Services", pricing: "Tarifs", portfolio: "Portfolio", process: "Comment ça marche", contact: "Contact", translation: "Traduction de livres", allServices: "Tous les services", translationService: "Service de traduction", quote: "Demander un devis", assessment: "Demander une évaluation gratuite", language: "Langue", footerIntro: "Services aux auteurs et accompagnement de la visibilité créative des écrivains et artistes. Nous réunissons identité de marque, présentation numérique, découverte de publics et communication professionnelle autour de vos objectifs.", requestAssessment: "Demander une évaluation", explore: "Explorer", ourServices: "Nos services", contactHeading: "Contact", contactIntro: "Parlez-nous de votre livre, de votre marque d’auteur ou de votre projet créatif.", contactDraftZenith: "Contacter Draft Zenith", privacyNotice: "Avis de confidentialité" },
  de: { home: "Startseite", about: "Über uns", services: "Leistungen", pricing: "Preise", portfolio: "Portfolio", process: "So funktioniert es", contact: "Kontakt", translation: "Buchübersetzung", allServices: "Alle Leistungen", translationService: "Übersetzungsservice", quote: "Angebot anfordern", assessment: "Kostenlose Einschätzung anfordern", language: "Sprache", footerIntro: "Autorenservices und Unterstützung für die kreative Sichtbarkeit von Autorinnen, Autoren und Kunstschaffenden. Wir verbinden Markenaufbau, digitale Präsentation, Zielgruppenfindung und professionelle Öffentlichkeitsarbeit mit Ihren Zielen.", requestAssessment: "Einschätzung anfordern", explore: "Entdecken", ourServices: "Unsere Leistungen", contactHeading: "Kontakt", contactIntro: "Erzählen Sie uns von Ihrem Buch, Ihrer Autorenmarke oder Ihrem Kreativprojekt.", contactDraftZenith: "Draft Zenith kontaktieren", privacyNotice: "Datenschutzhinweis" },
  pt: { home: "Início", about: "Sobre", services: "Serviços", pricing: "Preços", portfolio: "Portfólio", process: "Como funciona", contact: "Contato", translation: "Tradução de livros", allServices: "Todos os serviços", translationService: "Serviço de tradução", quote: "Solicitar orçamento", assessment: "Solicitar avaliação gratuita", language: "Idioma", footerIntro: "Serviços para autores e apoio à visibilidade criativa de escritores e artistas. Reunimos identidade de marca, apresentação digital, descoberta de público e divulgação profissional em torno dos seus objetivos.", requestAssessment: "Solicitar uma avaliação", explore: "Explorar", ourServices: "Nossos serviços", contactHeading: "Contato", contactIntro: "Conte-nos sobre seu livro, sua marca de autor ou seu projeto criativo.", contactDraftZenith: "Fale com a Draft Zenith", privacyNotice: "Aviso de privacidade" },
  zh: { home: "首页", about: "关于我们", services: "服务", pricing: "价格", portfolio: "作品集", process: "服务流程", contact: "联系", translation: "图书翻译", allServices: "全部服务", translationService: "翻译服务", quote: "申请报价", assessment: "申请免费评估", language: "语言", footerIntro: "为作者提供专业服务，并帮助作家和艺术家提升创意作品的可见度。我们围绕您的目标整合品牌建设、数字展示、受众发现和专业推广。", requestAssessment: "申请评估", explore: "探索", ourServices: "我们的服务", contactHeading: "联系", contactIntro: "请告诉我们您的书籍、作者品牌或创意项目。", contactDraftZenith: "联系 Draft Zenith", privacyNotice: "隐私声明" },
  hi: { home: "होम", about: "हमारे बारे में", services: "सेवाएँ", pricing: "मूल्य", portfolio: "पोर्टफोलियो", process: "यह कैसे काम करता है", contact: "संपर्क", translation: "पुस्तक अनुवाद", allServices: "सभी सेवाएँ", translationService: "अनुवाद सेवा", quote: "मूल्य पूछें", assessment: "निःशुल्क मूल्यांकन का अनुरोध करें", language: "भाषा", footerIntro: "लेखकों के लिए सेवाएँ और लेखकों तथा कलाकारों की रचनात्मक पहचान को दृश्यता देने में सहायता। हम आपके लक्ष्यों के अनुरूप ब्रांडिंग, डिजिटल प्रस्तुति, पाठक खोज और पेशेवर संपर्क को एक साथ जोड़ते हैं।", requestAssessment: "मूल्यांकन का अनुरोध करें", explore: "देखें", ourServices: "हमारी सेवाएँ", contactHeading: "संपर्क", contactIntro: "अपनी पुस्तक, लेखक ब्रांड या रचनात्मक परियोजना के बारे में हमें बताएँ।", contactDraftZenith: "Draft Zenith से संपर्क करें", privacyNotice: "गोपनीयता सूचना" },
  ja: { home: "ホーム", about: "概要", services: "サービス", pricing: "料金", portfolio: "実績", process: "ご利用の流れ", contact: "お問い合わせ", translation: "書籍翻訳", allServices: "すべてのサービス", translationService: "翻訳サービス", quote: "見積もりを依頼", assessment: "無料アセスメントを依頼", language: "言語", footerIntro: "作家やアーティスト向けのサービスと、創作活動の認知向上を支援します。ブランディング、デジタルでの紹介、読者との接点づくり、専門的な広報活動を目標に合わせて組み合わせます。", requestAssessment: "アセスメントを依頼", explore: "見る", ourServices: "サービス", contactHeading: "お問い合わせ", contactIntro: "書籍、著者ブランド、またはクリエイティブプロジェクトについてお聞かせください。", contactDraftZenith: "Draft Zenithに連絡", privacyNotice: "プライバシー通知" },
  it: { home: "Home", about: "Chi siamo", services: "Servizi", pricing: "Prezzi", portfolio: "Portfolio", process: "Come funziona", contact: "Contatti", translation: "Traduzione di libri", allServices: "Tutti i servizi", translationService: "Servizio di traduzione", quote: "Richiedi un preventivo", assessment: "Richiedi una valutazione gratuita", language: "Lingua", footerIntro: "Servizi per autori e supporto alla visibilità creativa di scrittori e artisti. Riuniamo branding, presentazione digitale, scoperta del pubblico e comunicazione professionale intorno ai tuoi obiettivi.", requestAssessment: "Richiedi una valutazione", explore: "Esplora", ourServices: "I nostri servizi", contactHeading: "Contatti", contactIntro: "Raccontaci del tuo libro, del tuo brand d’autore o del tuo progetto creativo.", contactDraftZenith: "Contatta Draft Zenith", privacyNotice: "Informativa sulla privacy" },
  ar: { home: "الرئيسية", about: "من نحن", services: "الخدمات", pricing: "الأسعار", portfolio: "الأعمال", process: "كيف نعمل", contact: "اتصل بنا", translation: "ترجمة الكتب", allServices: "جميع الخدمات", translationService: "خدمة الترجمة", quote: "اطلب عرض سعر", assessment: "اطلب تقييماً مجانياً", language: "اللغة", footerIntro: "خدمات للمؤلفين ودعم الظهور الإبداعي للكتّاب والفنانين. نجمع بين بناء العلامة التجارية والعرض الرقمي واكتشاف الجمهور والتواصل المهني بما يخدم أهدافك.", requestAssessment: "اطلب تقييماً", explore: "استكشف", ourServices: "خدماتنا", contactHeading: "اتصل بنا", contactIntro: "أخبرنا عن كتابك أو علامتك كمؤلف أو مشروعك الإبداعي.", contactDraftZenith: "تواصل مع Draft Zenith", privacyNotice: "إشعار الخصوصية" },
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
