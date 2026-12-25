import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteLayout, SectionEyebrow } from "@/components/site/Layout";
import { SERVICES, PORTFOLIO_PROJECTS } from "@/data/services";
import { TEAM_MEMBERS } from "@/data/team";
import { TeamPortrait } from "@/components/site/TeamPortrait";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Draft Zenith | Author Support That Moves Books Forward" },
    { name: "description", content: "Professional book presentation, human-led translation and thoughtful reader-reach support for authors." },
  ] }),
  component: HomePage,
});

const slug = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const serviceCopy: Record<string, string> = {
  "Author Branding & Digital Presence": "Build a professional author identity and a clear home for your books.",
  "Pinterest Marketing & Book Visibility": "Put your book in front of readers exploring subjects and stories like yours.",
  "Book Trailers & Visual Promotion": "Give readers a compelling visual introduction to your book.",
  "Book Discovery & Audience Development": "Connect your book with relevant readers, communities and conversations.",
  "Media & Professional Recognition": "Present your work to suitable publications and professional audiences.",
  "Ongoing Author Visibility Management": "Keep your author presence active with considered, consistent support.",
  "Book Translation": "Carry your book's voice into another language through human-led translation.",
};
const projectCopy: Record<string, string> = {
  "Women Gone Wild": "Author and book presentation.",
  "Outback Odyssey": "Reader discussion and book engagement.",
  "Kanfmatic Agency": "Website and digital presentation.",
  "Goodreads Discovery": "Book discovery and reader engagement.",
};
const faqs = [
  ["Can I choose just one service?", "Yes. Start with the support that matches your current priority. Other services can be added when they become useful."],
  ["Do you work with published books?", "Yes. We support both published and upcoming books."],
  ["Can you help with translation?", "Yes. We arrange human-led book translation and can support the book's introduction to readers in the new language."],
  ["How do I get started?", "Tell us about your book and what you want to achieve. We will review your request and discuss a suitable scope and fee before work begins."],
];

