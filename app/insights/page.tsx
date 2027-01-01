import { CervicalSeries } from "@/components/cervical-series";
import { LungCancerAwarenessCollection } from "@/components/lung-cancer-awareness-collection";
import { BreastCancerAwarenessCollection } from "@/components/breast-cancer-awareness-collection";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, CircleDotDashed, Landmark, LibraryBig, MapPinned, MessageCircle, Waypoints } from "lucide-react";
import { InsightsShell } from "@/components/insights-shell";
import { InsightsCollectionStructuredData } from "@/components/insights-structured-data";
import { InsightsAnalytics } from "@/components/insights-analytics";
import { createInsightMetadata } from "@/lib/seo";
import { conversationsSeries, getInsightAuthors, insightAreas, insights, localLensSeries, partnershipPlaybook } from "@/lib/insights";

const description = "Ideas, evidence and conversations advancing equitable cancer care. Explore BloomShield Insights on policy, implementation, innovation and partnership.";
const overviewKeywords = ["equitable cancer care", "cancer prevention", "cancer screening", "health policy", "implementation science", "health equity"] as const;
export const metadata: Metadata = createInsightMetadata({
  title: "BloomShield Insights: Ideas and Evidence for Equitable Cancer Care",
  description,
  path: "/insights",
  socialImage: "/images/insights/overview-hero-banner.png",
  socialImageAlt: "BloomShield Insights: ideas, evidence, policy, implementation and impact advancing equitable cancer care.",
  socialImageWidth: 1672,
  socialImageHeight: 941,
  keywords: overviewKeywords,
});

const areaPresentation = [
  { Icon: LibraryBig, plate: "bg-[#e7f3ef] text-[#0a6657]", accent: "group-hover:border-[#2da878]/45" },
  { Icon: Landmark, plate: "bg-[#f4e8cf] text-[#75551b]", accent: "group-hover:border-[#b9892f]/45" },
  { Icon: MapPinned, plate: "bg-[#dff3ef] text-[#075548]", accent: "group-hover:border-[#2da878]/45" },
  { Icon: MessageCircle, plate: "bg-[#e8edf8] text-[#334c91]", accent: "group-hover:border-[#536db3]/45" },
  { Icon: Waypoints, plate: "bg-[#f0e9f6] text-[#67428c]", accent: "group-hover:border-[#7b4caf]/45" },
] as const;

