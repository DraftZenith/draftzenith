import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { AgencyPageIntro, AssessmentCta } from "@/components/site/AgencyPage";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Selected Work | Draft Zenith" },
    { name: "description", content: "Explore selected Draft Zenith book campaigns, reader engagement and author-support projects." },
    { property: "og:title", content: "Selected Work | Draft Zenith" },
    { property: "og:description", content: "Selected Draft Zenith book campaigns and author-support projects." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return <SiteLayout>
    <AgencyPageIntro eyebrow="Selected work" title="Selected project work." description="These examples show campaign design, Pinterest activity and reader discussion from selected projects. Results vary by book, audience and timing." />

    <section className="bg-[#f2ecdf]">
      <div className="container-luxe py-14 md:py-20">
        <div className="mb-9 max-w-3xl">
          <SectionEyebrow>Books &amp; digital projects</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#203a36] md:text-5xl">A closer look at selected work.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5b625b]">Explore selected books, reader-engagement examples and website projects. Each preview links to the relevant book discussion or live project where available.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <article className="group overflow-hidden border border-[#ded4c4] bg-[#fffaf1] shadow-sm">
            <div className="p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a45d47]">Reader discussion · Pinterest</p>
              <h3 className="mt-2 font-serif text-2xl text-[#203a36]">Outback Odyssey</h3>
              <p className="mt-2 text-xs text-[#6a6b63]">Paul Rushworth-Brown</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5b625b]">We developed visual content around the novel’s Australian setting and themes of migration, identity and belonging, then supported reader discovery through Pinterest and a Goodreads discussion. The supplied campaign captures recorded 541 views and 266 saves on one pin, and 468 views and 257 saves on another. The Goodreads discussion screenshot showed 13 comments.</p>
              <a href="https://www.goodreads.com/topic/show/24779734-the-land-doesn-t-know-you-how-do-you-learn-to-belong" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36]">View reader discussion <ArrowUpRight size={14}/></a>
            </div>
            <a href="https://www.goodreads.com/topic/show/24779734-the-land-doesn-t-know-you-how-do-you-learn-to-belong" target="_blank" rel="noopener noreferrer" className="flex h-64 items-center justify-center bg-[#e8dfd0] p-5">
              <img src="https://static.wixstatic.com/media/eb7cff_d2d84344ddd7452697cc6bf34bb6a36e~mv2.png/v1/fill/w_980%2Ch_647%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_auto/eb7cff_d2d84344ddd7452697cc6bf34bb6a36e~mv2.png" alt="Outback Odyssey by Paul Rushworth-Brown book cover artwork" loading="lazy" decoding="async" className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"/>
            </a>
          </article>

          <article className="group overflow-hidden border border-[#ded4c4] bg-[#fffaf1] shadow-sm">
            <div className="p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a45d47]">Book presentation · Reader experience</p>
              <h3 className="mt-2 font-serif text-2xl text-[#203a36]">Women Gone WILD</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5b625b]">We created a dedicated online book experience to present the title and its message in one clear place, helping visitors understand the book, explore its details and move naturally towards the reader information and purchase path.</p>
              <a href="https://women-gone-wild-reader-experience.pages.dev" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36]">View book experience <ArrowUpRight size={14}/></a>
            </div>
            <a href="https://women-gone-wild-reader-experience.pages.dev" target="_blank" rel="noopener noreferrer" className="flex h-64 items-center justify-center overflow-hidden bg-[#f4ece7] p-3">
              <img src="/dz-home/portfolio-women-gone-wild.jpg" alt="Women Gone WILD book and reader-experience website preview, with the book cover prominently displayed" loading="lazy" decoding="async" className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"/>
            </a>
          </article>

          <article className="group overflow-hidden border border-[#ded4c4] bg-[#fffaf1] shadow-sm">
            <div className="p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a45d47]">Website design · Digital presentation</p>
              <h3 className="mt-2 font-serif text-2xl text-[#203a36]">Kanfmatic Agency</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5b625b]">We designed and built the agency’s website to give its brand a clearer online presentation, organise its services and provide visitors with a direct route to learn about the business and make contact.</p>
              <a href="https://kanfmaticagency.online" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36]">Visit live website <ArrowUpRight size={14}/></a>
            </div>
            <a href="https://kanfmaticagency.online" target="_blank" rel="noopener noreferrer" className="flex h-64 items-center justify-center overflow-hidden bg-[#e6edf5] p-3">
              <img src="/dz-home/portfolio-kanfmatic-agency.jpg" alt="Kanfmatic Agency website homepage preview" loading="lazy" decoding="async" className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"/>
            </a>
          </article>

          <article className="group overflow-hidden border border-[#ded4c4] bg-[#fffaf1] shadow-sm">
            <div className="p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a45d47]">Goodreads · Book discovery</p>
              <h3 className="mt-2 font-serif text-2xl text-[#203a36]">Lead by Legendary Example</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5b625b]">We positioned the title within a Goodreads leadership list, giving it a relevant context where readers browsing books on leadership could encounter and consider it.</p>
            </div>
            <div className="flex h-64 items-center justify-center overflow-hidden bg-white p-3">
              <img src="/dz-home/portfolio-goodreads-discovery.jpg" alt="Goodreads Listopia screenshot showing Lead by Legendary Example in a leadership books list" loading="lazy" decoding="async" className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"/>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="bg-[#f2ecdf]">
      <div className="container-luxe grid gap-6 py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-4"><SectionEyebrow>Pinterest campaign</SectionEyebrow><h2 className="mt-4 font-serif text-3xl md:text-4xl">Outback Odyssey</h2><p className="mt-3 text-sm text-[#65675f]">Paul Rushworth-Brown</p></div>
        <div className="md:col-span-8">
          <p className="max-w-2xl leading-relaxed text-[#555f59]">The campaign used visual content built around the novel’s Australian setting, migration story and themes of identity and belonging. The figures below are the activity recorded in the supplied campaign screenshots.</p>
          <div className="mt-7 grid grid-cols-2 gap-px bg-[#d7cbb7] sm:grid-cols-4">
            {[
              ["541","Views on first pin"],["266","Saves on first pin"],["468","Views on second pin"],["257","Saves on second pin"],
            ].map(([value,label])=><div key={label} className="bg-[#fffaf1] p-5"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">{value}</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">{label}</p></div>)}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#626660]">Campaign figures are taken from the supplied analytics screenshots. Activity varies with content, audience and timing.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#e4e9df]">
      <div className="container-luxe grid gap-6 py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-4"><SectionEyebrow>Goodreads discussion</SectionEyebrow><h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">The Land Doesn’t Know You. How Do You Learn to Belong?</h2><p className="mt-3 text-sm text-[#5c675e]">Outback Odyssey · Novique Reading Challenge</p></div>
        <div className="md:col-span-8">
          <p className="max-w-2xl leading-relaxed text-[#536056]">A discussion prompt invited readers to consider migration, identity and what makes a place feel like home. The supplied Goodreads screenshot recorded 13 comments on the topic.</p>
          <div className="mt-7 flex flex-col justify-between gap-5 border-y border-[#c7d0c4] py-5 sm:flex-row sm:items-center">
            <div><p className="font-serif text-5xl text-[#607961] tabular-nums">13</p><p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5c675e]">Comments shown in the screenshot</p></div>
            <a href="https://www.goodreads.com/topic/show/24779734-the-land-doesn-t-know-you-how-do-you-learn-to-belong" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 self-start border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36] hover:text-[#607961]">Read the discussion <ArrowUpRight size={15}/></a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#5c675e]">The public comment count may change as readers add to the conversation.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#f2ecdf]">
      <div className="container-luxe py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <SectionEyebrow>Goodreads · Before &amp; after</SectionEyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Goodreads Photobook Transformation</h2>
            <p className="mt-3 text-sm font-medium text-[#725337]">Before &amp; After · Goodreads Portfolio Project</p>
            <h3 className="mt-6 font-serif text-xl">Improving Book Discovery Through Goodreads</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#555f59]">The first screenshot below shows <em>Atlas of Brutalist Architecture</em> with an average rating of 3.60 from 11 ratings. The following screenshot shows an average rating of 4.50 from 131 ratings on the Photography and Design Books shelf. These are the Goodreads figures visible in the supplied captures; they are not presented as changes caused by this project.</p><div className="mt-6 grid grid-cols-2 gap-px bg-[#d7cbb7]"><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3.60</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">4.50</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">11</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">131</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Ratings</p></div></div>
          </div>
          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <figure className="min-w-0 border border-[#d7cbb7] bg-white p-3">
              <a href="/dz-home/goodreads-photography-design-before.png" target="_blank" rel="noopener noreferrer" aria-label="Open original Goodreads shelf before screenshot">
                <img src="/dz-home/goodreads-photography-design-before.png" width="853" height="266" alt="Original Goodreads Photography and Design Books shelf screenshot before" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
              </a>
            </figure>
            <figure className="min-w-0 border border-[#d7cbb7] bg-white p-3">
              <a href="/dz-home/goodreads-photography-design-after.png" target="_blank" rel="noopener noreferrer" aria-label="Open original Goodreads shelf after screenshot">
                <img src="/dz-home/goodreads-photography-design-after.png" width="1234" height="652" alt="Original Goodreads Photography and Design Books shelf screenshot after" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
              </a>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#e4e9df]">
      <div className="container-luxe py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <SectionEyebrow>Goodreads · Photo-book example</SectionEyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Through the Lens: National Geographic Greatest Photographs</h2>
            <p className="mt-3 text-sm font-medium text-[#5c675e]">Before &amp; After · Goodreads Portfolio Project</p>
            <h3 className="mt-6 font-serif text-xl">A Second Photo-Book Discovery Example</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#536056]">The title appears at position #11 in both captures. The first screenshot below shows an average rating of 3.20 from 101 ratings, with a list score of 23 and 1 vote. The following screenshot shows an average rating of 4.19 from 1,198 ratings, with a list score of 251 and 3 votes. These figures are transcribed from the supplied Goodreads screenshots and are not presented as guaranteed or independently attributable results.</p><div className="mt-6 grid grid-cols-2 gap-px bg-[#c7d0c4]"><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3.20</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">4.19</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">101</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">1,198</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">23</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · List score</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">251</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · List score</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">1</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Votes</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Votes</p></div></div>
          </div>
          <div className="grid min-w-0 gap-5">
            <figure className="min-w-0 border border-[#c7d0c4] bg-white p-3">
              <a href="/dz-home/goodreads-photobook-before.png" target="_blank" rel="noopener noreferrer" aria-label="Open original photo-book list before screenshot">
                <img src="/dz-home/goodreads-photobook-before.png" width="1160" height="146" alt="Original Goodreads list screenshot for Through the Lens before" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
              </a>
            </figure>
            <figure className="min-w-0 border border-[#c7d0c4] bg-white p-3">
              <a href="/dz-home/goodreads-photobook-after.png" target="_blank" rel="noopener noreferrer" aria-label="Open original photo-book list after screenshot">
                <img src="/dz-home/goodreads-photobook-after.png" width="1156" height="159" alt="Original Goodreads list screenshot for Through the Lens after" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
              </a>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#f1dfd5]">
      <div className="container-luxe py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div className="border border-[#d6b9aa] bg-[#fffaf1] p-6">
            <SectionEyebrow>Goodreads · Reader discovery</SectionEyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#203a36] md:text-4xl">Goodreads Reader Discovery</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5b625b]">We researched relevant Goodreads discovery opportunities and developed reader-engagement activity to help books appear in contexts where readers are already exploring related subjects and titles.</p>
            <p className="mt-3 text-sm leading-relaxed text-[#5b625b]">The project brings together relevant list research, book presentation and discussion-led engagement, giving readers a clearer opportunity to encounter the work and explore it further.</p>
            <a href="https://robert-henry-reader-engagement.pages.dev" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b border-[#607961] pb-1 text-sm font-medium text-[#263d36] hover:text-[#607961]">View reader-engagement project <ArrowUpRight size={15}/></a>
          </div>
          <a href="https://robert-henry-reader-engagement.pages.dev" target="_blank" rel="noopener noreferrer" className="group flex min-h-64 items-center justify-center overflow-hidden border border-[#d6b9aa] bg-white p-4">
            <img src="/dz-home/portfolio-goodreads-discovery.jpg" alt="Goodreads reader discovery project screenshot showing a book in a relevant leadership list" loading="lazy" decoding="async" className="max-h-[420px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"/>
          </a>
        </div>
      </div>
    </section>
    <AssessmentCta title="Have a project you would like us to look at?"/>
  </SiteLayout>;
}
