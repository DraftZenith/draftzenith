import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Check } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { AssessmentCta, HeroPinterestLink } from "@/components/site/AgencyPage";
import { SERVICES } from "@/data/services";

const slugify = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const service = SERVICES.find((item) => slugify(item.category) === params.slug);
    const descriptions: Record<string, string> = {
      "Author Branding & Digital Presence": "Build a clear author identity and professional website that bring your books, biography and contact details together.",
      "Pinterest Marketing & Book Visibility": "Build book visibility on Pinterest with keyword research, organised boards, custom pins and managed campaigns.",
      "Book Trailers & Visual Promotion": "Introduce your book with a professionally produced trailer shaped around its genre, themes and tone.",
      "Book Discovery & Audience Development": "Research relevant readers, communities and discovery channels to guide a focused book visibility plan.",
      "Media & Professional Recognition": "Prepare press materials and research relevant publications for transparent, professionally managed editorial outreach.",
      "Ongoing Author Visibility Management": "Maintain your author presence with planned Pinterest content, publishing, monitoring and regular performance reviews.",
      "Book Translation": "Human-led book translation from any language into any language, with care for the author’s meaning, style, voice and manuscript confidentiality.",
    };
    return {
      meta: [
        { title: service ? `${service.category} | Draft Zenith` : "Author Services | Draft Zenith" },
        { name: "description", content: service ? descriptions[service.category] ?? service.intro.slice(0, 155) : "Explore author and book visibility services from Draft Zenith." },
      ],
      links: [{ rel: "canonical", href: service?.category === "Book Translation" ? "https://draftzenith.authorbloomcircle.workers.dev/book-translation" : `https://draftzenith.authorbloomcircle.workers.dev/services/${params.slug}` }],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const service = SERVICES.find((item) => slugify(item.category) === slug);

  if (!service) {
    return <SiteLayout>
      <section className="container-luxe py-40">
        <SectionEyebrow>Service not found</SectionEyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-6xl">We could not find that service.</h1>
        <Link to="/services" className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-2 text-sm">View all services <ArrowRight size={15}/></Link>
      </section>
    </SiteLayout>;
  }

  const isMedia = service.category === "Media & Professional Recognition";
  const isPinterest = service.category === "Pinterest Marketing & Book Visibility";
  const isMonthly = service.category === "Ongoing Author Visibility Management";
  const isTrailer = service.category === "Book Trailers & Visual Promotion";
  const isBranding = service.category === "Author Branding & Digital Presence";
  const isTranslation = service.category === "Book Translation";
  if (isTranslation) return <BookTranslationPage />;
  const faqs = [
    ["Can I commission this service on its own?", "Yes. You can ask for this service on its own. If another service would usefully support the same goal, we can explain that option without requiring you to add it."],
    ["How is the project scoped?", "We begin by learning about your book, current materials and objectives. The proposal confirms the agreed deliverables, fees and timing before work starts."],
    ["Do you guarantee sales, rankings or coverage?", isMedia ? "No. Publications make their own editorial decisions. We can prepare materials, research suitable outlets and manage submissions, but cannot guarantee publication, reviews or interviews. Paid placements are identified as sponsored." : "No. Results depend on factors outside our control, including reader behaviour and third-party platforms. We agree on the work and reporting in advance rather than promise a particular sales or visibility outcome."],
    ...(isPinterest ? [
      ["What is the difference between Pinterest Foundation and the campaigns?", "Foundation covers account setup or optimisation and the initial organisation of the account. It is not a managed campaign. Visibility Campaign includes 15 custom pins and 30 days of management; Growth Campaign includes 30 or more pins and 60 days of management."],
      ["Do Pinterest impressions mean book sales?", "No. Impressions, saves and outbound clicks measure different kinds of activity. We report available indicators and do not treat them as guaranteed sales or reader conversions."],
    ] : []),
    ...(isMedia ? [
      ["Are publication fees included in the service price?", "No. The listed fee is for Draft Zenith's press, research or outreach work. External publication charges and sponsored placement fees are separate and must be disclosed before you decide."],
      ["Can you guarantee a review, interview or feature?", "No. Earned editorial coverage is decided by each publication. Paid sponsored placements are a separate option and are identified as paid."],
    ] : []),
    ...(isMonthly ? [
      ["What is included each month?", "The monthly programme includes a visibility plan, 12 original Pinterest pins, publishing and scheduling, keyword and board optimisation, monitoring, recommendations and a monthly report. The selected level determines whether agreed Goodreads research and promotional content coordination are also included."],
      ["When is the monthly fee due?", "Monthly management is paid in full in advance. Additional books, extra content, other platforms, video production and separate campaigns are scoped and quoted independently."],
    ] : []),
    ...(isTrailer ? [
      ["How long is the finished trailer and how many revisions are included?", "Video duration, revision arrangements and delivery timing are confirmed in the written project scope. They are not fixed in the introductory price listing."],
      ["Are voice talent and premium music licences included?", "Appropriately licensed music or sound is selected as part of production. Actors, voice talent, premium licences and other external production costs are separate where applicable unless expressly included."],
    ] : []),
    ...(isBranding ? [
      ["What materials should I provide for an author website or landing page?", "Please provide accurate biography information, book descriptions, book covers, photographs, awards, testimonials and any other approved content relevant to the project."],
      ["Are domain registration and hosting included?", "Domain registration, hosting subscriptions, premium software and other third-party expenses are separate unless the written project agreement expressly includes them."],
    ] : []),
  ] as [string, string][];

  return <SiteLayout>
    <section className="bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe pb-16 pt-36 md:pb-24 md:pt-48">
        <Link to="/services" className="inline-flex items-center gap-2 text-sm text-[#e8ddc7] hover:text-[#c08848]"><ArrowLeft size={15}/> All services</Link>
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionEyebrow tone="light">Draft Zenith services</SectionEyebrow>
            <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.04] sm:text-5xl md:text-7xl">{service.category}</h1>
          </div>
          <p className="text-base leading-relaxed text-[#e8ddc7] md:col-span-4">{service.intro}</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/get-started" search={{ service: service.category }} className="inline-flex min-h-12 items-center gap-3 bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Discuss this service <ArrowRight size={16}/></Link>
          <a href="#what-is-included" className="inline-flex min-h-12 items-center border border-[#c08848] px-6 py-3 text-sm">See what's included</a>
        </div>
      </div>
    </section>



