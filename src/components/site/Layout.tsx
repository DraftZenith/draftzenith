import { Header } from "./Header";
import { Footer } from "./Footer";
import { BookRecommendationPopup } from "./BookRecommendationPopup";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
      <BookRecommendationPopup />
    </div>
  );
}

export function SectionEyebrow({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "light" }) {
  return (
    <div className={`flex items-center gap-3 text-xs uppercase tracking-[0.3em] ${tone === "light" ? "text-[#d9b477]" : "text-primary"}`}>
      
      {children}
    </div>
  );
}