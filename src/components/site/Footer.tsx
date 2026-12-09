import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { SERVICES } from "@/data/services";

const slugify = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const exploreLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Portfolio", "/portfolio"],
  ["How It Works", "/how-it-works"],
  ["Contact", "/get-started"],
] as const;

export function Footer() {
  return <footer className="border-t border-[#B8895A] bg-[#03111E] text-[#FBF4E5]">
    <div className="container-luxe grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4 md:py-20">
      <div className="space-y-5 md:col-span-1">
        <Link to="/" className="inline-flex items-center gap-3">
          <img src="/draft-zenith-logo.jpg" alt="Draft Zenith official logo" width="64" height="64" className="h-14 w-14 rounded-full object-contain" />
          <span className="font-serif text-2xl tracking-tight">Draft Zenith</span>
        </Link>
        <p className="max-w-sm text-sm leading-[1.85] text-[#FBF4E5]">Author services and creative visibility support for authors and artists. We bring branding, digital presentation, audience discovery and professional outreach together around your goals.</p>
        <Link to="/get-started" className="inline-flex items-center gap-2 border border-[#B8895A] px-4 py-3 text-sm text-[#FBF4E5] transition hover:bg-[#B8895A]">Request an assessment <ArrowUpRight size={15}/></Link>
      </div>
      <div className="md:col-span-1">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#DEB580]">Explore</h2>
        <ul className="mt-5 space-y-3 text-sm text-[#FBF4E5]">
          {exploreLinks.map(([label,href])=><li key={href}><Link to={href} className="transition hover:text-[#DEB580]">{label}</Link></li>)}
        </ul>
      </div>
      <div className="md:col-span-3">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#DEB580]">Our services</h2>
        <ul className="mt-5 space-y-3 text-sm text-[#FBF4E5]">
          {SERVICES.map(service=><li key={service.category}><Link to="/services/$slug" params={{slug:slugify(service.category)}} className="transition hover:text-[#DEB580]">{service.category.replace(/ & /g, " and ")}</Link></li>)}
        </ul>
      </div>
      <div className="space-y-4 md:col-span-1">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#DEB580]">Contact</h2>
        <p className="text-sm leading-[1.8] text-[#FBF4E5]">Tell us about your book, author brand or creative project.</p>
        <Link to="/get-started" className="inline-flex items-center gap-2 text-sm text-[#FBF4E5] transition hover:text-[#DEB580]">Contact Draft Zenith <ArrowUpRight size={14}/></Link>
        <a href="https://www.pinterest.com/Draftzenith/" target="_blank" rel="noopener noreferrer" className="block text-sm text-[#FBF4E5] transition hover:text-[#DEB580]">Pinterest</a>
        <a href="mailto:DraftZenith@gmail.com" className="inline-flex items-center gap-2 text-sm text-[#FBF4E5] transition hover:text-[#DEB580]"><Mail size={15}/> DraftZenith@gmail.com</a>
      </div>
    </div>
    <div className="border-t border-[#B8895A]">
      <div className="container-luxe flex flex-col gap-3 py-5 text-xs text-[#aeada4] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Draft Zenith. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-5"><Link to="/privacy" className="transition hover:text-[#DEB580]">Privacy Notice</Link><span>Author services · Book visibility · Creative presence</span></div>
      </div>
    </div>
  </footer>;
}
