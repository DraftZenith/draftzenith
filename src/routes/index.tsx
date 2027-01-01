import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { SERVICES, PORTFOLIO_PROJECTS } from "@/data/services";
import { TEAM_MEMBERS } from "@/data/team";
import { TeamPortrait } from "@/components/site/TeamPortrait";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Draft Zenith | Author Support & Reader Reach" },
    { name: "description", content: "Professional book presentation, translation and reader-reach support for authors." },
  ] }),
  component: HomePage,
});

const slug = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const serviceCopy: Record<string, string> = {
  "Author Branding & Digital Presence": "Give your author profile and books a professional online home.",
  "Pinterest Marketing & Book Visibility": "Reach readers browsing topics and books related to yours.",
  "Book Trailers & Visual Promotion": "Introduce your book through engaging visual storytelling.",
  "Book Discovery & Audience Development": "Find relevant readers, communities and places for your book.",
  "Media & Professional Recognition": "Present your work to relevant publications and professional audiences.",
  "Ongoing Author Visibility Management": "Keep your author presence active with planned content and support.",
  "Book Translation": "Bring your book to readers in other languages through human translation.",
};
const projectCopy: Record<string, string> = {
  "Women Gone Wild": "Author and book presentation.",
  "Outback Odyssey": "Reader discussion and book engagement.",
  "Kanfmatic Agency": "Website and digital presentation.",
  "Goodreads Discovery": "Book discovery and reader engagement.",
};
const faqs = [
  ["Can I choose just one service?", "Yes. Start with the service that best matches your current priority. You can add other support later."],
  ["Do you work with published books?", "Yes. We support both published and upcoming books."],
  ["Can you help with translation?", "Yes. We arrange human-led book translation and can also support the book's introduction to readers in the new language."],
  ["How do I get started?", "Tell us about your book and what you want to achieve. We'll recommend a suitable scope and confirm the fee before work begins."],
];

