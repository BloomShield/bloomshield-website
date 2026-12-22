import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";
import { createInsightMetadata, SITE_URL } from "@/lib/seo";
import { categories, entries, type Category } from "./directory-data";
import { DirectoryExplorer } from "./directory-explorer";

const path = "/insights/femtech-ecosystem-directory";
const title = "FemTech Ecosystem Directory – Innovators, Investors & Funders";
const description = "Explore a free global directory of FemTech companies, women's health investors, funders, accelerators and research organisations, with a focus on Africa and prevention.";
const hero = "/images/insights/femtech-directory-hero.webp";
const poster = "/images/insights/femtech-directory-launch.webp";
export const metadata: Metadata = {
  ...createInsightMetadata({title, description, path, socialImage: poster, socialImageAlt:"BloomShield FemTech Ecosystem Directory: 60 curated organisations and programmes across five categories", socialImageWidth:1122, socialImageHeight:1402, socialImageType:"image/webp", keywords:["FemTech directory","women's health innovation","FemTech investors","FemTech funding","African FemTech","cancer prevention","women's health accelerators"]}),
  title:{absolute:title+" | BloomShield"},
  robots:{index:true,follow:true},
};

export default function FemTechDirectoryPage(){
  const url = SITE_URL+path;
  const structuredData = {"@context":"https://schema.org","@graph":[
    {"@type":"CollectionPage","@id":url,name:title,description,url,image:SITE_URL+hero,inLanguage:"en-GB",dateModified:"2026-12-21",publisher:{"@type":"Organization",name:"BloomShield CIC",url:SITE_URL},mainEntity:{"@id":url+"#directory"}},
    {"@type":"ItemList","@id":url+"#directory",name:"FemTech ecosystem organisations and programmes",numberOfItems:entries.length,itemListElement:entries.map((entry,index)=>({"@type":"ListItem",position:index+1,name:entry.name,url:url+"#"+entry.id}))},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE_URL},{"@type":"ListItem",position:2,name:"Insights",item:SITE_URL+"/insights"},{"@type":"ListItem",position:3,name:"FemTech Ecosystem Directory",item:url}]}
  ]};
  return <InsightsShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
    <section className="bg-[#062f2f] text-white">
      <div className="container-page grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-2 text-sm text-white/80"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/insights" className="underline">Insights</Link><span aria-hidden="true">/</span><span aria-current="page">Directory</span></nav>
          <p className="text-sm font-bold uppercase tracking-widest text-[#e8c278]">Inaugural edition · December 2026</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">FemTech Ecosystem Directory</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/90">Discover innovators, investors, funders and research organisations advancing women’s health worldwide — with a particular focus on Africa, prevention and equitable access.</p>
          <p className="mt-6 flex items-baseline gap-3"><span className="text-5xl font-bold text-[#f4c25b]">{entries.length}</span><span className="text-lg">curated organisations and programmes<br/>Free public access</span></p>
          <a href="#directory" className="mt-7 inline-flex rounded-xl bg-[#f4c25b] px-5 py-3 font-bold text-[#062f2f] hover:bg-white">Explore the directory ↓</a>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl"><Image src={hero} alt="Illustrative global network connecting women's health innovation, with Africa at the centre." fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover"/></div>
      </div>
    </section>
    <div className="container-page py-10 sm:py-14">
      <div className="mb-12 grid grid-cols-2 gap-3 lg:grid-cols-5">{(Object.keys(categories) as Category[]).map(category=><div key={category} className="rounded-xl border border-teal-900/10 bg-white p-4"><p className="text-3xl font-bold text-[#07514f]">{entries.filter(e=>e.category===category).length}</p><p className="mt-2 text-sm font-semibold leading-snug text-slate-700">{categories[category]}</p></div>)}</div>
      <DirectoryExplorer/>
      <section className="mt-14 grid gap-8 rounded-2xl border border-teal-900/10 bg-white p-6 sm:p-9 lg:grid-cols-[2fr_1fr]">
        <div><h2 className="font-display text-3xl font-semibold text-[#073e40]">About the directory</h2><p className="mt-4 leading-7 text-slate-700">A curated discovery resource for founders, researchers, funders and public-health practitioners, encompassing specialist FemTech and related health-system organisations. Geography describes the focus of the linked source, not funding eligibility or legal domicile.</p><p className="mt-4 leading-7 text-slate-700"><strong>Editorial notice:</strong> Listings are based on publicly available sources reviewed 21 December 2026, not independent due diligence. Listing does not imply endorsement, clinical validation, investment advice, partnership or a currently open funding opportunity. Some entries describe past or developmental programmes. Verify current status with the linked sources.</p><p className="mt-4 leading-7 text-slate-700">No paid listings or registration required. For factual corrections, <Link href="/contact" className="font-semibold text-teal-700 underline">contact BloomShield</Link>.</p><h3 className="mt-8 text-xl font-semibold text-teal-950">Explore the FemTech editorial series</h3><ul className="mt-3 space-y-3"><li><Link href="/insights/series-collections/femtech-and-the-missing-prevention-conversation" className="text-teal-800 underline">Part 1 — FemTech and the Missing Prevention Conversation</Link></li><li><Link href="/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation" className="text-teal-800 underline">Part 2 — Beyond the App</Link></li><li><Link href="/insights/series-collections/from-promise-to-proof-femtech-real-health-impact" className="text-teal-800 underline">Part 3 of 3 — From Promise to Proof</Link></li></ul><Link href="/insights/series-collections" className="mt-5 inline-block font-bold text-teal-700">Explore Series &amp; Collections →</Link></div>
        <Image src={poster} alt="Inaugural edition directory graphic: 22 innovators, 13 investors, 11 funders, 6 accelerators and 8 institutions." width={1122} height={1402} sizes="(min-width:1024px) 30vw, 100vw" className="mx-auto h-auto w-full max-w-sm rounded-xl"/>
      </section>
    </div>
  </InsightsShell>;
}
