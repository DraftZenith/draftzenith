import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { useState } from "react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { SERVICES, PORTFOLIO_PROJECTS } from "@/data/services";
import { TEAM_MEMBERS } from "@/data/team";
import { TeamPortrait } from "@/components/site/TeamPortrait";
export const Route=createFileRoute("/")({head:()=>({meta:[{title:"Draft Zenith | Author Branding & Book Visibility"},{name:"description",content:"Professional author branding, digital presentation, reader discovery and creative visibility support."}]}),component:HomePage});
const slug=(s:string)=>s.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const photos=[
["/dz-home/service-author-branding.jpg","Author planning a book and professional online presence"],
["/dz-home/service-pinterest-visibility.jpg","Open book on a stack of books for visual book discovery"],
["/dz-home/service-book-trailer.jpg","Camera and editing equipment for book trailer production"],
["/dz-home/service-book-discovery.jpg","Books arranged on library shelves for reader discovery"],
["/dz-home/service-media-recognition.jpg","Newspaper and editorial media coverage"],
["/dz-home/service-ongoing-visibility.jpg","Laptop workspace for ongoing author visibility management"],
["/dz-home/book-translation-visual.svg","Illustration of an open book and multilingual letterforms representing human book translation"]
];
const projectPhotos=[
"/dz-home/portfolio-women-gone-wild.jpg",
"/dz-home/portfolio-outback-odyssey-discussion.jpg",
"/dz-home/portfolio-kanfmatic-agency.jpg",
"/dz-home/portfolio-goodreads-discovery.jpg"
];
const desc=["Create a recognisable author identity and a polished online home for your books and professional work.","Build a purposeful visual discovery presence with researched keywords, organised boards and custom creative.","Introduce your book through considered visual storytelling shaped around its genre, themes and tone.","Research relevant readers, communities and discovery channels so promotional effort has a clear direction.","Prepare professional press materials and coordinate carefully researched editorial outreach.","Keep agreed visibility activity consistent through content planning, publishing, monitoring and review.","Translate your book for readers in other languages through careful human work that protects its meaning, tone and authorial voice."];
const faqs=[["What types of authors and artists do you support?","We support published and self-published authors, independent writers and artists who want to strengthen how their work is presented and discovered."],["Can I choose just one service?","Yes. You can commission an individual service. We recommend combining services only when there is a clear reason."],["Do you create author websites?","Yes. We design author websites and dedicated book landing pages. Domain, hosting and premium third-party costs are discussed separately."],["Can you manage my Pinterest visibility?","Yes. Support ranges from account setup and optimisation to managed campaigns. The publishing period, creative deliverables and reporting are agreed in advance."],["What do I need to provide?","Usually your book or project details, accurate biography, cover, approved photographs and relevant links."],["Can you help with media coverage and professional recognition?","We research relevant publications, prepare professional materials and coordinate editorial outreach. Publications make their own decisions, so coverage is not guaranteed."],["How do I get started?","Send details through the assessment form. We will review your current position and discuss scope, fees and timing before work begins."]];
function HomePage(){const [open,setOpen]=useState<number|null>(0);return <SiteLayout><script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"WebSite","name":"Draft Zenith","alternateName":"DraftZenith","url":"https://draftzenith.pages.dev/"})}</script><div className="dz-home">
<section className="dz-hero"><div className="container-luxe dz-hero-grid"><div><SectionEyebrow>Author services · Creative visibility</SectionEyebrow><h1>Build a Stronger Presence Around Your Book and Your Work.</h1><p>Draft Zenith helps authors and artists present their work professionally, connect with relevant readers and build a stronger public presence through thoughtful branding, digital presentation and targeted visibility support.</p><div className="dz-actions"><Link to="/services" className="dz-btn dz-primary">Explore Our Services <ArrowRight size={16}/></Link><Link to="/get-started" className="dz-btn dz-outline">Request a Free Assessment</Link></div><div className="dz-note">Thoughtful strategy <b/> Coordinated creative support <b/> Solutions built around your goals</div></div><div className="dz-hero-photo"><img src="/dz-home/hero-editorial.jpg" alt="A book and laptop arranged in an editorial workspace"/><div><small>Thoughtful presentation</small><strong>Every story deserves a clear place to begin.</strong></div></div></div></section>
<section className="bg-[#f5eee3] py-8 md:py-12" aria-label="Draft Zenith storytelling scene"><div className="container-luxe"><div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-[#B8895A]/50 shadow-xl"><img src="/dz-home/storytelling-scene.svg" alt="A professional presenter reads and turns pages of a book, then gestures to an attentive audience who applaud." width="1200" height="620" loading="lazy" decoding="async" className="block h-auto w-full"/></div></div></section>
<section className="dz-trust"><div className="container-luxe">{["Thoughtful Creative Strategy","Coordinated Professional Support","Solutions Built Around Your Goals"].map(x=><p key={x}><Check size={17}/>{x}</p>)}</div></section>
<section className="dz-intro"><div className="container-luxe"><div><SectionEyebrow>Who we are</SectionEyebrow><h2>More Than Book Promotion. A Stronger Professional Presence.</h2></div><div><p>Draft Zenith brings together branding, digital presentation, audience discovery, visual storytelling and professional recognition. Each part is considered in relation to your work, your audience and the direction you want to take.</p><Link to="/about" className="dz-link">Discover Draft Zenith <ArrowUpRight size={16}/></Link></div></div></section>
<section className="dz-services"><div className="container-luxe"><div className="dz-heading"><div><SectionEyebrow>Our services</SectionEyebrow><h2>Creative and Strategic Support for Every Stage of Your Visibility.</h2></div><p>Choose the support that matches your priorities. Each service is shaped around your book, your audience and the outcome you want to work towards.</p></div><div className="dz-cards">{SERVICES.map((s,i)=><article key={s.category}>{s.category === "Book Translation" ? <a href="/book-translation" className="dz-card-image"><img src={photos[i][0]} alt={photos[i][1]} loading="lazy"/><span>0{i+1}</span></a> : <Link to="/services/$slug" params={{slug:slug(s.category)}} className="dz-card-image"><img src={photos[i][0]} alt={photos[i][1]} loading="lazy"/><span>0{i+1}</span></Link>}<div><h3>{s.category.replace(/ & /g," and ")}</h3><p>{desc[i]}</p>{s.category === "Book Translation" ? <a href="/book-translation" className="dz-link">Learn More <ArrowUpRight size={15}/></a> : <Link to="/services/$slug" params={{slug:slug(s.category)}} className="dz-link">Learn More <ArrowUpRight size={15}/></Link>}</div></article>)}</div></div></section>
<section className="dz-dark"><div className="container-luxe dz-split"><div><SectionEyebrow tone="light">Why Draft Zenith</SectionEyebrow><h2>A Team Behind Your Book's Next Stage of Growth.</h2><p>Connected creative and strategic support helps the different parts of your public presence work together. We agree on the work, responsibilities and scope before each project begins.</p></div><ul>{["Coordinated creative and strategic support","Professional website and landing-page development","Custom visual content shaped around your work","Research-led audience and reader discovery","Personalised publicity and editorial outreach","Ongoing visibility planning and management"].map((x,i)=><li key={x}><em>0{i+1}</em>{x}</li>)}</ul></div></section>
<section className="bg-white py-16 text-[#03111E] md:py-24">
  <div className="container-luxe grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
    <div>
      <SectionEyebrow>Meet the team</SectionEyebrow>
      <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">Meet the People Behind Your Progress.</h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-[#455360]">From digital presentation and marketing to reader engagement, publishing support and translation, our specialists bring different areas of expertise together to support your work.</p>
      <a href="/about#our-team" className="dz-link">Meet Our Team <ArrowUpRight size={16}/></a>
    </div>
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {TEAM_MEMBERS.slice(0,4).map((member) => (
        <a href="/about#our-team" key={member.name} className="group block min-w-0">
          <TeamPortrait index={member.portraitIndex} alt={`Portrait of ${member.name}`} className="border border-[#B8895A]/50 transition duration-300 group-hover:shadow-md" />
          <span className="mt-3 block font-serif text-base leading-tight">{member.name}</span>
          <span className="mt-1 block text-xs leading-relaxed text-[#725337]">{member.title}</span>
        </a>
      ))}
    </div>
  </div>
</section>
<section className="dz-process"><div className="container-luxe"><SectionEyebrow>How it works</SectionEyebrow><h2>A Clear Process. Work Built Around Your Goals.</h2><ol>{[["01","Tell Us About Your Work","Share your project, current presence and priorities."],["02","Receive Your Assessment","We review the information and identify the needs that matter."],["03","Get Your Recommended Plan","You receive scope, deliverables, fees and timing."],["04","Our Team Gets to Work","We carry out the agreed work and provide updates."]].map(x=><li key={x[0]}><em>{x[0]}</em><h3>{x[1]}</h3><p>{x[2]}</p></li>)}</ol></div></section>
<section className="dz-projects"><div className="container-luxe"><div className="dz-heading"><div><SectionEyebrow>Selected projects</SectionEyebrow><h2>See the Work Behind the Results.</h2></div><Link to="/portfolio" className="dz-link">Explore the portfolio <ArrowRight size={16}/></Link></div><div className="dz-project-grid">{PORTFOLIO_PROJECTS.map((p,i)=>{const projectHref=i===1?"https://www.goodreads.com/topic/show/24779734-the-land-doesn-t-know-you-how-do-you-learn-to-belong":i===3?"https://robert-henry-reader-engagement.authorbloomcircle.workers.dev/":p.href;return <article key={p.name}><div className="dz-project-photo"><img src={projectPhotos[i]} alt={"Genuine project screenshot: "+p.name} loading="lazy"/></div><div><h3>{p.name}</h3><p>{p.description}</p>{projectHref&&<a href={projectHref} target="_blank" rel="noopener noreferrer" className="dz-link">View project <ArrowUpRight size={15}/></a>}</div></article>})}</div>
<div className="mt-10 grid gap-6 lg:grid-cols-2">
  <article className="border border-[#B8895A]/35 bg-white p-5 md:p-6">
    <div className="mb-5">
      <SectionEyebrow>Goodreads · Before &amp; after</SectionEyebrow>
      <h3 className="mt-3 font-serif text-2xl text-[#03111E]">Goodreads Photobook Transformation</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#53606b]">Improving Book Discovery Through Goodreads. In the earlier screenshot, <em>Atlas of Brutalist Architecture</em> showed an average rating of 3.60 from 11 ratings. In the later screenshot, it showed 4.50 from 131 ratings on the Photography and Design Books shelf. These are the Goodreads figures visible in the supplied captures, not a claim that this work caused changes to reader ratings.</p><div className="mt-5 grid grid-cols-2 gap-px bg-[#d7cbb7]"><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3.60</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">4.50</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">11</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">131</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Ratings</p></div></div>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <figure className="min-w-0">
        <a href="/dz-home/goodreads-photography-design-before.png" target="_blank" rel="noopener noreferrer" aria-label="Open original before screenshot">
          <img src="/dz-home/goodreads-photography-design-before.png" width="853" height="266" alt="Original Goodreads Photography and Design Books shelf screenshot before" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
        </a>
      </figure>
      <figure className="min-w-0">
        <a href="/dz-home/goodreads-photography-design-after.png" target="_blank" rel="noopener noreferrer" aria-label="Open original after screenshot">
          <img src="/dz-home/goodreads-photography-design-after.png" width="1234" height="652" alt="Original Goodreads Photography and Design Books shelf screenshot after" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
        </a>
      </figure>
    </div>
    </article>
  <article className="border border-[#B8895A]/35 bg-white p-5 md:p-6">
    <div className="mb-5">
      <SectionEyebrow>Goodreads · Photo-book example</SectionEyebrow>
      <h3 className="mt-3 font-serif text-2xl text-[#03111E]">Through the Lens: National Geographic Greatest Photographs</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#53606b]">The title appears at position #11 in both captures. The earlier screenshot shows an average rating of 3.20 from 101 ratings, with a list score of 23 and 1 vote. The later screenshot shows an average rating of 4.19 from 1,198 ratings, with a list score of 251 and 3 votes. These are the figures displayed in the supplied Goodreads screenshots, not guaranteed or independently attributable results.</p><div className="mt-5 grid grid-cols-2 gap-px bg-[#d7cbb7]"><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3.20</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">4.19</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Average rating</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">101</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">1,198</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Ratings</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">23</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · List score</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">251</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · List score</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">1</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">Before · Votes</p></div><div className="bg-[#fffaf1] p-4"><p className="font-serif text-3xl text-[#a45d47] tabular-nums">3</p><p className="mt-2 text-xs leading-relaxed text-[#626660]">After · Votes</p></div></div>
    </div>
    <div className="grid gap-4">
      <figure className="min-w-0">
        <a href="/dz-home/goodreads-photobook-before.png" target="_blank" rel="noopener noreferrer" aria-label="Open original photo-book before screenshot">
          <img src="/dz-home/goodreads-photobook-before.png" width="1160" height="146" alt="Original Goodreads list screenshot for Through the Lens before" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
        </a>
      </figure>
      <figure className="min-w-0">
        <a href="/dz-home/goodreads-photobook-after.png" target="_blank" rel="noopener noreferrer" aria-label="Open original photo-book after screenshot">
          <img src="/dz-home/goodreads-photobook-after.png" width="1156" height="159" alt="Original Goodreads list screenshot for Through the Lens after" loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
        </a>
      </figure>
    </div>
    </article>
</div>
<small className="dz-caption">Project links lead to the referenced work. No performance outcome is presented as a guarantee of future results.</small></div></section>
<section className="dz-dark"><div className="container-luxe dz-split"><div><SectionEyebrow tone="light">A connected presence</SectionEyebrow><h2>Your Online Presence Should Work as Hard as Your Work Does.</h2><p>A clear, coordinated presence makes it easier for readers, media contacts and professional partners to understand what you create and where to explore next.</p></div><div className="dz-benefits">{[["Present Your Work Professionally","A consistent identity helps people understand what you create."],["Give Readers a Place to Explore","A well-structured website brings essential details and links together."],["Improve Routes to Discovery","Relevant content and audience research create more ways to encounter your work."],["Build a Professional Record","Press materials and verified coverage can support proposals and portfolios."]].map((x,i)=><article key={x[0]}><em>0{i+1}</em><div><h3>{x[0]}</h3><p>{x[1]}</p></div></article>)}</div></div></section>
<section className="dz-faq"><div className="container-luxe dz-faq-grid"><div><SectionEyebrow>Questions, answered</SectionEyebrow><h2>A Few Things You May Want to Know.</h2><p>For a question about a particular book, service or project, include it in your assessment request.</p><Link to="/get-started" className="dz-link">Ask us about your project <ArrowRight size={15}/></Link></div><div>{faqs.map(([q,a],i)=><div className="dz-faq-row" key={q}><button type="button" aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{q}<Plus size={18} className={open===i?"rotate-45":""}/></button>{open===i&&<p>{a}</p>}</div>)}</div></div></section>
<section className="dz-cta"><div className="container-luxe"><SectionEyebrow tone="light">Start with a conversation</SectionEyebrow><h2>Your Work Deserves More Than an Online Presence. It Deserves a Clear Direction.</h2><p>Tell us about your book or creative project. We'll assess your current position and help identify practical ways to strengthen its presentation, visibility and professional presence.</p><Link to="/get-started" className="dz-btn dz-gold">Request Your Free Assessment <ArrowRight size={16}/></Link></div></section>
</div></SiteLayout>}
