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
        <div className="flex flex-col items-start gap-3">
          <Link to="/get-started" className="inline-flex items-center gap-2 text-sm text-[#FBF4E5] transition hover:text-[#DEB580]">Contact Draft Zenith <ArrowUpRight size={14}/></Link>
          <a href="https://www.pinterest.com/Draftzenith/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest — Draft Zenith" className="inline-flex items-center gap-2 text-sm text-[#FBF4E5] transition hover:text-[#DEB580]"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="#E60023"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.43 7.627 11.176-.105-.949-.2-2.404.042-3.441.219-.938 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.669.967-2.916 2.171-2.916 1.024 0 1.518.77 1.518 1.693 0 1.031-.656 2.571-.994 4.004-.283 1.197.6 2.172 1.78 2.172 2.136 0 3.777-2.252 3.777-5.501 0-2.877-2.067-4.887-5.019-4.887-3.418 0-5.425 2.565-5.425 5.216 0 1.034.398 2.143.894 2.746.098.12.112.225.083.347l-.331 1.345c-.053.217-.174.263-.401.159-1.499-.698-2.436-2.89-2.436-4.65 0-3.786 2.75-7.26 7.929-7.26 4.164 0 7.402 2.967 7.402 6.931 0 4.137-2.608 7.466-6.227 7.466-1.216 0-2.36-.632-2.75-1.379l-.748 2.853c-.27 1.039-1.002 2.341-1.492 3.135A12 12 0 1 0 12 0z"/></svg><span>Pinterest</span></a>
          <a href="mailto:DraftZenith@gmail.com" className="inline-flex items-center gap-2 text-sm text-[#FBF4E5] transition hover:text-[#DEB580]"><Mail size={15}/> DraftZenith@gmail.com</a>
        </div>
      </div>
    </div>
    <div className="border-t border-[#B8895A]">
      <div className="container-luxe flex flex-col gap-3 py-5 text-xs text-[#aeada4] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2021 Draft Zenith. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-5"><Link to="/privacy" className="transition hover:text-[#DEB580]">Privacy Notice</Link><span>Author services · Book visibility · Creative presence</span></div>
      </div>
    </div>
  </footer>;
}
