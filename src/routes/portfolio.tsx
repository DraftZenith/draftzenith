import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { AgencyPageIntro, AssessmentCta } from "@/components/site/AgencyPage";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Selected Work | Draft Zenith" },
    { name: "description", content: "Selected Draft Zenith book discovery, reader engagement, Pinterest and digital presentation projects." },
    { property: "og:title", content: "Selected Work | Draft Zenith" },
    { property: "og:description", content: "Selected Draft Zenith book discovery, reader engagement and author-support projects." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PortfolioPage,
});

function Metric({ value, label }: { value: string; label: string }) {
  return <div className="bg-[#fffaf1] p-4 md:p-5"><p className="font-serif text-3xl text-[#a45d47] tabular-nums md:text-4xl">{value}</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">{label}</p></div>;
}

function EvidenceImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <figure className={`mt-7 overflow-hidden border border-[#ded4c4] bg-white p-3 md:p-5 ${className}`}><img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto max-h-[620px] w-full object-contain"/></figure>;
}

function BookMockup({ src, alt, title }: { src: string; alt: string; title: string }) {
  return <div className="my-6 flex min-h-[260px] items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br from-[#e8e0d2] via-[#f8f4eb] to-[#d6cbbb] px-6 py-8">
    <div className="relative w-[min(230px,72%)] -rotate-2 transition-transform duration-500 hover:rotate-0 hover:scale-[1.03]">
      <div className="absolute -left-3 top-2 h-[98%] w-4 -skew-y-2 rounded-l-sm bg-[#a9a092] shadow-inner"/>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="relative z-10 block max-h-[340px] w-full rounded-r-sm object-contain shadow-[12px_18px_24px_rgba(36,30,22,0.28)]"/>
      <p className="mt-4 text-center font-serif text-sm tracking-wide text-[#45524a]">{title}</p>
    </div>
  </div>;
}

