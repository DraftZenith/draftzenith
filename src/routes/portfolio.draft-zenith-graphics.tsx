import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Layers3,
  Package,
} from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/portfolio/draft-zenith-graphics")({
  head: () => ({
    meta: [
      { title: "Draft Zenith Graphics Mockup | Draft Zenith" },
      {
        name: "description",
        content:
          "Explore Draft Zenith Graphics visual samples across book mockups, cover presentation, educational cards, flashcards, product branding and packaging.",
      },
      { property: "og:title", content: "Draft Zenith Graphics Mockup | Draft Zenith" },
      {
        property: "og:description",
        content:
          "A selected visual portfolio of book mockups, educational cards, flashcards and coordinated product packaging.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://draftzenith.pages.dev/portfolio/draft-zenith-graphics",
      },
    ],
  }),
  component: DraftZenithGraphicsPage,
});

const categories = [
  {
    number: "01",
    title: "Book mockups & presentation",
    description:
      "Cover concepts, 3D book views, spine and interior presentation, and multi-book product imagery.",
    icon: BookOpen,
    points: ["Cover and spine presentation", "3D book mockups", "Interior and product views"],
  },
  {
    number: "02",
    title: "Educational cards & flashcards",
    description:
      "Illustrated learning cards, vocabulary and alphabet decks, conversation cards and themed learning sets.",
    icon: GraduationCap,
    points: ["Illustrated card fronts", "Learning decks and flashcards", "Deck and box presentation"],
  },
  {
    number: "03",
    title: "Product branding & packaging",
    description:
      "Coordinated packaging concepts that help books, card decks and related products feel like one collection.",
    icon: Package,
    points: ["Card and book packaging", "Box and product mockups", "Consistent collection styling"],
  },
  {
    number: "04",
    title: "Card systems & product presentation",
    description:
      "Organised card layouts and information design, with attention to legibility, visual consistency and presentation.",
    icon: Layers3,
    points: ["Front-and-back card layouts", "Typography and visual hierarchy", "Structured product systems"],
  },
];

const projectSteps = [
  ["01", "Understand the product", "Clarify the audience, purpose, content and intended use."],
  ["02", "Establish the visual direction", "Set the typography, colour palette, illustration style and layout."],
  ["03", "Develop the design system", "Build consistent covers, cards, packaging and supporting layouts."],
  ["04", "Prepare and review files", "Check dimensions, bleed, safe areas and image quality."],
  ["05", "Deliver organised assets", "Provide approved files and presentation mockups in the agreed formats."],
];

function DraftZenithGraphicsPage() {
  return <SiteLayout><DraftZenithGraphicsContent /></SiteLayout>;
}

