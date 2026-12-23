import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { AgencyPageIntro, AssessmentCta } from "@/components/site/AgencyPage";
import { PORTFOLIO_PROJECTS } from "@/data/services";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Selected Work | Draft Zenith" },
    { name: "description", content: "Explore Draft Zenith author-support projects, reader engagement case studies, and Draft Zenith Graphics book mockups, educational cards and product presentation." },
    { property: "og:title", content: "Selected Work | Draft Zenith" },
    { property: "og:description", content: "Selected author-support work and Draft Zenith Graphics visual design, book mockups, educational cards and product presentation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return <SiteLayout>
    <AgencyPageIntro eyebrow="Selected work" title="Selected project work." description="These examples show campaign design, Pinterest activity and reader discussion from selected projects. Results vary by book, audience and timing." />

    <section id="draft-zenith-graphics" className="bg-[#f2ecdf]">
      <div className="container-luxe py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <SectionEyebrow>Draft Zenith Graphics</SectionEyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Thoughtful design. Clear presentation. Professional finish.</h2>
          </div>
          <div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#555f59]">A selected collection of visual work across book mockups and presentation, educational cards and flashcards, and coordinated card and product systems. Each example is presented as part of the Draft Zenith Graphics portfolio.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#5d625a]">
              <span className="border border-[#d7cbb7] bg-[#fffaf1] px-3 py-2">Book mockups &amp; presentation</span>
              <span className="border border-[#d7cbb7] bg-[#fffaf1] px-3 py-2">Educational cards &amp; flashcards</span>
              <span className="border border-[#d7cbb7] bg-[#fffaf1] px-3 py-2">Card systems &amp; product presentation</span>
            </div>
          </div>
        </div>
        <div className="mt-9 overflow-hidden border border-[#d7cbb7] bg-white shadow-sm">
          <iframe
            src="https://www.canva.com/design/DAHekCee4zg/view?embed"
            title="Draft Zenith Graphics and Branding Portfolio — 9-page visual portfolio"
            loading="lazy"
            allowFullScreen
            className="block h-[760px] w-full md:h-[1050px]"
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs leading-relaxed text-[#626660]">Browse all nine pages in the embedded portfolio. The full presentation can also be opened separately.</p>
          <a href="https://www.canva.com/d/lg9qNvHg4QvT_Pd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-[#a45d47] pb-1 text-sm font-medium text-[#4a302b] hover:text-[#a45d47]">Open full graphics portfolio <ArrowUpRight size={15}/></a>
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
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#555f59]">The earlier screenshot shows <em>Atlas of Brutalist Architecture</em> with an average rating of 3.60 from 11 ratings. In the later screenshot, it shows an average rating of 4.50 from 131 ratings on the Photography and Design Books shelf. These are the Goodreads figures visible in the supplied captures; they are not presented as changes caused by this project.</p><div className="mt-6 grid grid-cols-2 gap-px bg-[#d7cbb7]"><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3.60</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">4.50</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">11</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">131</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Ratings</p></div></div>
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
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#536056]">The title appears at position #11 in both captures. The earlier screenshot shows an average rating of 3.20 from 101 ratings, with a list score of 23 and 1 vote. The later screenshot shows an average rating of 4.19 from 1,198 ratings, with a list score of 251 and 3 votes. These figures are transcribed from the supplied Goodreads screenshots and are not presented as guaranteed or independently attributable results.</p><div className="mt-6 grid grid-cols-2 gap-px bg-[#c7d0c4]"><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3.20</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">4.19</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">101</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">1,198</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">23</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · List score</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">251</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · List score</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">1</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Votes</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Votes</p></div></div>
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
        <div className="mb-8"><SectionEyebrow>Other projects</SectionEyebrow><h2 className="mt-3 font-serif text-3xl md:text-4xl">More projects.</h2></div>
        <ol className="border-t border-[#d6b9aa]">
          {PORTFOLIO_PROJECTS.map((project,i)=><li key={project.name} className="grid gap-3 border-b border-[#d6b9aa] py-6 sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-6">
            <span className="font-serif text-2xl text-[#a45d47]">0{i+1}</span>
            <div><h3 className="font-serif text-2xl md:text-3xl">{project.name}</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#715b53]">{project.description}</p></div>
            {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 justify-self-start text-sm font-medium text-[#4a302b] underline underline-offset-4 hover:text-[#a45d47] sm:justify-self-end">Open project <ArrowUpRight size={15}/></a>}
          </li>)}
        </ol>
      </div>
    </section>
    <AssessmentCta title="Have a project you would like us to look at?"/>
  </SiteLayout>;
}