function HomePage() {
  return <SiteLayout>
    <div className="dz-home">
      <section className="dz-hero">
        <div className="container-luxe dz-hero-grid">
          <div>
            <h1>Give Your Book a Stronger Presence. Reach More Readers.</h1>
            <p>Draft Zenith helps authors present their books professionally, reach relevant readers and expand into new language markets.</p>
            <div className="dz-actions">
              <Link to="/services" className="dz-btn dz-primary dz-conversion-cta">Explore Our Services <ArrowRight size={16}/></Link>
              <Link to="/get-started" className="dz-btn dz-outline dz-conversion-secondary">Get Your Free Author Assessment</Link>
            </div>
            <div className="dz-note">Professional presentation <b/> Reader reach <b/> International support</div>
          </div>
          <div className="dz-hero-photo">
            <BookFlow />
            <div><small>Draft Zenith</small><strong>Helping good books find their readers.</strong></div>
          </div>
        </div>
      </section>

      <section className="dz-intro">
        <div className="container-luxe">
          <div><SectionEyebrow>What we do</SectionEyebrow><h2>Practical Support for Your Book's Next Stage.</h2></div>
          <div><p>From a stronger Amazon presence to international recommendations, reader engagement and translation, we help move your book forward.</p><Link to="/about" className="dz-link">About Draft Zenith <ArrowUpRight size={16}/></Link></div>
        </div>
      </section>

      <section className="dz-services">
        <div className="container-luxe">
          <div className="dz-heading">
            <div><SectionEyebrow>Our services</SectionEyebrow><h2>What Does Your Book Need Next?</h2></div>
            <p>Choose one service or combine the support that fits your goal.</p>
          </div>
          <div className="dz-cards">
            {SERVICES.map((service, index) => {
              const path = service.category === "Book Translation" ? "/book-translation" : `/services/${slug(service.category)}`;
              return <article key={service.category}>
                <a href={path} className="dz-card-image">
                  <img src={index === 6 ? "/dz-home/book-translation-visual.svg" : `/dz-home/service-${["author-branding","pinterest-visibility","book-trailer","book-discovery","media-recognition","ongoing-visibility"][index]}.jpg`} alt="" loading="lazy"/>
                  <span>0{index + 1}</span>
                </a>
                <div><h3>{service.category.replace(/ & /g, " and ")}</h3><p>{serviceCopy[service.category]}</p><a href={path} className="dz-link">Explore service <ArrowUpRight size={15}/></a></div>
              </article>;
            })}
          </div>
          <div className="mt-10 text-center"><Link to="/services" className="dz-btn dz-primary dz-conversion-cta">View All Services <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <section className="dz-dark">
        <div className="container-luxe dz-split">
          <div><SectionEyebrow tone="light">Why Draft Zenith</SectionEyebrow><h2>One Team. The Right Support for Your Book.</h2><p>We bring creative, publishing and reader-engagement expertise together around the work you need.</p></div>
          <ul>{["Choose only the services you need","Clear scope and pricing before work begins","Support for local and international audiences"].map((item, index) => <li key={item}><em>0{index + 1}</em>{item}</li>)}</ul>
        </div>
      </section>

      <section className="bg-white py-16 text-[#03111E] md:py-20">
        <div className="container-luxe grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div><SectionEyebrow>Meet the team</SectionEyebrow><h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Specialists Working Behind the Scenes.</h2><p className="mt-4 max-w-xl text-sm leading-relaxed text-[#53606b]">Our team brings together the skills needed to present books professionally and connect them with readers.</p><a href="/about#our-team" className="dz-link">Meet the team <ArrowUpRight size={16}/></a></div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{TEAM_MEMBERS.slice(0,4).map(member => <a href="/about#our-team" key={member.name} className="group block min-w-0"><TeamPortrait index={member.portraitIndex} alt={`Portrait of ${member.name}`} className="border border-[#B8895A]/50"/><span className="mt-3 block font-serif text-base">{member.name}</span><span className="mt-1 block text-xs text-[#725337]">{member.title}</span></a>)}</div>
        </div>
      </section>

      <section className="dz-projects">
        <div className="container-luxe">
          <div className="dz-heading"><div><SectionEyebrow>Selected projects</SectionEyebrow><h2>A Look at Our Work.</h2></div><Link to="/portfolio" className="dz-link">View portfolio <ArrowRight size={16}/></Link></div>
          <div className="dz-project-grid">{PORTFOLIO_PROJECTS.slice(0,4).map((project, index) => <article key={project.name}><div className="dz-project-photo"><img src={`/dz-home/${["portfolio-women-gone-wild.jpg","portfolio-outback-odyssey-discussion.jpg","portfolio-kanfmatic-agency.jpg","portfolio-goodreads-discovery.jpg"][index]}`} alt={project.name} loading="lazy"/></div><div><h3>{project.name}</h3><p>{projectCopy[project.name] ?? project.description}</p>{project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" className="dz-link">View project <ArrowUpRight size={15}/></a>}</div></article>)}</div>
        </div>
      </section>

      <section className="dz-faq">
        <div className="container-luxe dz-faq-grid">
          <div><SectionEyebrow>Questions</SectionEyebrow><h2>Good to Know.</h2><p>Have a question about your book? Tell us about it.</p><Link to="/get-started" className="dz-link">Get started <ArrowRight size={15}/></Link></div>
          <div>{faqs.map(([question, answer]) => <details className="dz-faq-row" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="dz-cta"><div className="container-luxe"><SectionEyebrow tone="light">Start here</SectionEyebrow><h2>Let's Give Your Book a Clearer Route to Readers.</h2><p>Tell us about your book and the result you want to achieve.</p><Link to="/get-started" className="dz-btn dz-gold dz-conversion-cta">Get Your Free Author Assessment <ArrowRight size={16}/></Link></div></section>
    </div>
  </SiteLayout>;
}

const bookLanes = [
  ["cover-a-01.webp", "cover-b-05.webp", "cover-a-07.webp", "cover-b-12.webp", "cover-a-10.webp", "cover-b-02.webp"],
  ["cover-a-08.webp", "cover-b-01.webp", "cover-a-03.webp", "cover-b-09.webp", "cover-a-12.webp", "cover-b-04.webp"],
  ["cover-b-11.webp", "cover-a-05.webp", "cover-b-03.webp", "cover-a-09.webp", "cover-b-07.webp", "cover-a-02.webp"],
  ["cover-a-06.webp", "cover-b-10.webp", "cover-a-11.webp", "cover-b-06.webp", "cover-a-04.webp", "cover-b-08.webp"],
];

function BookFlow() {
  return (
    <div className="dz-book-flow" aria-label="A moving collection of book covers across fiction, memoir, children's books, art, photography and personal development">
      <div className="dz-book-flow__lanes" aria-hidden="true">
        {bookLanes.map((lane, laneIndex) => (
          <div className={`dz-book-flow__lane dz-book-flow__lane--${laneIndex + 1}`} key={laneIndex}>
            <div className="dz-book-flow__track">
              {[0, 1].map((loop) => (
                <div className="dz-book-flow__set" key={loop}>
                  {lane.map((cover, coverIndex) => (
                    <span className="dz-book-flow__book" key={`${loop}-${cover}`}>
                      <img
                        className="dz-book-flow__cover"
                        src={`/dz-home/books/${cover}`}
                        alt=""
                        width="420"
                        height="560"
                        loading={laneIndex === 0 && coverIndex < 2 && loop === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Original, varied book covers move upward in four continuous lanes.</span>
    </div>
  );
}