export default function InsightsPage() {
  const femtechArticle = insights.find(item => item.slug === "femtech-and-the-missing-prevention-conversation")!;
  const femtechPart3 = insights.find(item => item.slug === "from-promise-to-proof-femtech-real-health-impact")!;
  const femtechPart2 = insights.find(item => item.slug === "beyond-the-app-putting-women-at-the-centre-of-femtech-innovation")!;
  const heraldArticle = insights.find(item => item.slug === "from-insight-to-innovation-what-comes-next")!;
  const screenConnectArticle = insights.find(item => item.slug === "screenconnect-digital-research-demonstrator")!;
  const cancerTreatmentArticle = insights.find(item => item.slug === "diagnosed-how-long-until-cancer-treatment-begins")!;
  const cancerDiagnosisArticle = insights.find(item => item.slug === "england-diagnosing-more-cancer-are-we-catching-it-earlier")!;
  const hpvArticle = insights.find(item => item.slug === "hpv-self-testing-screening-gap")!;
  const pathwayArticle = insights.find(item => item.slug === "from-inequality-to-pathway-intelligence")!;
  const australiaArticle = insights.find(item => item.slug === "australia-world-eliminating-cervical-cancer")!;
  const conversationArticle = insights.find(item => item.slug === "from-diagnostics-to-access-africa")!;
  const localLensArticle = insights.find(item => item.slug === "medway-kent")!;
  const southYorkshireArticle = insights.find(item => item.slug === "south-yorkshire-cancer-screening-gap")!;
  const kirkleesArticle = insights.find(item => item.slug === "kirklees-mobile-cervical-screening")!;
  const bedfordArticle = insights.find(item => item.slug === "bedford")!;
  const haveringArticle = insights.find(item => item.slug === "havering-east-london")!;
  const greaterManchesterArticle = insights.find(item => item.slug === "greater-manchester")!;
  const westLondonArticle = insights.find(item => item.slug === "west-london")!;
  const devonArticle = insights.find(item => item.slug === "devon-cornwall-isles-of-scilly")!;
  const liverpoolArticle = insights.find(item => item.slug === "liverpool")!;
  const implementationArticle = insights.find(item => item.slug === "county-durham-breast-services-review")!;
  const hpvAuthors = getInsightAuthors(hpvArticle);
  return <InsightsShell>
    <InsightsAnalytics contentSection="Insights overview" />
    <InsightsCollectionStructuredData title="BloomShield Insights" description={description} path="/insights" image="/images/insights/overview-hero-banner.png" keywords={overviewKeywords} items={[{ name: femtechPart3.title, url: femtechPart3.href! }, { name: "FemTech Ecosystem Directory", url: "/insights/femtech-ecosystem-directory" }, { name: "From Screening to Pathway: What Happens Next Matters Too", url: "/insights/series-collections/lung-cancer-awareness-month-part-4-from-screening-to-pathway" }, { name: "Lung cancer screening: invitation is not the same as participation", url: "/insights/series-collections/lung-cancer-awareness-month-part-3-invitation-participation" }, { name: screenConnectArticle.title, url: screenConnectArticle.href! }, { name: "From Gaps to the 360° Journey", url: "/insights/series-collections/from-gaps-to-the-360-journey" }, { name: "Breast Screening Gaps: What Are We Actually Seeing?", url: "/insights/series-collections/breast-screening-gaps-what-are-we-actually-seeing" }, { name: "Before We Talk About the Gaps", url: "/insights/series-collections/before-we-talk-about-the-gaps" }, { name: localLensSeries.title, url: localLensSeries.href }, { name: localLensArticle.title, url: localLensArticle.href! }, { name: liverpoolArticle.title, url: liverpoolArticle.href! }, { name: devonArticle.title, url: devonArticle.href! }, { name: westLondonArticle.title, url: westLondonArticle.href! }, { name: greaterManchesterArticle.title, url: greaterManchesterArticle.href! }, { name: haveringArticle.title, url: haveringArticle.href! }, { name: bedfordArticle.title, url: bedfordArticle.href! }, { name: kirkleesArticle.title, url: kirkleesArticle.href! }, { name: southYorkshireArticle.title, url: southYorkshireArticle.href! }, { name: implementationArticle.title, url: implementationArticle.href! }, { name: conversationsSeries.title, url: conversationsSeries.href }, { name: conversationArticle.title, url: conversationArticle.href! }, { name: cancerDiagnosisArticle.title, url: cancerDiagnosisArticle.href! }, { name: cancerTreatmentArticle.title, url: cancerTreatmentArticle.href! }, { name: pathwayArticle.shortTitle!, url: pathwayArticle.href! }, { name: australiaArticle.title, url: australiaArticle.href! }, { name: hpvArticle.title, url: hpvArticle.href! }]} />
    <section className="bg-[#021827]" aria-label="BloomShield Insights overview masthead">
      <h1 className="sr-only">BloomShield Insights: Ideas and evidence for equitable cancer care</h1>
      <Image src="/images/insights/overview-hero-banner.png" alt="BloomShield Insights institutional publishing masthead: Ideas, evidence and conversations advancing equitable cancer care, with the themes Ideas, Evidence, Policy, Implementation and Impact." width={1672} height={941} sizes="100vw" className="mx-auto block h-auto w-full max-w-[1672px] object-contain object-center" priority />
    </section>

    <section className="border-b border-teal-900/10 bg-white py-8" aria-label="Insights areas">
      <div className="container-page grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {insightAreas.map((area, index) => {
          const { Icon, plate, accent } = areaPresentation[index];
          const href = "href" in area ? area.href : `#${area.name.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-")}`;
          return <Link href={href} data-insights-event="insights_category_click" data-content-section={area.name} key={area.name} className={`group flex min-h-28 items-center gap-4 rounded-2xl border border-teal-900/10 bg-white p-4 shadow-[0_18px_45px_-34px_rgba(12,64,56,.5)] transition hover:-translate-y-1 hover:shadow-[0_22px_52px_-32px_rgba(12,64,56,.52)] ${accent}`}>
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${plate}`}><Icon aria-hidden="true" size={23}/></span>
            <span className="min-w-0"><span className="text-[.65rem] font-extrabold uppercase tracking-[.16em] text-slate-500">Explore 0{index + 1}</span><span className="mt-1 block font-display text-lg font-semibold leading-tight text-ink group-hover:text-teal-700">{area.name}</span></span>
            <ArrowUpRight aria-hidden="true" className="ml-auto shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700" size={19}/>
          </Link>;
        })}
      </div>
    </section>

    <section id="series" className="section-space scroll-mt-32">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
          <div><p className="eyebrow">Series &amp; Collections</p><h2 className="heading">Questions that need more than one article.</h2></div>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">Our collections connect evidence and lived experience over time—building practical understanding across people, partnerships, systems, innovation, equity and impact.</p>
        </div>

        <CervicalSeries />
        <Link href={femtechArticle.href!} className="group mt-10 block overflow-hidden rounded-[2rem] border border-teal-900/10 bg-white transition hover:border-teal-700/40 hover:shadow-lg">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#073b3b]"><Image src="/images/insights/femtech-part1-card.png" alt="FemTech and the Missing Prevention Conversation: prevention, screening access and possibilities for navigation support" fill sizes="(min-width: 1024px) 1050px, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.015]" /></div>
          <div className="p-7 sm:p-9">
          <p className="eyebrow">New · The FemTech Ecosystem · Part 1 of 3</p>
          <h3 className="mt-4 font-display text-3xl font-semibold text-ink">{femtechArticle.title}</h3>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{femtechArticle.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">Read Part 1 <ArrowRight aria-hidden="true" size={19}/></span>
          </div>
        </Link>
        <Link href={femtechPart2.href!} className="group mt-8 block lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center overflow-hidden rounded-[2rem] border border-teal-900/10 bg-white transition hover:border-teal-700/40 hover:shadow-lg">
          <div className="relative aspect-square w-full overflow-hidden bg-white sm:aspect-[16/9] lg:aspect-square"><Image src="/images/insights/femtech-part2-square.webp" alt="FemTech Part 2, Designed with women, not just for women, featuring ACCEPT SIMS AI by BloomShield" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain object-center transition duration-300 group-hover:scale-[1.015] lg:group-hover:scale-100" /></div>
          <div className="min-w-0 p-7 sm:p-9">
            <p className="eyebrow">The FemTech Ecosystem · Part 2 of 3</p>
            <h3 className="mt-4 font-display text-3xl font-semibold text-ink">{femtechPart2.title}</h3>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{femtechPart2.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">Read Part 2 <ArrowRight aria-hidden="true" size={19}/></span>
          </div>
        </Link>
        <Link href={femtechPart3.href!} className="group mt-8 block lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center overflow-hidden rounded-[2rem] border border-teal-900/10 bg-white transition hover:border-teal-700/40 hover:shadow-lg">
          <div className="relative aspect-square w-full overflow-hidden bg-white sm:aspect-[16/9] lg:aspect-square"><Image src={femtechPart3.socialImage!} alt={femtechPart3.socialImageAlt!} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain object-center transition duration-300 group-hover:scale-[1.015] lg:group-hover:scale-100" /></div>
          <div className="min-w-0 p-7 sm:p-10"><p className="eyebrow">The FemTech Ecosystem · Part 3 of 3 · 2026 Year-End Editorial</p><h3 className="mt-4 font-display text-3xl font-semibold text-ink">{femtechPart3.title}</h3><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{femtechPart3.description}</p><span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">Read Part 3 <ArrowRight aria-hidden="true" size={19}/></span></div>
        </Link>
        <Link href="/insights/femtech-ecosystem-directory" className="group mt-8 flex flex-col gap-4 rounded-2xl border border-teal-900/10 bg-[#062f2f] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="text-sm font-semibold text-[#f4c25b]">Free public resource · December 2026</p><h3 className="mt-2 font-display text-2xl font-semibold">FemTech Ecosystem Directory</h3><p className="mt-3 text-white/85">Explore 60 curated innovators, investors, funders, accelerators and research organisations.</p></div><span className="shrink-0 font-bold text-[#f4c25b]">Explore the directory →</span></Link>
        <LungCancerAwarenessCollection /><BreastCancerAwarenessCollection />
        <article className="mt-12 overflow-hidden rounded-[2.5rem] bg-[#082f36] text-white shadow-soft">
          <div className="w-full border-b border-white/10 bg-[#052b31]">
            <div className="relative mx-auto aspect-[16/9] w-full">
              <Image src={conversationsSeries.overviewImage} alt={conversationsSeries.imageAlt} fill sizes="(min-width: 1024px) 864px, 100vw" className="object-contain object-center" priority />
            </div>
          </div>
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:p-14">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.22em] text-[#e7bd68]">Featured conversation</span>
              <p className="mt-4 text-sm font-semibold text-white/65">{conversationsSeries.title}</p>
              <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{conversationArticle.title}</h3>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">{conversationArticle.description}</p>
              <p className="mt-5 text-sm font-semibold text-white/65">With Olusola “Shola” Ogunbowale · Interviewed by Dr Femi Olaleye</p>
            </div>
            <Link href={conversationArticle.href!} className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-white px-6 py-3 font-bold text-teal-900 transition hover:bg-emerald-50">Read the conversation <ArrowRight aria-hidden="true" size={19}/></Link>
          </div>
        </article>
        <article className="mt-8 grid gap-8 rounded-[2rem] border border-teal-900/10 bg-white p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[.18em] text-teal-700">Foundational archive</span>
            <h3 className="mt-4 font-display text-3xl font-semibold">{partnershipPlaybook.title}</h3>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{partnershipPlaybook.description}</p>
          </div>
          <div className="flex items-center gap-3 rounded-full bg-teal-50 px-5 py-3 text-sm font-bold text-teal-800"><BookOpen aria-hidden="true" size={20}/> 9 article slots prepared</div>
        </article>
      </div>
    </section>

    <section id="local-lens" className="section-space scroll-mt-32 bg-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
          <div><p className="eyebrow">Local Lens</p><h2 className="heading">Local data. Local voices. Local action.</h2></div>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">A recurring national series examining what local cancer data shows, who may still be getting missed, and how community and system partners can respond.</p>
        </div>
        <article className="mt-12 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={localLensArticle.href!} className="group block">
            <div className="relative aspect-[1672/941] w-full overflow-hidden bg-[#062f2f]"><Image src={localLensSeries.image} alt={localLensSeries.imageAlt} fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center transition duration-500 group-hover:scale-[1.005]" /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">First edition · Medway &amp; Kent</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{localLensArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{localLensArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={liverpoolArticle.href!} className="group block">
            <div className="relative aspect-square w-full overflow-hidden bg-[#062f2f]"><Image src="/images/insights/local-lens-liverpool-card.png" alt="BloomShield Local Lens Liverpool edition card showing the Royal Liver Building, Liverpool map marker, NHS University Hospitals of Liverpool Group mobile breast-screening unit and screening-data panels." fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center transition duration-500 group-hover:scale-[1.005]" /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 02 · Liverpool</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{liverpoolArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{liverpoolArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={devonArticle.href!} className="group block">
            <div className="relative aspect-[1448/1086] w-full overflow-hidden bg-[#062f2f]"><Image src="/images/insights/local-lens-devon-cornwall-scilly-card.png" alt="BloomShield Local Lens LL-003: Devon, Cornwall and the Isles of Scilly map, screening gap headline, coastal community members and Local data. Local voices. Local action. branding." fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 03 · Devon, Cornwall &amp; the Isles of Scilly</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{devonArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{devonArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={westLondonArticle.href!} className="group block">
            <div className="relative aspect-[1448/1086] w-full overflow-hidden bg-[#062f2f]"><Image src="/images/insights/local-lens-west-london-card.png" alt="BloomShield Local Lens LL-004: West London edition, local women and breast screening coverage comparisons." fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 04 · West London</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{westLondonArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{westLondonArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={greaterManchesterArticle.href!} className="group block">
            <div className="relative aspect-[1672/941] w-full overflow-hidden bg-[#062f2f]"><Image src="/images/insights/local-lens-greater-manchester-card.png" alt="BloomShield Local Lens LL-005: Greater Manchester edition, community support and screening programme outcomes." fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 05 · Greater Manchester</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{greaterManchesterArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{greaterManchesterArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={haveringArticle.href!} className="group block">
            <div className="relative aspect-square w-full overflow-hidden bg-[#062f2f]"><Image src="/images/insights/local-lens-havering-card.png" alt="BloomShield Local Lens LL-006: Havering, East London, historical November–December 2021 bowel screening participation." fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 06 · Havering, East London</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{haveringArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{haveringArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
<article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={bedfordArticle.href!} className="group block">
            <div className="relative aspect-[1199/1312] w-full overflow-hidden bg-[#062f2f]"><Image src="/images/insights/local-lens-bedford-card.png" alt={bedfordArticle.imageAlt!} fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 07 · Bedford, England</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{bedfordArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{bedfordArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={kirkleesArticle.href!} className="group block">
            <div className="relative aspect-square w-full overflow-hidden bg-[#062f2f]"><Image src={kirkleesArticle.image!} alt={kirkleesArticle.imageAlt!} fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 08 · Kirklees, West Yorkshire</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{kirkleesArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{kirkleesArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2.25rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={southYorkshireArticle.href!} className="group block">
            <div className="relative aspect-[1491/1055] w-full overflow-hidden bg-[#062f2f]"><Image src={southYorkshireArticle.image!} alt={southYorkshireArticle.imageAlt!} fill sizes="(min-width: 1240px) 1150px, 100vw" className="object-contain object-center " /></div>
            <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">Edition 09 · South Yorkshire &amp; Bassetlaw</p><h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{southYorkshireArticle.title}</h3><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{southYorkshireArticle.description}</p></div>
              <span className="inline-flex items-center gap-2 font-bold text-teal-700">Read Local Lens <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
      </div>
    </section>

    <section id="evidence-policy" className="section-space scroll-mt-32 bg-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Evidence &amp; Policy</p>
            <h2 className="heading">Policy is only the beginning.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">We examine whether policy reaches the people it is intended to serve—and what implementation requires next.</p>
          </div>
          <article className="overflow-hidden rounded-[2rem] border border-teal-900/10 bg-[#f7f5ef]">
            <Link href={hpvArticle.href!} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden"><Image src={hpvArticle.image!} alt={hpvArticle.imageAlt!} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.015]" /></div>
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-teal-700"><span>{hpvArticle.area}</span><span aria-hidden="true">·</span><time dateTime={hpvArticle.publishedAtIso}>{hpvArticle.publishedAt}</time></div>
                <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.025em] group-hover:text-teal-700">{hpvArticle.title}</h3>
                <p className="mt-5 text-lg leading-8 text-slate-600">{hpvArticle.description}</p>
                <p className="mt-5 text-sm font-semibold text-slate-600">By {hpvAuthors.map(author => author.name).join(" & ")}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700">Explore our analysis of NHS HPV self-testing in England <ArrowRight aria-hidden="true" size={19}/></span>
              </div>
            </Link>
          </article>
        </div>
        <article className="mt-8 overflow-hidden rounded-[2rem] border border-teal-900/10 bg-[#f7f5ef]">
          <Link href={cancerDiagnosisArticle.href!} className="group grid items-center sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
            <div className="relative aspect-square bg-[#021827]"><Image src={cancerDiagnosisArticle.image!} alt={cancerDiagnosisArticle.imageAlt!} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-contain" /></div>
            <div className="min-w-0 p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-teal-700"><span>Part 1 of 2</span><span aria-hidden="true">·</span><time dateTime={cancerDiagnosisArticle.publishedAtIso}>{cancerDiagnosisArticle.publishedAt}</time></div>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.025em] group-hover:text-teal-700">{cancerDiagnosisArticle.title}</h3>
              <p className="mt-5 text-lg leading-8 text-slate-600">{cancerDiagnosisArticle.description}</p>
              <p className="mt-5 text-sm font-semibold text-slate-600">By Dr Femi Olaleye</p>
              <span className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700">Read the Insight <ArrowRight aria-hidden="true" size={19} /></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2rem] border border-teal-900/10 bg-[#f7f5ef]">
          <Link href={cancerTreatmentArticle.href!} className="group grid items-center sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
            <div className="relative aspect-square bg-[#021827]"><Image src={cancerTreatmentArticle.image!} alt={cancerTreatmentArticle.imageAlt!} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-contain" /></div>
            <div className="min-w-0 p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-teal-700"><span>Part 2 of 2</span><span aria-hidden="true">·</span><time dateTime={cancerTreatmentArticle.publishedAtIso}>{cancerTreatmentArticle.publishedAt}</time></div>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.025em] group-hover:text-teal-700">{cancerTreatmentArticle.title}</h3>
              <p className="mt-5 text-lg leading-8 text-slate-600">{cancerTreatmentArticle.description}</p>
              <p className="mt-5 text-sm font-semibold text-slate-600">By Dr Femi Olaleye</p>
              <span className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700">Read the Insight <ArrowRight aria-hidden="true" size={19} /></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2rem] border border-teal-900/10 bg-[#f7f5ef]">
          <Link href={pathwayArticle.href!} className="group block">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#021827]"><Image src={pathwayArticle.socialImage!} alt={pathwayArticle.socialImageAlt!} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain object-center" /></div>
            <div className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-teal-700"><span>{pathwayArticle.area}</span><span aria-hidden="true">·</span><time dateTime={pathwayArticle.publishedAtIso}>{pathwayArticle.publishedAt}</time></div>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.025em] group-hover:text-teal-700">{pathwayArticle.shortTitle}</h3>
              <p className="mt-5 text-lg leading-8 text-slate-600">{pathwayArticle.description}</p>
              <p className="mt-5 text-sm font-semibold text-slate-600">By Dr Femi Olaleye</p>
              <span className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700">Read the Insight <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        <article className="mt-8 overflow-hidden rounded-[2rem] border border-teal-900/10 bg-[#f7f5ef]">
          <Link href={australiaArticle.href!} className="group block">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#021827]"><Image src={australiaArticle.socialImage!} alt={australiaArticle.socialImageAlt!} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain object-center" /></div>
            <div className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-teal-700"><span>{australiaArticle.area}</span><span aria-hidden="true">·</span><time dateTime={australiaArticle.publishedAtIso}>{australiaArticle.publishedAt}</time></div>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.025em] group-hover:text-teal-700">{australiaArticle.title}</h3>
              <p className="mt-5 text-lg leading-8 text-slate-600">{australiaArticle.description}</p>
              <p className="mt-5 text-sm font-semibold text-slate-600">By Dr Femi Olaleye</p>
              <span className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700">Explore Australia’s elimination story <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
      </div>
    </section>

    <section id="implementation-equity" className="section-space border-t border-teal-900/10">
      <div className="container-page grid gap-8 lg:grid-cols-2">
        <article className="overflow-hidden rounded-[2rem] border border-teal-900/10 bg-[#f7f5ef] shadow-soft">
          <Link href={implementationArticle.href!} className="group block">
            <div className="relative aspect-[1672/941] overflow-hidden bg-[#062f2f]"><Image src={implementationArticle.image!} alt={implementationArticle.imageAlt!} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain object-center transition duration-500 group-hover:scale-[1.005]" /></div>
            <div className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-teal-700"><span>{implementationArticle.area}</span><span aria-hidden="true">·</span><time dateTime={implementationArticle.publishedAtIso}>{implementationArticle.publishedAt}</time></div>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-.025em] group-hover:text-teal-700">{implementationArticle.title}</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">{implementationArticle.description}</p>
              <p className="mt-5 text-sm font-semibold text-slate-600">By Dr Femi Olaleye</p>
              <span className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700">Read the full Insight <ArrowRight aria-hidden="true" size={19}/></span>
            </div>
          </Link>
        </article>
        {[{ id: "innovation-in-practice", title: "Innovation in Practice", copy: "A grounded view of promising tools and models: the systems they enter, the people who deliver them and the evidence needed to scale." }].map(item => <article id={item.id} className="scroll-mt-32 rounded-[2rem] border border-teal-900/10 bg-white p-8 sm:p-10" key={item.title}>
          <CircleDotDashed className="text-[#9b7125]" aria-hidden="true" />
          <h2 className="mt-7 font-display text-3xl font-semibold">{item.title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">{item.copy}</p>
          <Link href={heraldArticle.href!} className="group mt-8 block overflow-hidden rounded-2xl border border-teal-900/10 bg-[#f7f5ef]">
            <Image src="/images/insights/from-insight-to-innovation-card.png" alt="From Insight to Innovation BloomShield CIC editorial preview featuring the four innovation icons" width={1672} height={941} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full object-contain" />
            <div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-teal-700">Editorial Outlook · <time dateTime="2026-12-09">9 December 2026</time></p><h3 className="mt-4 font-display text-2xl font-semibold">{heraldArticle.title}</h3><p className="mt-4 leading-7 text-slate-600">{heraldArticle.description}</p><span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">Read the editorial <ArrowRight aria-hidden="true" size={19}/></span></div>
          </Link>
          <Link href={screenConnectArticle.href!} className="group mt-8 block overflow-hidden rounded-2xl border border-teal-900/10 bg-[#f7f5ef]">
            <Image src={screenConnectArticle.image!} alt={screenConnectArticle.imageAlt!} width={1448} height={1086} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full object-contain" />
            <div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-teal-700">Research &amp; Innovation · <time dateTime="2026-11-01">1 November 2026</time></p><h3 className="mt-4 font-display text-2xl font-semibold">{screenConnectArticle.title}</h3><p className="mt-4 leading-7 text-slate-600">{screenConnectArticle.description}</p><span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">Read the unveiling <ArrowRight aria-hidden="true" size={19}/></span></div>
          </Link>
        </article>)}
      </div>
    </section>
  </InsightsShell>;
}
