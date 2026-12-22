import { LungCancerAwarenessCollection } from "@/components/lung-cancer-awareness-collection";
import Image from "next/image";
import Link from "next/link";
import { InsightsShell } from "@/components/insights-shell";
import { BreastCancerAwarenessCollection } from "@/components/breast-cancer-awareness-collection";
import { InsightsCollectionStructuredData } from "@/components/insights-structured-data";
import { createInsightMetadata } from "@/lib/seo";
import { conversationsSeries, insights, partnershipPlaybook } from "@/lib/insights";
const description="Connected editorial collections exploring equitable cancer prevention, screening and care.";
const articles=insights.filter(item=>item.area==="Series & Collections" && item.status==="published");
export const metadata=createInsightMetadata({title:"Series & Collections | BloomShield Insights",description,path:"/insights/series-collections",socialImage:"/images/insights/breast-cancer-awareness-before-gaps-card.png",socialImageAlt:"BloomShield Breast Cancer Awareness Month",socialImageWidth:1254,socialImageHeight:1254});
export default function SeriesCollectionsPage(){return <InsightsShell><InsightsCollectionStructuredData title="Series & Collections" description={description} path="/insights/series-collections" image="/images/insights/breast-cancer-awareness-before-gaps-card.png" keywords={["Breast Cancer Awareness Month","Equitable Cancer Care"]} items={articles.map(article=>({name:article.title,url:article.href!}))}/><div className="container-page py-14 md:py-20"><Link href="/insights" className="font-bold text-teal-700">← All Insights</Link><p className="eyebrow mt-10">BloomShield Insights</p><h1 className="heading mt-4">Series &amp; Collections</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{description}</p><section className="mt-12 overflow-hidden rounded-[2rem] border border-teal-900/10 bg-white shadow-[0_18px_45px_-35px_rgba(12,64,56,.45)]">
  <Link href="/insights/series-collections/femtech-and-the-missing-prevention-conversation" className="group block">
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#073b3b]">
      <Image src="/images/insights/femtech-part1-card.png" alt="FemTech and the Missing Prevention Conversation editorial card: barriers to screening and the possibilities of supported participation" fill sizes="(min-width: 1024px) 1050px, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.015]" />
    </div>
    <div className="p-7 sm:p-10">
      <p className="eyebrow">New editorial trilogy · Part 1 of 3</p>
      <h2 className="mt-4 font-display text-3xl font-semibold">The FemTech Ecosystem: From Innovation to Impact</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Prevention, clinical evidence and partnerships: how can women&apos;s health innovation improve access and outcomes for those most often left behind?</p>
      <span className="mt-6 inline-flex font-bold text-teal-700">Read Part 1 — FemTech and the Missing Prevention Conversation →</span>
    </div>
  </Link>
</section><section className="mt-8 overflow-hidden rounded-[2rem] border border-teal-900/10 bg-white shadow-[0_18px_45px_-35px_rgba(12,64,56,.45)]">
  <Link href="/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation" className="group block lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
    <div className="relative aspect-square w-full overflow-hidden bg-white sm:aspect-[16/9] lg:aspect-square"><Image src="/images/insights/femtech-part2-square.webp" alt="Part 2 FemTech: Designed with women, not just for women; ACCEPT SIMS AI by BloomShield" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain object-center transition duration-300 group-hover:scale-[1.015] lg:group-hover:scale-100" /></div>
    <div className="min-w-0 p-7 sm:p-10"><p className="eyebrow">The FemTech Ecosystem · Part 2 of 3</p>
    <h2 className="mt-4 font-display text-3xl font-semibold">Beyond the App: Putting Women at the Centre of FemTech Innovation</h2>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Dr Femi Olaleye draws on over a decade delivering screening services to more than 100,000 women to make the case for FemTech shaped by women themselves.</p>
    <span className="mt-6 inline-flex font-bold text-teal-700">Read Part 2 — Beyond the App →</span></div>
  </Link>
</section><Link href="/insights/femtech-ecosystem-directory" className="group mt-8 flex flex-col gap-4 rounded-2xl border border-teal-900/10 bg-[#062f2f] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="text-sm font-semibold text-[#f4c25b]">Free public resource · December 2026</p><h3 className="mt-2 font-display text-2xl font-semibold">FemTech Ecosystem Directory</h3><p className="mt-3 text-white/85">Explore 60 curated innovators, investors, funders, accelerators and research organisations.</p></div><span className="shrink-0 font-bold text-[#f4c25b]">Explore the directory →</span></Link><LungCancerAwarenessCollection /><BreastCancerAwarenessCollection /><section className="mt-12 rounded-[2rem] border border-teal-900/10 p-8"><h2 className="font-display text-3xl font-semibold">{conversationsSeries.title}</h2><p className="mt-5 text-lg leading-8 text-slate-600">{conversationsSeries.description}</p><Link href={conversationsSeries.href} className="mt-6 inline-block font-bold text-teal-700">Explore Conversations →</Link></section><section className="mt-8 rounded-[2rem] border border-teal-900/10 p-8"><p className="eyebrow">Foundational archive</p><h2 className="mt-4 font-display text-3xl font-semibold">{partnershipPlaybook.title}</h2><p className="mt-5 text-lg leading-8 text-slate-600">{partnershipPlaybook.description}</p><p className="mt-6 font-bold text-teal-700">9 article slots prepared</p></section></div></InsightsShell>}
