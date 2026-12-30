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
      <div className="container-luxe pb-14 pt-36 md:pb-16 md:pt-44">
        <Link to="/services" className="inline-flex items-center gap-2 text-sm text-[#e8ddc7] hover:text-[#c08848]"><ArrowLeft size={15}/> All services</Link>
        <div className="mt-9 grid gap-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8"><SectionEyebrow tone="light">Draft Zenith services</SectionEyebrow><h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">{service.category}</h1></div>
          <p className="text-base leading-relaxed text-[#e8ddc7] md:col-span-4">{service.intro.split(".")[0]}.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/get-started" search={{ service: service.category }} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Discuss this service <ArrowRight size={16}/></Link>
          <a href="#what-is-included" className="inline-flex min-h-12 items-center rounded-full border border-[#c08848] px-6 py-3 text-sm">What's included</a>
        </div>
      </div>
    </section>

    <section id="what-is-included" className="bg-white">
      <div className="container-luxe grid gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="md:col-span-4"><SectionEyebrow>What's included</SectionEyebrow><h2 className="mt-3 font-serif text-3xl md:text-4xl">Focused on what matters.</h2><p className="mt-3 text-sm leading-relaxed text-[#596572]">{service.benefit}</p></div>
        <ul className="grid gap-4 sm:grid-cols-2 md:col-span-8">
          {service.deliverables.slice(0, 6).map((item) => <li key={item} className="flex gap-3 border-t border-[#e4e8e6] pt-4 text-sm leading-relaxed text-[#344452]"><Check size={16} className="mt-0.5 shrink-0 text-[#a8752d]"/>{item}</li>)}
        </ul>
      </div>
    </section>

    {service.packages.length > 0 && <section className="bg-[#f6f7f5]">
      <div className="container-luxe py-12 md:py-16">
        <div className="mb-8"><SectionEyebrow>Pricing</SectionEyebrow><h2 className="mt-3 font-serif text-3xl md:text-4xl">Choose the right level of support.</h2></div>
        <div className="grid gap-4 md:grid-cols-2">
          {service.packages.map((item) => <article key={item.name} className={`flex flex-col border bg-white p-6 ${item.featured ? "border-[#a8752d] shadow-md" : "border-[#e4e8e6]"}`}>
            <div className="flex items-start justify-between gap-3"><h3 className="font-serif text-xl text-[#071b2b]">{item.name}</h3>{item.featured && <span className="text-xs font-semibold text-[#a8752d]">Popular choice</span>}</div>
            <p className="mt-2 text-sm leading-relaxed text-[#596572]">{item.description}</p>
            <p className="mt-4 font-serif text-3xl text-[#a8752d]">${item.price}<span className="ml-2 font-sans text-xs uppercase tracking-wide text-[#596572]">{item.billing === "monthly" ? "/ month" : "one-time"}</span></p>
            <ul className="mt-4 space-y-2 border-t border-[#e4e8e6] pt-4">{item.inclusions.slice(0, 4).map((inclusion) => <li key={inclusion} className="flex gap-2 text-sm leading-relaxed text-[#344452]"><Check size={15} className="mt-0.5 shrink-0 text-[#a8752d]"/>{inclusion}</li>)}</ul>
            <Link to="/get-started" search={{ service: item.name }} className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#c49a62] px-5 py-2 text-sm font-semibold text-[#071b2b]">Enquire about {item.name} <ArrowRight size={15}/></Link>
          </article>)}
        </div>
      </div>
    </section>}

    <section className="bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe flex flex-col gap-5 py-12 md:flex-row md:items-center md:justify-between md:py-14">
        <div><SectionEyebrow tone="light">Ready to begin?</SectionEyebrow><h2 className="mt-3 font-serif text-3xl md:text-4xl">Let's talk about your book.</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-[#e8ddc7]">We'll confirm the scope, fee and timing before any work begins.</p></div>
        <Link to="/get-started" search={{ service: service.category }} className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Get started <ArrowRight size={16}/></Link>
      </div>
    </section>
  </SiteLayout>;
}


