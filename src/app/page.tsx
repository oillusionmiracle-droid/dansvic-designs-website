import { imageFor } from "@/lib/site-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Scissors, Layers, Download, Check } from "lucide-react";
import { browseDesigns, getCategoryCounts } from "@/lib/catalog";
import { getSiteContent, getFaqs } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeSearch } from "@/components/home/HomeSearch";
import { DesignGrid } from "@/components/designs/DesignGrid";
import { Container } from "@/components/ui/Section";

export const dynamic = "force-dynamic";
const collections = [
  { n:"01", title:"The embroidery edit", text:"Necklines, pocket details and motifs. A little detail makes all the difference.", image:"/designs/agbada.jpg", href:"/embroidery", tag:"THE SIGNATURE COLLECTION" },
  { n:"02", title:"Wear your imagination", text:"Graphic artwork and expressive patterns for tees, caps and everyday pieces.", image:"/designs/print-tee.jpg", href:"/print", tag:"PRINT & PATTERN" },
];

// Fallback only when the admin FAQ table is empty/unreachable — drafted for client approval.
const FALLBACK_FAQS = [
  { id: "formats", q: "What file formats do the designs come in?", a: "Each design page lists the formats available for that file, along with its dimensions and specifications. Check the design you like before downloading so the format matches your machine or print setup." },
  { id: "download", q: "How do I download a design?", a: "Open the design in the library and use the download option on its page where a verified file is available. If a design has no download yet, talk to the studio and we will help you get it." },
  { id: "licence", q: "Can I use a design on items I sell?", a: "Usage rights are set out on our Usage & copyright page. If you are unsure whether your project is covered, ask the studio before you produce it — we would rather clear it up first." },
  { id: "custom", q: "Can you create a custom design for me?", a: "Yes. Send the studio your idea — a neckline, monogram, cap motif or print — through the contact page or WhatsApp, and we will talk through the details with you." },
  { id: "resize", q: "Can a design be resized or adjusted?", a: "Many designs can be adjusted, but embroidery files have stitch limits, so resizing is not always a simple scale. Tell us the size you need and we will advise on the best version." },
  { id: "free", q: "Are there free designs?", a: "Yes — browse the free downloads section of the library for designs you can start with at no cost." },
];