function HomePage() {
  return <SiteLayout>
    <div className="dz-editorial-home">
      <section className="ed-hero">
        <div className="container-luxe ed-hero-grid">
          <div className="ed-hero-copy">
            <SectionEyebrow>Author support · Book presentation · Reader reach</SectionEyebrow>
            <h1>A good book deserves <em>a wider world.</em></h1>
            <p>We help authors present their books with confidence, reach readers who care about their subject and take their work into new language markets.</p>
            <div className="ed-actions">
              <Link to="/get-started" className="ed-button ed-button-primary">Tell us about your book <ArrowRight size={16}/></Link>
              <Link to="/portfolio" className="ed-text-link">See what we create <ArrowUpRight size={16}/></Link>
            </div>
            <div className="ed-hero-note"><span>Thoughtful support</span><i/><span>Clear project scopes</span><i/><span>International outlook</span></div>
          </div>
          <div className="ed-hero-visual">
            <img src="/dz-home/hero-editorial.jpg" alt="A book and laptop arranged in an editorial workspace"/>
            <div className="ed-image-caption"><span>Draft Zenith</span><strong>Helping meaningful books find their readers.</strong></div>
            <div className="ed-image-index">01 <span>/</span> 04</div>
          </div>
        </div>
      </section>

      <section className="ed-introduction">
        <div className="container-luxe ed-intro-grid">
          <div><SectionEyebrow>What we believe</SectionEyebrow><h2>Publishing a book is a milestone. <em>Reaching its readers is the next chapter.</em></h2></div>
          <div className="ed-intro-copy"><p>A strong book deserves more than a listing online. It needs thoughtful presentation, a clear path to the right readers and the support to grow beyond its first audience.</p><p>That is where Draft Zenith comes in. We bring creative, publishing and reader-engagement capabilities together around the needs of each book.</p><Link to="/about" className="ed-text-link">Get to know Draft Zenith <ArrowUpRight size={16}/></Link></div>
        </div>
      </section>

      <section className="ed-services">
        <div className="container-luxe">
          <div className="ed-section-heading"><div><SectionEyebrow>Ways we can help</SectionEyebrow><h2>Give your book the support <em>it needs next.</em></h2></div><p>Choose one area to improve or bring several together around a bigger goal.</p></div>
          <div className="ed-service-feature">
            <Link to="/book-translation" className="ed-featured-service">
              <div className="ed-featured-image"><img src="/dz-home/book-translation-visual.svg" alt="Book translation and language support illustration"/></div>
              <div className="ed-featured-copy"><span className="ed-number">01 / LANGUAGE</span><h3>Take your book into another language.</h3><p>Human-led translation that respects your voice, meaning and the experience you want readers to have.</p><span className="ed-text-link">Explore book translation <ArrowUpRight size={16}/></span></div>
            </Link>
            <div className="ed-service-list">
              {SERVICES.filter(s => s.category !== "Book Translation").map((service, index) => {
                const path = `/services/${slug(service.category)}`;
                return <Link to={path} className="ed-service-row" key={service.category}><span className="ed-number">0{index + 2}</span><span><strong>{service.category.replace(/ & /g, " and ")}</strong><small>{serviceCopy[service.category]}</small></span><ArrowUpRight size={17}/></Link>;
              })}
            </div>
          </div>
          <div className="ed-all-services"><Link to="/services" className="ed-text-link">Explore all services <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <section className="ed-philosophy">
        <div className="container-luxe ed-philosophy-grid">
          <div><SectionEyebrow tone="light">The Draft Zenith approach</SectionEyebrow><h2>Good work starts with understanding <em>the book.</em></h2><p>We do not begin with a package and try to fit your book into it. We look at what you have, where you want to go and what kind of support will make a meaningful difference.</p><Link to="/how-it-works" className="ed-light-link">How we work <ArrowUpRight size={16}/></Link></div>
          <div className="ed-principles">
            <div><span>01</span><h3>Start with your goal</h3><p>Understand the book, its readers and what you want to achieve.</p></div>
            <div><span>02</span><h3>Agree the right scope</h3><p>Clear deliverables, pricing and expectations before work begins.</p></div>
            <div><span>03</span><h3>Build with care</h3><p>Bring the agreed work together with attention to quality and detail.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-work">
        <div className="container-luxe">
          <div className="ed-section-heading"><div><SectionEyebrow>Selected work</SectionEyebrow><h2>See the care behind <em>the work.</em></h2></div><Link to="/portfolio" className="ed-text-link">Visit the portfolio <ArrowRight size={16}/></Link></div>
          <div className="ed-work-grid">{PORTFOLIO_PROJECTS.slice(0,4).map((project, index) => <article className={index === 0 ? "ed-work-card ed-work-card-large" : "ed-work-card"} key={project.name}><a href={project.href ?? "/portfolio"} target={project.href ? "_blank" : undefined} rel={project.href ? "noopener noreferrer" : undefined} className="ed-work-image"><img src={`/dz-home/${["portfolio-women-gone-wild.jpg","portfolio-outback-odyssey-discussion.jpg","portfolio-kanfmatic-agency.jpg","portfolio-goodreads-discovery.jpg"][index]}`} alt={project.name} loading="lazy"/><span>0{index + 1}</span></a><div className="ed-work-meta"><div><h3>{project.name}</h3><p>{projectCopy[project.name] ?? project.description}</p></div>{project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight size={18}/></a>}</div></article>)}</div>
        </div>
      </section>

      <section className="ed-team">
        <div className="container-luxe ed-team-grid">
          <div className="ed-team-intro"><SectionEyebrow>People behind the work</SectionEyebrow><h2>Specialist skills. <em>One shared purpose.</em></h2><p>Our team brings together creative, publishing and audience-focused skills to help authors move their books forward.</p><Link to="/about" className="ed-text-link">Meet the team <ArrowUpRight size={16}/></Link></div>
          <div className="ed-team-portraits">{TEAM_MEMBERS.slice(0,4).map(member => <Link to="/about" key={member.name} className="ed-person"><TeamPortrait index={member.portraitIndex} alt={`Portrait of ${member.name}`} className="ed-person-photo"/><strong>{member.name}</strong><span>{member.title}</span></Link>)}</div>
        </div>
      </section>

      <section className="ed-faq">
        <div className="container-luxe ed-faq-grid">
          <div><SectionEyebrow>Before we begin</SectionEyebrow><h2>A few things authors <em>often ask.</em></h2><p>If you have a question about your own book, we would be glad to hear from you.</p><Link to="/get-started" className="ed-text-link">Start a conversation <ArrowRight size={16}/></Link></div>
          <div>{faqs.map(([question, answer]) => <details className="ed-faq-item" key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="ed-final-cta"><div className="container-luxe ed-final-inner"><SectionEyebrow tone="light">Your book's next chapter</SectionEyebrow><h2>Let's make the next step <em>count.</em></h2><p>Tell us about your book, what is already in place and where you would like to take it.</p><Link to="/get-started" className="ed-button ed-button-gold">Start a conversation <ArrowRight size={16}/></Link></div></section>
    </div>
  </SiteLayout>;
}
