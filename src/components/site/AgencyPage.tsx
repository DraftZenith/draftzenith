import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/site/Layout";

export function HeroPinterestLink() {
  return (
    <a
      href="https://www.pinterest.com/Draftzenith/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm text-current transition hover:opacity-80"
      aria-label="Pinterest — Draft Zenith"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="#E60023">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.43 7.627 11.176-.105-.949-.2-2.404.042-3.441.219-.938 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.669.967-2.916 2.171-2.916 1.024 0 1.518.77 1.518 1.693 0 1.031-.656 2.571-.994 4.004-.283 1.197.6 2.172 1.78 2.172 2.136 0 3.777-2.252 3.777-5.501 0-2.877-2.067-4.887-5.019-4.887-3.418 0-5.425 2.565-5.425 5.216 0 1.034.398 2.143.894 2.746.098.12.112.225.083.347l-.331 1.345c-.053.217-.174.263-.401.159-1.499-.698-2.436-2.89-2.436-4.65 0-3.786 2.75-7.26 7.929-7.26 4.164 0 7.402 2.967 7.402 6.931 0 4.137-2.608 7.466-6.227 7.466-1.216 0-2.36-.632-2.75-1.379l-.748 2.853c-.27 1.039-1.002 2.341-1.492 3.135A12 12 0 1 0 12 0z"/>
      </svg>
      <span>Pinterest</span>
    </a>
  );
}

export function AgencyPageIntro({ eyebrow, title, description }: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-[#203a36] text-[#f7f1e7]">
      <div className="container-luxe pb-16 pt-36 md:pb-20 md:pt-48">
        <div className="max-w-4xl space-y-6">
          <SectionEyebrow tone="light">{eyebrow}</SectionEyebrow>
          <h1 className="font-serif text-4xl leading-[1.05] text-balance sm:text-5xl md:text-7xl">{title}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#dce4dc] md:text-lg">{description}</p>\n          <HeroPinterestLink />
        </div>
      </div>
    </section>
  );
}

export function AssessmentCta({ title = "Tell us what you want to improve." }: { title?: string }) {
  return (
    <section className="bg-[#243c39] text-[#f7f1e7]">
      <div className="container-luxe flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end md:py-20">
        <div className="max-w-3xl space-y-4">
          <SectionEyebrow tone="light">Start a conversation</SectionEyebrow>
          <h2 className="font-serif text-3xl leading-tight text-balance md:text-5xl">{title}</h2>
          <p className="max-w-2xl leading-relaxed text-[#dce4dc]">
            Tell us about your book, what is already in place and where you would like help. We will review your request and discuss sensible next steps.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0 bg-[#d9b477] text-[#203a36] hover:bg-[#e8c994]">
          <Link to="/get-started">Request an assessment <ArrowRight /></Link>
        </Button>
      </div>
    </section>
  );
}