export default async function HomePage() {
  const [content, categories, designs, faqRows] = await Promise.all([getSiteContent(),getCategoryCounts(),browseDesigns({limit:6,sort:"newest"}),getFaqs().catch(() => [])]);
  const faqs = faqRows.length ? faqRows.slice(0, 6).map((f) => ({ id: f.id, q: f.question, a: f.answer })) : FALLBACK_FAQS;
  return <>
    <Hero content={content} categories={categories} previews={[]}/>
    <HomeSearch/>
    <div className="craft-strip"><div className="craft-track"><div className="craft-track-half"><span>EMBROIDERY</span><span className="craft-star">✳</span><span>MONOGRAMMING</span><span className="craft-star">✳</span><span>PRINT DESIGN</span><span className="craft-star">✳</span><span>MADE TO BE WORN</span><span className="craft-star">✳</span><span>EMBROIDERY</span><span className="craft-star">✳</span><span>MONOGRAMMING</span><span className="craft-star">✳</span><span>PRINT DESIGN</span><span className="craft-star">✳</span><span>MADE TO BE WORN</span><span className="craft-star">✳</span></div><div className="craft-track-half" aria-hidden="true"><span>EMBROIDERY</span><span className="craft-star">✳</span><span>MONOGRAMMING</span><span className="craft-star">✳</span><span>PRINT DESIGN</span><span className="craft-star">✳</span><span>MADE TO BE WORN</span><span className="craft-star">✳</span><span>EMBROIDERY</span><span className="craft-star">✳</span><span>MONOGRAMMING</span><span className="craft-star">✳</span><span>PRINT DESIGN</span><span className="craft-star">✳</span><span>MADE TO BE WORN</span><span className="craft-star">✳</span></div></div></div>
    <Container className="editorial-section">
      <div className="section-heading"><div><p className="eyebrow">FIND YOUR NEXT IDEA</p><h2>Good things start<br/>with <em>a little detail.</em></h2></div><p className="section-intro">For the tailor, the maker, the one with a vision. Explore artwork by craft and find a starting point that feels like you.</p></div>
      <div className="grid md:grid-cols-2 gap-6 mt-10">{collections.map(c=><Link key={c.n} href={c.href} className="collection-card group"><div className="collection-image"><Image src={imageFor(content,c.n === "01" ? "image_collection_embroidery" : "image_collection_print")} alt={c.title} fill sizes="(max-width:768px) 100vw,50vw" className="object-cover transition-transform duration-700 group-hover:scale-105"/><span className="collection-number">{c.n}</span><span className="collection-arrow"><ArrowUpRight size={24}/></span></div><div className="pt-6"><p className="eyebrow">{c.tag}</p><h3>{c.title}</h3><p className="mt-2 text-ink-3 max-w-md">{c.text}</p></div></Link>)}</div>
    </Container>
    <div className="bg-surface-2 border-y border-line"><Container className="editorial-section"><div className="section-heading"><div><p className="eyebrow">FROM THE LIBRARY</p><h2>The latest <em>details.</em></h2></div><Link href="/designs" className="text-link">Browse all designs <ArrowUpRight size={18}/></Link></div><div className="mt-10"><DesignGrid designs={designs} masonry={false}/></div><p className="text-xs text-ink-3 mt-6">Explore the design previews. Download formats appear when a verified file is available.</p></Container></div>
    <Container className="editorial-section"><div className="story-grid"><div className="story-image"><Image src={imageFor(content,"image_home_story")} alt="Traditional Nigerian agbada with intricate fabric details" fill sizes="(max-width:768px) 100vw,45vw" className="object-cover"/><span className="story-image-label">A STUDY IN CRAFT</span></div><div className="story-copy"><p className="eyebrow">MORE THAN A PATTERN</p><h2>Clothes speak.<br/><em>Make yours<br/>say something.</em></h2><p>Agbada. Danshiki. Aso-Oke. A favourite cap. The pieces we wear carry culture, confidence and a little of who we are.</p><p>Dansvic brings that love of detail to embroidery, monogramming and print illustration—so your next piece can feel distinctly yours.</p><Link href="/about" className="text-link mt-7">Meet Dansvic <ArrowUpRight size={18}/></Link></div></div></Container>
    <Container className="pb-24"><div className="how-grid">{[{icon:Layers,n:"01",title:"Find your direction",text:"Browse by garment, craft or design. Save the ideas you want to return to."},{icon:Scissors,n:"02",title:"Know the details",text:"Check dimensions, stitch counts and software compatibility before choosing a file."},{icon:Download,n:"03",title:"Make it your own",text:"Download available files, or talk to us about a custom design for your next piece."}].map(x=><div key={x.n} className="how-item"><div className="flex justify-between items-center mb-8"><x.icon size={26} strokeWidth={1.25}/><span className="eyebrow">{x.n}</span></div><h3>{x.title}</h3><p>{x.text}</p></div>)}</div></Container>
    <Container><div className="custom-banner"><div><p className="eyebrow text-white/60">SOMETHING ONLY YOU COULD WEAR</p><h2>Your idea.<br/><em>Our next canvas.</em></h2><p>Have a neckline, monogram or print in mind? Let’s bring it to life.</p></div><Link href="/contact" className="editorial-button light">Let’s make something <ArrowUpRight size={18}/></Link></div></Container>
    <Container className="editorial-section"><HomeFaq items={faqs}/></Container>
    <Container className="pb-20"><Newsletter title="A little inspiration, in your inbox." subtitle="Join our list for design news and new additions to the library."/></Container>
  </>;
}