export function DraftZenithGraphicsContent() {
  return (
    <>
      <section className="overflow-hidden bg-[#071b2b] text-[#fffdf8]">
        <div className="container-luxe pb-16 pt-36 md:pb-20 md:pt-44">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-[#d7e2e5] transition-colors hover:text-[#25aaa2]"
          >
            <ArrowLeft size={15} /> Back to portfolio
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <SectionEyebrow tone="light">Draft Zenith Graphics · Selected visual work</SectionEyebrow>
              <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
                Draft Zenith Graphics <span className="text-[#25aaa2]">Mockup</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#e0e8e8] md:text-lg">
                Thoughtful design. Clear presentation. Professional finish.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#c2d0d3]">
                A selected collection of visual samples across book mockups, educational cards,
                flashcards and coordinated product packaging.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="border border-white/15 bg-[#f3f6f7] p-5 text-[#071b2b]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#178f89]">01 / Books</span>
                <p className="mt-4 font-serif text-2xl leading-tight">Cover concepts &amp; 3D views</p>
                <div className="mt-5 h-1 w-14 bg-[#178f89]" />
              </div>
              <div className="border border-white/15 bg-[#178f89] p-5 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">02 / Learning</span>
                <p className="mt-4 font-serif text-2xl leading-tight">Cards &amp; flashcards</p>
                <div className="mt-5 h-1 w-14 bg-white/80" />
              </div>
              <div className="border border-white/15 bg-[#172c43] p-5 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#65c6bd]">03 / Packaging</span>
                <p className="mt-4 font-serif text-2xl leading-tight">Product identity &amp; boxes</p>
                <div className="mt-5 h-1 w-14 bg-[#25aaa2]" />
              </div>
              <div className="border border-white/15 bg-[#e9eef1] p-5 text-[#071b2b]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#178f89]">04 / Systems</span>
                <p className="mt-4 font-serif text-2xl leading-tight">Layouts &amp; presentation</p>
                <div className="mt-5 h-1 w-14 bg-[#178f89]" />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.15em] text-[#d7e2e5]">
            <span>Book mockups</span><span className="text-[#25aaa2]">•</span>
            <span>Educational flashcards</span><span className="text-[#25aaa2]">•</span>
            <span>Product presentation</span>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-luxe py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <SectionEyebrow>What the portfolio covers</SectionEyebrow>
              <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight text-[#071b2b] md:text-4xl">
                Visual work shaped around the finished product.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#596572]">
              The collection brings together presentation concepts for books and educational
              products. Each area focuses on how the design works as a complete, recognisable
              product—not only as an isolated graphic.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article
                  key={category.number}
                  className="flex h-full flex-col border border-[#e0e7e9] bg-[#f5f8f9] p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-3xl text-[#159b94]">{category.number}</span>
                    <Icon size={23} strokeWidth={1.5} className="text-[#159b94]" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl leading-tight text-[#071b2b]">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#596572]">
                    {category.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#dce5e7] pt-4">
                    {category.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-[#43515d]">
                        <span className="mt-[6px] size-1.5 shrink-0 rounded-full bg-[#159b94]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="visual-portfolio" className="bg-[#eef3f5]">
        <div className="container-luxe py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-[0.82fr_1.18fr] md:items-end">
            <div>
              <SectionEyebrow>Selected visual portfolio</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#071b2b] md:text-4xl">
                Explore the graphics collection.
              </h2>
            </div>
            <div>
              <p className="max-w-2xl text-sm leading-relaxed text-[#596572]">
                Browse all nine pages directly below. The graphics are displayed on this page, without opening a Canva viewer or sending visitors away from Draft Zenith.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-5">
            <figure key="01" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">01</span>
                <span className="text-sm font-semibold text-[#071b2b]">Draft Zenith Graphics — overview</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:701440173/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAACpyD0YOTzTbvpHdJLjSLGU0pYaDq1Z6kEDhz7lMtwtx&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAABvEMorwQmJLLQ557hIPHh8BJElPyrpbTNgZwUF6K1u-&page=1&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Draft Zenith Graphics — overview" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="02" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">02</span>
                <span className="text-sm font-semibold text-[#071b2b]">Design portfolio</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:1176774226/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAADeuzFURPdnbn2XfTR_gl1JZSF3L4fd0lWvqIsygl9eQ&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAKLIM-LKR58CyRkq0lAq6P12utprHL5OQmzoR_xFUBCE&page=2&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Design portfolio" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="03" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">03</span>
                <span className="text-sm font-semibold text-[#071b2b]">What we do</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:-784667545/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAABJ6NqKH0EobOSq4vjOAr8OCNwijPl0qBuvf84T6nzjz&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAF4-3Sin2YI59wCwNVjN9YYIZ7wDUb2KZiTN8tlkvWIP&page=3&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="What we do" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="04" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">04</span>
                <span className="text-sm font-semibold text-[#071b2b]">Book mockups and presentation</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:-201076804/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAC5Y0Gud-bL2weWxj8tEat6jFo2NU-f23zneMYFjdA3Y&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAGyMQWdyQPinRPqZPv2whDwkYdbn-Py0Cum4ucN-JTj1&page=4&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Book mockups and presentation" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="05" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">05</span>
                <span className="text-sm font-semibold text-[#071b2b]">Additional book-cover presentation</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:-369565589/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAElCM90z7IRlALY8DCLqckhdsZPqs1rMwnkpGahipn5y&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAJexjQfHivqRPsee3ufxJiCD7zw37SxRTkTbgc30dVCp&page=5&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Additional book-cover presentation" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="06" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">06</span>
                <span className="text-sm font-semibold text-[#071b2b]">Educational cards and flashcards</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:-449530796/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAFLBiVDZwGjVHHvSCwd7ixJLBXQRICqXjUiLXfCqWJ4f&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAMuEj6UnkDWyTArQXTHLmlgz28AmVoTBoH5H4KFkqNdV&page=6&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Educational cards and flashcards" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="07" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">07</span>
                <span className="text-sm font-semibold text-[#071b2b]">Vocabulary and alphabet learning cards</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:90508610/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAOv_s12WhOWb-ohtLcovt-2JOdv3sY6hgvudtwVIscZe&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAL4ugiuOg4CoNbDLMQHaJQT2GExZAuxbQX2xrSQ1sgZQ&page=7&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Vocabulary and alphabet learning cards" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="08" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">08</span>
                <span className="text-sm font-semibold text-[#071b2b]">Card systems and product presentation</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:-1300222879/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAIHkMmB0G8wEYYwMK-bzp9RC5nWGD-uRZgXZwkonQ0Ys&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAABlvkE1gzubcSxCEGuK9qsY7V4iRpxLVaRUaojVr-ZpT&page=8&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Card systems and product presentation" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
            <figure key="09" className="overflow-hidden border border-[#d7e0e3] bg-white shadow-[0_12px_35px_rgba(7,27,43,0.08)]">
              <figcaption className="border-b border-[#e5eaec] px-4 py-3">
                <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-[#159b94]">09</span>
                <span className="text-sm font-semibold text-[#071b2b]">Project approach and delivery</span>
              </figcaption>
              <img src="https://media.canva.com/v2/document-image/hash:613565818/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAELODIvAYF9I_AZjOU-Cp7-__1bE40dGB6tK7WRK6roE&exp=1798525981&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D38029%26X-Amz-Signature%3D7df8a1d07fb8fcba597d9d666d75171d78b4fb21b1d99b7cd245b0871cebee56%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252006%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAOMS-e9ZrpvviGjPOmLh3MUicZhLIEuxosbhuq1UHQ6W&page=9&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Project approach and delivery" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-[760px] object-contain"/>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-luxe py-14 md:py-20">
          <div className="max-w-2xl">
            <SectionEyebrow>How we approach a project</SectionEyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#071b2b] md:text-4xl">
              From initial brief to organised, production-aware design.
            </h2>
          </div>
          <ol className="mt-10 grid gap-0 border-y border-[#dce5e7] sm:grid-cols-2 lg:grid-cols-5">
            {projectSteps.map(([number, title, description], index) => (
              <li
                key={number}
                className={`py-6 sm:px-5 lg:border-r lg:border-[#dce5e7] lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0 ${index > 1 ? "sm:border-t sm:border-[#dce5e7] lg:border-t-0" : ""}`}
              >
                <span className="font-serif text-3xl text-[#159b94]">{number}</span>
                <h3 className="mt-4 font-serif text-xl leading-tight text-[#071b2b]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#596572]">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#071b2b] text-white">
        <div className="container-luxe flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <SectionEyebrow tone="light">Draft Zenith Graphics</SectionEyebrow>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight md:text-4xl">
              Let’s build something clear, useful and memorable.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c2d0d3]">
              Share your product idea, current materials and intended audience to discuss a suitable design scope.
            </p>
          </div>
          <a
            href="#visual-portfolio"
            className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#25aaa2] px-6 py-3 text-sm font-semibold text-[#071b2b] transition-colors hover:bg-[#fffdf8]"
          >
            Explore the designs <ArrowRight size={16} />
          </a>
        </div>
      </section>

    </>
  );
}
