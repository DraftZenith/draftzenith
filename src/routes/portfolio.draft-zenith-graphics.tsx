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
      <section className="bg-[#eef3f5]">
        <div className="container-luxe py-14 md:py-20">
          <div className="mb-12 max-w-3xl">
            <SectionEyebrow>Draft Zenith Graphics · Selected visual work</SectionEyebrow>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#071b2b] md:text-5xl">Design that brings ideas to life.</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#596572]">A selection of book mockups, branded products and educational card designs, presented category by category.</p>
          </div>

          <div className="space-y-16">
            <section className="space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#cbd7dc] pb-4">
                <span className="font-serif text-3xl text-[#159b94]">01</span>
                <div><h2 className="font-serif text-2xl text-[#071b2b] md:text-3xl">Book mockups &amp; cover presentation</h2><p className="mt-2 text-sm text-[#596572]">Hardcover concepts, 3D book views, cover and spine presentation.</p></div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <figure className="overflow-hidden border border-[#d7e0e3] bg-white p-3 shadow-[0_12px_35px_rgba(7,27,43,0.08)]"><img src="https://media.canva.com/v2/document-image/hash:-201076804/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAOhnG6NLD6dS9vbGseWLruYdq12KQ1qJOCk7CZY31C6t&exp=1798529581&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D41629%26X-Amz-Signature%3D9b4056d6b81a27c88d83e11b0c4730d459f5cf32646dfe434a114aced8dbff4f%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252007%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAADTRpciALTGxBAQUZyxkFot2fDiENZ0WjI0-5hQAMbxC&page=4&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Book mockup and cover design examples" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full object-contain max-w-[760px]"/></figure>
                <figure className="overflow-hidden border border-[#d7e0e3] bg-white p-3 shadow-[0_12px_35px_rgba(7,27,43,0.08)]"><img src="https://media.canva.com/v2/document-image/hash:-369565589/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAGSUcsftot2cut-kZMG7C_wndM2y6HKeA3o1orc0lxWt&exp=1798529581&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D41629%26X-Amz-Signature%3D9b4056d6b81a27c88d83e11b0c4730d459f5cf32646dfe434a114aced8dbff4f%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252007%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAB8ZOVSqVgHshtzGdxsPPXLUG0PGnxBSkQ3iw6dHdkLp&page=5&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Book cover and spine presentation" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full object-contain max-w-[760px]"/></figure>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#cbd7dc] pb-4"><span className="font-serif text-3xl text-[#159b94]">02</span><div><h2 className="font-serif text-2xl text-[#071b2b] md:text-3xl">Product branding &amp; packaging</h2><p className="mt-2 text-sm text-[#596572]">Distinctive product identity, packaging artwork and coordinated presentation.</p></div></div>
              <figure className="overflow-hidden border border-[#d7e0e3] bg-white p-3 shadow-[0_12px_35px_rgba(7,27,43,0.08)]"><img src="https://media.canva.com/v2/document-image/hash:1176774226/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAFaDXSYsw-PIEDgs4l8_rqUuDD-pEjrUmTeyoWmCKi4_&exp=1798529581&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D41629%26X-Amz-Signature%3D9b4056d6b81a27c88d83e11b0c4730d459f5cf32646dfe434a114aced8dbff4f%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252007%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAMYN3umejdnpwqkSpSdcGU71IC2-CbRdX8BqqpGqkToG&page=2&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Product branding and packaging mockups" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full object-contain max-w-[900px]"/></figure>
            </section>

            <section className="space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#cbd7dc] pb-4"><span className="font-serif text-3xl text-[#159b94]">03</span><div><h2 className="font-serif text-2xl text-[#071b2b] md:text-3xl">Educational cards &amp; flashcards</h2><p className="mt-2 text-sm text-[#596572]">Learning decks, illustrated cards and thoughtfully packaged educational sets.</p></div></div>
              <figure className="overflow-hidden border border-[#d7e0e3] bg-white p-3 shadow-[0_12px_35px_rgba(7,27,43,0.08)]"><img src="https://media.canva.com/v2/document-image/hash:-449530796/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAKHa1T5DLDGymADd7BDtgpzP1RS2Wk_nLNk2csHK65WQ&exp=1798529581&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D41629%26X-Amz-Signature%3D9b4056d6b81a27c88d83e11b0c4730d459f5cf32646dfe434a114aced8dbff4f%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252007%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAAmN4tHb2rPq0RIqkIds25T_JUfmYgH7LSL4DRa14fDm&page=6&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Educational card and flashcard designs" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full object-contain max-w-[900px]"/></figure>
            </section>

            <section className="space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#cbd7dc] pb-4"><span className="font-serif text-3xl text-[#159b94]">04</span><div><h2 className="font-serif text-2xl text-[#071b2b] md:text-3xl">Vocabulary &amp; alphabet cards</h2><p className="mt-2 text-sm text-[#596572]">Illustrated vocabulary and alphabet learning cards for young learners.</p></div></div>
              <figure className="overflow-hidden border border-[#d7e0e3] bg-white p-3 shadow-[0_12px_35px_rgba(7,27,43,0.08)]"><img src="https://media.canva.com/v2/document-image/hash:90508610/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAOX6tKvzFQsDSuxiIiFCCl2unqBSUQKbxkdS-ak1goB6&exp=1798529581&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D41629%26X-Amz-Signature%3D9b4056d6b81a27c88d83e11b0c4730d459f5cf32646dfe434a114aced8dbff4f%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252007%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAAFL1WcyngGw-OPwUqfx9xlS-9OSbGdtpbi_g9PQPIivC&page=7&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Vocabulary and alphabet card examples" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full object-contain max-w-[900px]"/></figure>
            </section>

            <section className="space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#cbd7dc] pb-4"><span className="font-serif text-3xl text-[#159b94]">05</span><div><h2 className="font-serif text-2xl text-[#071b2b] md:text-3xl">Card systems &amp; product presentation</h2><p className="mt-2 text-sm text-[#596572]">Complete deck concepts, information layouts and finished product mockups.</p></div></div>
              <figure className="overflow-hidden border border-[#d7e0e3] bg-white p-3 shadow-[0_12px_35px_rgba(7,27,43,0.08)]"><img src="https://media.canva.com/v2/document-image/hash:-1300222879/height:508/id:DAHekCee4zg/type:B/width:393?brand=BAHS_M-AB9Y&csig=AAAAAAAAAAAAAAAAAAAAAF4tQpBR3jdLNdRUUnUXUCwq9M-KhQ8UoZx3TJ2N6m6U&exp=1798529581&fallback=https%3A%2F%2Fs3.amazonaws.com%2Fstatic.canva.com%2Fdefault_thumbnail.gif%3FX-Amz-Algorithm%3DAWS4-HMAC-SHA256%26X-Amz-Credential%3DAKIAQYCGKMUH3A453UCI%252F20261228%252Fus-east-1%252Fs3%252Faws4_request%26X-Amz-Date%3D20261228T192734Z%26X-Amz-Expires%3D41629%26X-Amz-Signature%3D9b4056d6b81a27c88d83e11b0c4730d459f5cf32646dfe434a114aced8dbff4f%26X-Amz-SignedHeaders%3Dhost%26response-expires%3DTue%252C%252029%2520Dec%25202026%252007%253A01%253A23%2520GMT&fallbackstale=T&osig=AAAAAAAAAAAAAAAAAAAAADCBRHm5Horkf53ylifI9pNyIofUoqW021DJEK4-7866&page=8&signed=brand%2Cfallback%2Cfallbackstale%2Cpage%2Cversion&signer=document-rpc&version=1" alt="Card systems and product presentation designs" width="393" height="508" loading="lazy" decoding="async" className="mx-auto block h-auto w-full object-contain max-w-[900px]"/></figure>
            </section>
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



    </>
  );
}