export function BookTranslationPage() {
  const faqs: [string, string][] = [
    ["Do you use AI or machine translation?", "No. The translation is carried out by human language specialists, not generated by AI or machine translation."],
    ["Can you translate from any language into any language?", "We welcome requests across language combinations. Share the source and target languages so we can confirm the right specialist and availability."],
    ["Will my author's voice or the meaning of my book change?", "Our aim is to preserve your voice, meaning and style while making the book read naturally in the new language. We raise questions when a passage needs clarification."],
    ["Does preserving my voice mean translating every word literally?", "No. We use natural expressions in the target language while respecting your original meaning and style."],
    ["How do you protect my manuscript and privacy?", "Your manuscript is treated as confidential and shared only with the people assigned to your project. We never use it in our portfolio or marketing without written permission."],
    ["What types of books can you translate?", "We work with fiction, memoirs, biographies, children's books, business, self-help and nonfiction. Specialist or highly formatted works are assessed individually."],
    ["How much does book translation cost and how long does it take?", "The quote and schedule depend on word count, language pair and the needs of the manuscript. We confirm both before work begins."],
    ["What should I include in my enquiry?", "Send the book title, genre, source and target languages, approximate word count and preferred schedule. You do not need to send the full manuscript at this stage."],
    ["Can I review the translation and raise corrections?", "Yes. The agreed scope sets out the review stage and how author feedback and corrections will be handled."],
  ];

  const highlights = [
    ["Human translation", "Experienced language specialists translate your book."],
    ["Your voice preserved", "Meaning, tone and style remain central."],
    ["Confidential handling", "Your manuscript stays private."],
    ["Editorial review", "The translated text is checked for clarity and consistency."],
  ];

  const steps = [
    ["Share your book details", "Tell us the languages, genre and approximate word count."],
    ["Receive your quote", "We confirm the specialist, scope, fee and schedule."],
    ["Translation and review", "Your book is translated, edited and checked."],
    ["Final delivery", "We deliver the agreed files and review any covered feedback."],
  ];

  return <SiteLayout>
    <section className="overflow-hidden bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe grid gap-10 pb-16 pt-32 md:grid-cols-12 md:items-center md:gap-12 md:pb-20 md:pt-40">
        <div className="md:col-span-7">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-[#e8ddc7] hover:text-[#c08848]"><ArrowLeft size={15}/> All services</Link>
          <div className="mt-9"><SectionEyebrow tone="light">Book translation</SectionEyebrow></div>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-[1.04] text-balance sm:text-5xl md:text-6xl">Take your book into a new language.</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#e8ddc7] md:text-lg">Reach readers in other languages with human-led book translation that respects your original voice and meaning.</p>
          <p className="mt-4 text-sm font-semibold text-[#deb580]">Human translation. From any language into another.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/get-started" search={{ service: "Book Translation" }} className="inline-flex min-h-12 items-center gap-3 bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Request a quote <ArrowRight size={16}/></Link>
            <a href="#translation-faq" className="inline-flex min-h-12 items-center border border-[#c08848] px-6 py-3 text-sm">Translation FAQs</a>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 border border-[#c08848]/70" aria-hidden="true"/>
            <img src="/dz-home/book-translation-visual.svg" width="1200" height="800" alt="An open book surrounded by multilingual letterforms." className="relative block aspect-[3/2] w-full object-cover" fetchPriority="high"/>
          </div>
          <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#d9ad62]/60 bg-[#102330] px-5 py-4 shadow-lg">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#e9c982] bg-[#d9ad62] text-[#38240d]">
              <span className="font-serif text-2xl font-bold leading-none">30+</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-wider">Books</span>
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#fff0bd]">Books translated</p>
              <p className="mt-1 text-sm text-[#e8ddc7]">Across genres and language pairs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-7 py-12 sm:grid-cols-2 lg:grid-cols-4 md:py-14">
        {highlights.map(([title, body]) => <article key={title} className="border-t-2 border-[#c08848] pt-4">
          <h2 className="font-serif text-xl font-bold text-[#172b38]">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#65584a]">{body}</p>
        </article>)}
      </div>
    </section>

    <section className="bg-white">
      <div className="container-luxe grid gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="md:col-span-4">
          <SectionEyebrow>Our approach</SectionEyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-4xl">Your voice stays yours.</h2>
        </div>
        <div className="md:col-span-8">
          <p className="text-base leading-relaxed text-[#4b5862]">We translate the meaning, tone and personality of your book, not just the words. Each project is handled by a human language specialist and reviewed before delivery.</p>
          <p className="mt-3 text-sm leading-relaxed text-[#65584a]">We support fiction, memoirs, biographies, children's books, business and nonfiction. Language-pair availability is confirmed before a project is accepted.</p>
        </div>
      </div>
    </section>

    <section className="bg-[#f4e8d0]">
      <div className="container-luxe py-14 md:py-16">
        <SectionEyebrow>How it works</SectionEyebrow>
        <h2 className="mt-3 font-serif text-3xl font-bold md:text-4xl">Four clear steps.</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], i) => <article key={title} className="border-t border-[#c08848] pt-4">
            <p className="font-serif text-2xl font-bold text-[#a8752d]">0{i + 1}</p>
            <h3 className="mt-2 font-serif text-lg font-bold text-[#172b38]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#65584a]">{body}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="bg-white">
      <div className="container-luxe grid gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="md:col-span-4">
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-4xl">A quote based on your book.</h2>
        </div>
        <div className="md:col-span-8">
          <p className="text-base leading-relaxed text-[#4b5862]">Pricing and timing depend on the word count, language pair and manuscript requirements. We provide a clear quote and schedule before you decide whether to proceed.</p>
          <Link to="/get-started" search={{ service: "Book Translation" }} className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Request your quote <ArrowRight size={16}/></Link>
        </div>
      </div>
    </section>

    <section id="translation-faq" className="bg-[#fdf6e6]">
      <div className="container-luxe grid gap-8 py-14 md:grid-cols-12 md:gap-14 md:py-16">
        <div className="md:col-span-4">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-5xl">Questions about book translation</h2>
        </div>
        <div className="md:col-span-8">
          {faqs.map(([question, answer]) => <details key={question} className="border-t border-[#c08848]/40 py-5">
            <summary className="cursor-pointer text-base font-bold leading-snug text-[#172b38] md:text-lg">{question}</summary>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#65584a]">{answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="bg-[#001220] text-[#fdf6e6]">
      <div className="container-luxe py-14 text-center md:py-16">
        <h2 className="mx-auto max-w-3xl font-serif text-3xl font-bold leading-tight md:text-4xl">Ready to bring your book to new readers?</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#e8ddc7]">Tell us the languages and approximate word count. We’ll take it from there.</p>
        <Link to="/get-started" search={{ service: "Book Translation" }} className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#c08848] px-6 py-3 text-sm font-semibold text-[#001220]">Discuss your book <ArrowRight size={16}/></Link>
      </div>
    </section>
  </SiteLayout>;
}
