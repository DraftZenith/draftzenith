import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { AssessmentCta } from "@/components/site/AgencyPage";
import { SERVICES } from "@/data/services";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Author & Book Services | Draft Zenith" },
    { name: "description", content: "Explore book presentation, reader engagement, translation and author support from Draft Zenith." },
    { property: "og:title", content: "Author & Book Services | Draft Zenith" },
    { property: "og:description", content: "Choose the support your book needs next." },
  ] }),
  component: ServicesPage,
});

const descriptions: Record<string, string> = {
  "Author Branding & Digital Presence": "A professional author identity, website or dedicated book page.",
  "Pinterest Marketing & Book Visibility": "A stronger Pinterest presence that helps relevant readers find your book.",
  "Book Trailers & Visual Promotion": "A professionally produced trailer that brings your book to life.",
  "Book Discovery & Audience Development": "Research and engagement that connect your book with relevant readers.",
  "Media & Professional Recognition": "Press materials and targeted outreach to relevant publications.",
  "Ongoing Author Visibility Management": "Consistent content, publishing and visibility support.",
  "Book Translation": "Human-led translation that carries your book into another language.",
};

function ServicesPage() {
  return <SiteLayout>
    <section className="bg-[#203a36] text-[#f7f1e7]">
      <div className="container-luxe pb-14 pt-36 md:pb-16 md:pt-44">
        <SectionEyebrow tone="light">Our services</SectionEyebrow>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.04] sm:text-5xl md:text-7xl">The Right Support for Your Book.</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#dce4dc] md:text-lg">Clear, practical services to help you present your book, reach readers and grow internationally.</p>
      </div>
    </section>

    <section className="bg-white">
      <div className="container-luxe py-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><SectionEyebrow>Explore what we do</SectionEyebrow><h2 className="mt-3 font-serif text-3xl md:text-4xl">Choose Where to Begin.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-[#596572]">Start with one service. Add more when your goals call for it.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const href = service.category === "Book Translation" ? "/book-translation" : `/services/${service.category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
            const startingPrice = service.packages.length ? Math.min(...service.packages.map(item => item.price)) : null;
            return <article key={service.category} className="flex flex-col border border-[#e4e8e6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md md:p-8">
              <div className="flex items-center justify-between gap-4"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a8752d]">0{index + 1}</span>{startingPrice !== null && <span className="text-xs text-[#596572]">From ${startingPrice}</span>}</div>
              <h3 className="mt-5 font-serif text-2xl text-[#071b2b]">{service.category}</h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#596572]">{descriptions[service.category]}</p>
              <div className="mt-auto pt-6"><Link to={href as "/book-translation"} className="inline-flex items-center gap-2 text-sm font-semibold text-[#071b2b] underline decoration-[#c49a62] underline-offset-4 hover:text-[#a8752d]">Explore service <ArrowUpRight size={15}/></Link></div>
            </article>;
          })}
        </div>
      </div>
    </section>

    <section className="bg-[#f6f7f5]">
      <div className="container-luxe grid gap-6 py-12 md:grid-cols-3 md:py-14">
        <div><SectionEyebrow>Simple to start</SectionEyebrow><h2 className="mt-3 font-serif text-2xl">One clear next step.</h2></div>
        <p className="text-sm leading-relaxed text-[#596572]">Tell us about your book and the result you want. We'll recommend a suitable scope.</p>
        <p className="text-sm leading-relaxed text-[#596572]">You'll receive the deliverables, fee and timing before you decide to proceed.</p>
      </div>
    </section>
    <AssessmentCta title="Tell us what your book needs next."/>
  </SiteLayout>;
}