<section className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-4"><SectionEyebrow>The need</SectionEyebrow><h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Work that has a clear purpose.</h2></div>
        <div className="md:col-span-8"><p className="max-w-3xl text-lg leading-relaxed text-[#65584a]">{service.benefit}</p></div>
      </div>
    </section>

    <section id="what-is-included" className="bg-[#f4e8d0]">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-4"><SectionEyebrow>What we can deliver</SectionEyebrow><h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">The work, set out clearly.</h2></div>
        <ul className="grid gap-5 sm:grid-cols-2 md:col-span-8">
          {service.deliverables.map((item) => <li key={item} className="flex gap-3 border-t border-[#c08848]/40 pt-4 text-sm leading-relaxed text-[#001220]"><Check size={17} className="mt-0.5 shrink-0 text-[#a8752d]"/>{item}</li>)}
        </ul>
      </div>
    </section>

    <section className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-4"><SectionEyebrow>How the project works</SectionEyebrow><h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">A clear brief before the work begins.</h2></div>
        <ol className="md:col-span-8">
          {[
            ["Tell us about the project", "Share your book, current materials and what you want this service to address."],
            ["Review and recommendation", "We assess the request and clarify the most useful scope for the work."],
            ["Agree on deliverables", "You receive the agreed work, fee and timeline before deciding whether to proceed."],
            ["Production and handover", "The team completes the agreed work and provides the relevant files, links or report."],
          ].map(([title, body], i) => <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-[#c08848]/40 py-5"><span className="font-serif text-2xl text-[#a8752d]">0{i + 1}</span><div><h3 className="font-serif text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#65584a]">{body}</p></div></li>)}
        </ol>
      </div>
    </section>

    <section className="bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="md:col-span-5"><SectionEyebrow tone="light">Who this is for</SectionEyebrow><h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Support shaped around the stage you're at.</h2></div>
        <div className="space-y-4 text-sm leading-relaxed text-[#e8ddc7] md:col-span-7">
          <p>This service may suit authors who have a specific need in this area, whether they are preparing a new book, improving an existing author presence or reviewing how their work is currently presented.</p>
          <p>You do not need to commission every Draft Zenith service. We can work on this requirement alone or coordinate it with other services when there is a practical reason to do so.</p>
          {isPinterest && <p>For Pinterest projects, the agreed scope will clarify the account work, creative, publishing activity and reporting included in the selected package.</p>}
          {isMedia && <p>Earned editorial coverage remains the publication's decision. Any paid feature or sponsored placement will be described transparently as paid content.</p>}
        </div>
      </div>
    </section>

    <section className="bg-[#f4e8d0]">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-12 md:gap-14 md:py-20">
        <div className="md:col-span-4"><SectionEyebrow>{isTrailer || isMedia || isMonthly ? "Introductory package pricing" : "Pricing"}</SectionEyebrow><h2 className="mt-4 font-serif text-3xl">Know the price before work begins.</h2></div>
        <div className="md:col-span-8">
          {service.packages.length > 0 ? <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              {service.packages.map((item) => <article key={item.name} className={`flex flex-col border p-5 ${item.featured ? "border-[#a8752d] bg-[#fffaf0] shadow-sm" : "border-[#c08848]/40 bg-[#fdf6e6]"}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl">{item.name}</h3>
                  {item.featured && <span className="shrink-0 bg-[#203a36] px-2 py-1 text-[10px] uppercase tracking-wider text-[#fff8e9]">Recommended starting point</span>}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#65584a]">{item.description}</p>
                <p className="mt-4 font-serif text-3xl text-[#a8752d]">${item.price}<span className="ml-2 font-sans text-xs uppercase tracking-wider text-[#65584a]">{item.billing === "monthly" ? "/ month" : "one-time"}</span></p>
                <div className="mt-5 border-t border-[#c08848]/30 pt-4">
                  <p className="text-xs uppercase tracking-wider text-[#65584a]">Included</p>
                  <ul className="mt-3 space-y-2">
                    {item.inclusions.map((inclusion) => <li key={inclusion} className="flex gap-2 text-sm leading-relaxed text-[#3d403b]"><Check size={15} className="mt-0.5 shrink-0 text-[#a8752d]"/><span>{inclusion}</span></li>)}
                  </ul>
                </div>
                <Link to="/get-started" search={{ service: item.name }} className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 border border-[#a8752d] px-4 py-2 text-sm font-semibold text-[#203a36] hover:bg-[#f4e8d0]">Enquire about {item.name} <ArrowRight size={15}/></Link>
              </article>)}
            </div>
          </div> : <p className="text-lg leading-relaxed text-[#65584a]">{service.quote}</p>}
          <p className="mt-5 text-sm leading-relaxed text-[#65584a]">{service.quote}</p>
          {service.notes && <ul className="mt-5 space-y-2 border-t border-[#c08848]/30 pt-4">{service.notes.map((note) => <li key={note} className="text-sm leading-relaxed text-[#65584a]">• {note}</li>)}</ul>}
        </div>
      </div>
    </section>

    <section className="bg-[#e8ddc7]">
      <div className="container-luxe grid gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="md:col-span-4"><SectionEyebrow>Project and payment terms</SectionEyebrow><h2 className="mt-3 font-serif text-2xl md:text-3xl">Clear costs before we begin.</h2></div>
        <div className="space-y-3 text-sm leading-relaxed text-[#4f5d53] md:col-span-8">
          <p>For one-time projects, 50% is paid upfront and the remaining 50% is due before final delivery or handover. Monthly management fees are paid in full in advance for each service month.</p>
          <p>Work outside the agreed scope is quoted separately. Domain registration, hosting, premium software, advertising spend, external publication charges, actors, voice talent and other third-party expenses are separate where applicable unless expressly included in the written agreement.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-12 md:gap-14 md:py-20">
        <div className="md:col-span-4"><SectionEyebrow>Questions</SectionEyebrow><h2 className="mt-4 font-serif text-3xl">Before you get in touch.</h2></div>
        <div className="md:col-span-8">{faqs.map(([question, answer]) => <details key={question} className="border-t border-[#c08848]/40 py-5"><summary className="cursor-pointer font-medium">{question}</summary><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#65584a]">{answer}</p></details>)}</div>
      </div>
    </section>
    <AssessmentCta title={service.cta}/>
  </SiteLayout>;
}


export function BookTranslationPage() {
  const faqs: [string, string][] = [
    ["Do you use AI or machine translation?", "No. We do not use AI-generated or machine translation to produce your book, and we do not create a machine-translated draft and simply polish it afterward. The translation itself is carried out by human language specialists who understand the source and target languages."],
    ["Can you translate from any language into any language?", "We welcome requests for every source and target language combination. Tell us the exact pair in your enquiry so we can confirm the appropriate specialist, project scope and availability before accepting the work."],
    ["Will my author's voice or the meaning of my book change?", "Our aim is to carry your voice and message into the target language, not to rewrite your book. We pay attention to tone, point of view, character voices, rhythm, humour, idioms, imagery and cultural context. We raise questions where a passage is ambiguous instead of making a significant interpretive change without you."],
    ["Does preserving my voice mean translating every word literally?", "No. A word-for-word rendering can sound unnatural or distort an idiom. We translate the meaning, intention and effect in clear, natural target-language prose while respecting your original style and message. Any substantial adaptation is discussed with you first."],
    ["How do you protect my manuscript and privacy?", "Your manuscript and project materials are treated as confidential and access is limited to the people assigned to your project. We will not publish, share as a sample or use your manuscript in our portfolio or marketing without your written permission."],
    ["What types of books can you translate?", "We welcome fiction, novels, short stories, memoirs, biographies, children's books, business, self-help and nonfiction projects. Poetry, verse, specialist terminology and heavily formatted manuscripts are assessed individually so the right approach can be agreed."],
    ["How much does book translation cost and how long does it take?", "The fee and schedule depend on the language pair, word count, genre, complexity, manuscript condition, formatting and review requirements. We assess those details and confirm the fee, deliverables and schedule before work begins."],
    ["What should I include in my enquiry?", "Share the book title, source language, target language, genre, approximate word count, preferred file format and desired schedule. You can also tell us about your preferred tone, terminology, style references or any parts of the book that need particular care. You do not need to send the full manuscript with your first enquiry."],
    ["Can I review the translation and raise corrections?", "The project scope will explain the review and feedback stages before work begins. We invite authors to flag terminology, voice or meaning concerns so these can be assessed against the original and the agreed brief."],
  ];

  const promises = [
    ["Human translators", "A real language specialist handles your book. No AI or machine-generated translation."],
    ["Your voice stays yours", "Tone, character voices, narrative perspective and meaning guide every translation decision."],
    ["Confidential by design", "Your manuscript is shared only with the people assigned to the project."],
    ["Careful language review", "The translated manuscript is checked for accuracy, completeness, consistency and natural flow."],
  ];

  const watchPoints = [
    "Literal word swaps that lose idioms, humour or the intended meaning.",
    "Flattened character dialogue that makes every speaker sound the same.",
    "Changes to tone, point of view, emotional weight or the author's message.",
    "Names, terminology, details or key phrases translated inconsistently.",
    "Cultural references, metaphors or subtext misunderstood or casually removed.",
    "Unapproved additions, omissions, simplification or rewriting.",
    "Machine-generated text presented as a finished human translation.",
  ];

  const steps = [
    ["01", "Tell us about your book", "Share the title, genre, source and target languages, word count and any style or schedule requirements. A short sample can help us understand the work."],
    ["02", "Specialist and scope assessment", "We review the language pair and manuscript requirements, confirm appropriate human specialist availability and clarify the translation and review brief."],
    ["03", "Human translation and review", "The book is translated with attention to voice, meaning, terminology and context, then checked for completeness, consistency and natural target-language reading."],
    ["04", "Author feedback and handover", "We discuss any agreed review points, address the corrections covered by the scope and deliver the final files in the agreed format."],
  ];

  return <SiteLayout>
    <section className="overflow-hidden bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe grid gap-10 pb-16 pt-32 md:grid-cols-12 md:items-center md:gap-12 md:pb-24 md:pt-40">
        <div className="md:col-span-7">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-[#e8ddc7] hover:text-[#c08848]"><ArrowLeft size={15}/> All services</Link>
          <div className="mt-9"><SectionEyebrow tone="light">Draft Zenith · Book translation</SectionEyebrow></div>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.04] text-balance sm:text-5xl md:text-6xl lg:text-7xl">Let your story travel. Keep your voice.</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#e8ddc7] md:text-lg">Bring your book to readers in other languages through thoughtful, human translation. Our language specialists work to preserve the meaning, personality and feeling of your original manuscript, not replace it with someone else's voice.</p>
          <p className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-[#deb580]">From any language into any language. Human translation only. No AI or machine translation.</p>
          <div className="mt-9 inline-flex max-w-full items-center gap-5 rounded-xl border border-[#d9ad62]/70 bg-gradient-to-r from-[#182b36] via-[#102330] to-[#182b36] px-4 py-4 shadow-[0_16px_42px_rgba(0,0,0,0.38)] sm:gap-6 sm:px-6 sm:py-5">
            <div className="relative flex h-[104px] w-[88px] shrink-0 items-start justify-center">
              <span className="absolute bottom-0 left-[13px] h-10 w-7 -rotate-[13deg] bg-gradient-to-b from-[#d9ad62] to-[#8d5b20]" aria-hidden="true" />
              <span className="absolute bottom-0 right-[13px] h-10 w-7 rotate-[13deg] bg-gradient-to-b from-[#f1d69a] to-[#a8752d]" aria-hidden="true" />
              <div className="relative z-10 flex h-[82px] w-[82px] flex-col items-center justify-center rounded-full border-[3px] border-double border-[#fff0bd] bg-[radial-gradient(circle_at_35%_28%,#fff2c8_0%,#e4bd70_38%,#b47a2d_72%,#744719_100%)] text-[#38240d] shadow-[0_0_0_3px_#a8752d,0_0_0_6px_rgba(217,173,98,0.22),0_8px_20px_rgba(0,0,0,0.45)]">
                <BadgeCheck size={17} strokeWidth={2.2} aria-hidden="true" />
                <span className="mt-0.5 font-serif text-[27px] font-bold leading-none">30+</span>
                <span className="mt-0.5 text-[8px] font-extrabold uppercase tracking-[0.2em]">Books</span>
              </div>
            </div>
            <div className="min-w-0 border-l border-[#d9ad62]/60 pl-4 sm:pl-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e9c982]">Draft Zenith · Translation distinction</p>
              <p className="mt-1 font-serif text-xl leading-tight text-[#fff0bd] sm:text-2xl">30+ books successfully translated</p>
              <p className="mt-1.5 text-xs font-medium leading-relaxed tracking-wide text-[#fdf6e6]/90 sm:text-sm">Across genres. Every book carried into a new language with care.</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/get-started" search={{ service: "Book Translation" }} className="inline-flex min-h-12 items-center gap-3 bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Request a translation assessment <ArrowRight size={16}/></Link>
            <a href="#our-approach" className="inline-flex min-h-12 items-center border border-[#c08848] px-6 py-3 text-sm">How we protect your voice</a>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[#c9c2b5]">No obligation to proceed. We confirm the language pair, scope, fee and schedule with you before work begins.</p>
        </div>
        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 border border-[#c08848]/70" aria-hidden="true"/>
            <img src="/dz-home/book-translation-visual.svg" width="1200" height="800" alt="An open book surrounded by multilingual letterforms, representing a book carried into new languages." className="relative block aspect-[3/2] w-full object-cover" fetchPriority="high"/>
          </div>
          <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-[#deb580]">A new language. The same unmistakable story.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#fdf6e6]">
      <div className="container-luxe py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(([title, body], i) => <article key={title} className="border-t-2 border-[#c08848] pt-4">
            <p className="font-serif text-2xl text-[#a8752d]">0{i + 1}</p>
            <h2 className="mt-3 font-serif text-xl">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#65584a]">{body}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section id="our-approach" className="bg-white">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-5">
          <SectionEyebrow>Our translation philosophy</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">A translation should sound natural in another language, but still feel like your book.</h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-[#4b5862] md:col-span-7">
          <p>Your voice is made up of more than vocabulary. It lives in your rhythm, sentence choices, humour, imagery, character dialogue, narrative perspective and the way you build emotion. We pay attention to those details as we carry your work into another language.</p>
          <p>We do not treat translation as permission to rewrite. We aim to preserve what you meant, the way your book feels and the details that make it yours. Where a phrase has several possible meanings, or a cultural reference needs context, we raise a query rather than silently making a choice that could change the message.</p>
          <p>Translation is not always word-for-word. Idioms, wordplay and sentence structures often need a natural equivalent in the target language. Our focus is to preserve the meaning and effect without flattening your style or making unapproved changes.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#f4e8d0]">
      <div className="container-luxe py-16 md:py-24">
        <div className="max-w-3xl">
          <SectionEyebrow>What we take care to avoid</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">Your story should not get lost in translation.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#65584a]">Authors are right to be concerned when a translation changes more than the language. Our process is built to guard against common problems such as:</p>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {watchPoints.map((point, i) => <div key={point} className="flex gap-4 border-t border-[#c08848]/50 pt-4">
            <Check size={18} className="mt-0.5 shrink-0 text-[#a8752d]" aria-hidden="true"/>
            <p className="text-sm leading-relaxed text-[#3d403b]">{point}</p>
          </div>)}
        </div>
      </div>
    </section>

    <section className="bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-5">
          <SectionEyebrow tone="light">Language coverage</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">Any source language. Any target language.</h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-[#e8ddc7] md:col-span-7">
          <p>We welcome book translation requests across all language combinations, in either direction. Whether you want to translate your book from one language into another or bring a translated work back into a different language, tell us the exact source and target languages.</p>
          <p>Every language pair has its own vocabulary, grammar, cultural references and literary conventions. We review the pair and the manuscript requirements, then confirm an appropriate human specialist is available before we accept the project.</p>
          <p className="border-l-2 border-[#c08848] pl-4 text-sm text-[#deb580]">We will never pretend a language match is suitable just to take a project. The right specialist and a clear scope come first.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-4">
          <SectionEyebrow>Books we can discuss</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Different books need different kinds of care.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">
          {[
            ["Fiction and novels", "Narrative voice, character dialogue, pacing, atmosphere and plot details."],
            ["Memoir and biography", "Personal voice, lived experience, chronology, nuance and sensitive material."],
            ["Children's books", "Age-appropriate language, clarity, rhythm and the feel of the original story."],
            ["Nonfiction and specialist subjects", "Consistent terminology, accurate meaning and clear explanations."],
            ["Business and self-help", "A natural, credible tone with concepts and instructions kept clear."],
            ["Poetry and highly literary work", "Imagery, rhythm, form, wordplay and other artistic choices assessed before the scope is agreed."],
          ].map(([title, body]) => <article key={title} className="border border-[#c08848]/40 bg-white p-5">
            <h3 className="font-serif text-xl">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#65584a]">{body}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="bg-[#e8ddc7]">
      <div className="container-luxe py-16 md:py-24">
        <div className="max-w-3xl">
          <SectionEyebrow>How it works</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">A careful process, with the author kept in the conversation.</h2>
        </div>
        <ol className="mt-10 grid gap-0 border-t border-[#c08848]/50 md:grid-cols-2">
          {steps.map(([number, title, body]) => <li key={number} className="grid grid-cols-[3.2rem_1fr] gap-4 border-b border-[#c08848]/50 py-6 md:pr-8">
            <span className="font-serif text-2xl text-[#a8752d]">{number}</span>
            <div><h3 className="font-serif text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#65584a]">{body}</p></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="bg-white">
      <div className="container-luxe grid gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-5">
          <SectionEyebrow>Manuscript privacy</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">Your manuscript is yours. We treat it that way.</h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-[#4b5862] md:col-span-7">
          <p>We understand that a manuscript can contain unpublished work, personal experiences, original ideas and material that has taken years to write. We treat your book and project files as confidential, and access is limited to the people assigned to your translation.</p>
          <p>We will not publish, circulate as a sample, display in our portfolio or use your manuscript in promotional material without your written permission. We discuss file handling and confidentiality with you before any manuscript is transferred.</p>
          <p className="text-sm text-[#65584a]">Please do not send your complete unpublished manuscript with your first enquiry. We can begin with the project details and agree on the appropriate next step for sharing files.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#f4e8d0]">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-12 md:gap-14 md:py-20">
        <div className="md:col-span-4">
          <SectionEyebrow>Pricing and timing</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">A quote based on your actual book.</h2>
        </div>
        <div className="space-y-4 md:col-span-8">
          <p className="text-base leading-relaxed text-[#4b5862]">Translation fees and delivery schedules depend on the language pair, word count, genre, complexity, manuscript condition, formatting needs and the agreed review process. We do not publish a one-size-fits-all price that ignores those differences.</p>
          <p className="text-sm leading-relaxed text-[#65584a]">Before work begins, you receive a clear proposal covering the language pair, deliverables, fee, schedule, file format and review arrangements. You can decide whether to proceed after reviewing it.</p>
          <Link to="/get-started" search={{ service: "Book Translation" }} className="inline-flex min-h-12 items-center gap-3 border border-[#a8752d] px-6 py-3 text-sm font-semibold text-[#203a36] hover:bg-white">Request your translation quote <ArrowRight size={16}/></Link>
        </div>
      </div>
    </section>

    <section className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-8 py-16 md:grid-cols-12 md:gap-14 md:py-24">
        <div className="md:col-span-4"><SectionEyebrow>Questions about book translation</SectionEyebrow><h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Before you share your work.</h2></div>
        <div className="md:col-span-8">
          {faqs.map(([question, answer]) => <details key={question} className="border-t border-[#c08848]/40 py-5">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#65584a]">{answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe py-16 text-center md:py-24">
        <SectionEyebrow tone="light">The next step</SectionEyebrow>
        <h2 className="mx-auto mt-5 max-w-4xl font-serif text-3xl leading-tight md:text-5xl">Your book can speak to new readers without losing what makes it yours.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#e8ddc7]">Tell us about your book and the languages you have in mind. We will review the request, confirm the appropriate human translation support and share a clear quote before you decide.</p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#deb580]">Your satisfaction is our priority. We listen carefully to your feedback and review concerns against the original manuscript and agreed translation brief, so your voice and message remain central throughout the process.</p>
        <Link to="/get-started" search={{ service: "Book Translation" }} className="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Start your book translation enquiry <ArrowRight size={16}/></Link>
      </div>
    </section>
  </SiteLayout>;
}