function PortfolioPage() {
  return <SiteLayout>
    <AgencyPageIntro eyebrow="Selected work" title="Selected project work." description="A selection of book campaigns and digital projects, with the work, recorded activity and supporting examples presented together. Figures are snapshots from specific campaigns, not promises of future results." />

    <section id="outback-odyssey" className="bg-[#f2ecdf]">
      <div className="container-luxe py-14 md:py-20">
        <SectionEyebrow>Case study 01 · Pinterest &amp; Goodreads</SectionEyebrow>
        <div className="mt-4 grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-serif text-4xl leading-tight text-[#203a36] md:text-5xl">Outback Odyssey</h2>
            <p className="mt-2 text-sm text-[#6a6b63]">Paul Rushworth-Brown</p>
            <p className="mt-5 text-sm leading-relaxed text-[#555f59]">We developed book-specific Pinterest creative and reader-engagement activity around the novel’s 1950s Australian setting and its themes of migration, identity and belonging. The campaign combined visual distribution with Goodreads discovery, including relevant Listopia placements and a discussion prompt for readers.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="https://www.paulrushworthbrown.com/books" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-[#607961] pb-1 font-medium text-[#263d36]">Explore the book <ArrowUpRight size={14}/></a>
              <a href="https://www.goodreads.com/list/show/181259.Australian_Historical_Fiction" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-[#607961] pb-1 font-medium text-[#263d36]">Goodreads list <ArrowUpRight size={14}/></a>
            </div>
          </div>
          <div>
            <div className="border-b border-[#cbbda9] pb-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8d5945]">Book Recommendations</p>
              <p className="mt-1 text-sm text-[#555f59]">Pinterest reach · two book-specific pins</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-px bg-[#d7cbb7]">
              <Metric value="541" label="Pin A · Views"/>
              <Metric value="266" label="Pin A · Saves"/>
              <Metric value="468" label="Pin B · Views"/>
              <Metric value="257" label="Pin B · Saves"/>
            </div>
            <div className="mt-7 border-b border-[#cbbda9] pb-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8d5945]">Readers Discussion</p>
              <p className="mt-1 text-sm text-[#555f59]">Goodreads Listopia placement and reader engagement</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-px bg-[#d7cbb7] sm:grid-cols-3">
              <Metric value="#1" label="Australian Historical Fiction"/>
              <Metric value="#3" label="Historical Fiction: Australia"/>
              <Metric value="#1" label="Outback Australian Mystery"/>
              <Metric value="~24" label="Discussion comments shown"/>
              <Metric value="~5" label="Readers expressing interest"/>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#626660]">Figures are recorded campaign snapshots. Goodreads list positions can change, and reader discussion, Pinterest activity and book sales are separate measures.</p>
          </div>
        </div>
        <EvidenceImage src="https://static.wixstatic.com/media/eb7cff_d2d84344ddd7452697cc6bf34bb6a36e~mv2.png/v1/fill/w_980%2Ch_647%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_auto/eb7cff_d2d84344ddd7452697cc6bf34bb6a36e~mv2.png" alt="Outback Odyssey by Paul Rushworth-Brown book cover artwork"/>
      </div>
    </section>

    <section className="bg-[#e4e9df]">
      <div className="container-luxe py-14 md:py-20">
        <SectionEyebrow>Case study 02 · Goodreads book discovery</SectionEyebrow>
        <div className="mt-4 grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-serif text-4xl leading-tight text-[#203a36] md:text-5xl">Lead by Legendary Example</h2>
            <p className="mt-2 text-sm text-[#5c675e]">Leadership book · Goodreads Listopia</p>
            <p className="mt-5 text-sm leading-relaxed text-[#536056]">We researched a relevant Goodreads leadership list and positioned the book within that subject context, giving it an opportunity to be encountered by readers already exploring leadership titles. The work focused on relevance between the book’s subject and the readers browsing the list.</p>
            <p className="mt-3 text-xs leading-relaxed text-[#626660]">The screenshot below documents the Goodreads placement. List positions and reader activity can change over time.</p>
          </div>
          <div>
            <BookMockup src="https://static.wixstatic.com/media/8414f8_0cf5da86126d43a8b198c3e87f9a8818~mv2.jpg/v1/fill/w_980%2Ch_1309%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/8414f8_0cf5da86126d43a8b198c3e87f9a8818~mv2.jpg" alt="Lead by Legendary Example by Jay Jacobson book cover" title="Lead by Legendary Example"/>
            <EvidenceImage src="/dz-home/portfolio-goodreads-discovery.jpg" alt="Goodreads Listopia screenshot showing Lead by Legendary Example in a leadership books list" className="mt-0"/>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#f2ecdf]">
      <div className="container-luxe py-14 md:py-20">
        <SectionEyebrow>Case study 03 · Goodreads book presentation</SectionEyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-[#203a36] md:text-4xl">Goodreads Photobook Transformation</h2>
            <h3 className="mt-5 font-serif text-xl">Atlas of Brutalist Architecture</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#555f59]">The first screenshot below shows the Goodreads listing with an average rating of 3.60 from 11 ratings. The second shows 4.50 from 131 ratings on the Photography and Design Books shelf. These are figures visible in the supplied captures; they are not presented as changes caused by this project.</p>
            <div className="mt-6 grid grid-cols-2 gap-px bg-[#d7cbb7]">
              <Metric value="3.60" label="First capture · Average rating"/>
              <Metric value="4.50" label="Second capture · Average rating"/>
              <Metric value="11" label="First capture · Ratings"/>
              <Metric value="131" label="Second capture · Ratings"/>
            </div>
          </div>
          <div>
            <BookMockup src="https://media.fds.fi/product_image/2000/PHA9781838661908_atlas-of-brutalist-architecture.jpg" alt="Atlas of Brutalist Architecture book cover" title="Atlas of Brutalist Architecture"/>
            <div className="grid gap-5 sm:grid-cols-2">
              <EvidenceImage src="/dz-home/goodreads-photography-design-before.png" alt="Original Goodreads Photography and Design Books shelf screenshot, first capture" className="mt-0"/>
              <EvidenceImage src="/dz-home/goodreads-photography-design-after.png" alt="Original Goodreads Photography and Design Books shelf screenshot, second capture" className="mt-0"/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#e4e9df]">
      <div className="container-luxe py-14 md:py-20">
        <SectionEyebrow>Case study 04 · Goodreads book discovery</SectionEyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-[#203a36] md:text-4xl">Through the Lens: National Geographic Greatest Photographs</h2>
            <p className="mt-5 text-sm leading-relaxed text-[#536056]">We reviewed the book’s Goodreads presentation within a photography and design reading context. The supplied captures show the title at position #11 in both screenshots, alongside changes in the displayed rating and list activity.</p>
            <div className="mt-6 grid grid-cols-2 gap-px bg-[#c7d0c4]">
              <Metric value="3.20" label="First capture · Average rating"/>
              <Metric value="4.19" label="Second capture · Average rating"/>
              <Metric value="101" label="First capture · Ratings"/>
              <Metric value="1,198" label="Second capture · Ratings"/>
              <Metric value="23" label="First capture · List score"/>
              <Metric value="251" label="Second capture · List score"/>
              <Metric value="1" label="First capture · Votes"/>
              <Metric value="3" label="Second capture · Votes"/>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#626660]">Figures are transcribed from the supplied Goodreads screenshots. They are not presented as guaranteed or independently attributable results.</p>
          </div>
          <div>
            <BookMockup src="https://i.etsystatic.com/14632810/r/il/3f147e/2880052712/il_fullxfull.2880052712_6ib3.jpg" alt="Through the Lens: National Geographic Greatest Photographs book cover" title="Through the Lens"/>
            <div className="grid gap-5">
              <EvidenceImage src="/dz-home/goodreads-photobook-before.png" alt="Original Goodreads list screenshot for Through the Lens, first capture" className="mt-0"/>
              <EvidenceImage src="/dz-home/goodreads-photobook-after.png" alt="Original Goodreads list screenshot for Through the Lens, second capture" className="mt-0"/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#f2ecdf]">
      <div className="container-luxe py-14 md:py-20">
        <SectionEyebrow>Case study 05 · Book presentation</SectionEyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-serif text-4xl leading-tight text-[#203a36] md:text-5xl">Women Gone WILD</h2>
            <p className="mt-5 text-sm leading-relaxed text-[#555f59]">We created a dedicated online book experience to bring the title, its message and key reader information together. The page gives visitors a clear way to understand the book and continue to the relevant reader and purchase information.</p>
            <a href="https://women-gone-wild-reader-experience.pages.dev" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36]">View book experience <ArrowUpRight size={14}/></a>
          </div>
          <EvidenceImage src="/dz-home/portfolio-women-gone-wild.jpg" alt="Women Gone WILD book and dedicated reader-experience website preview" className="mt-0"/>
        </div>
      </div>
    </section>

    <section className="bg-[#e4e9df]">
      <div className="container-luxe py-14 md:py-20">
        <SectionEyebrow>Case study 06 · Website design</SectionEyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="font-serif text-4xl leading-tight text-[#203a36] md:text-5xl">Kanfmatic Agency</h2>
            <p className="mt-5 text-sm leading-relaxed text-[#536056]">We designed and built the agency website to present the brand clearly, organise its services and give visitors a direct route to learn about the business and make contact.</p>
            <a href="https://kanfmaticagency.online" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36]">Visit live website <ArrowUpRight size={14}/></a>
          </div>
          <EvidenceImage src="/dz-home/portfolio-kanfmatic-agency.jpg" alt="Kanfmatic Agency website homepage preview" className="mt-0"/>
        </div>
      </div>
    </section>

    <AssessmentCta title="Have a project you would like us to look at?"/>
  </SiteLayout>;
}
