import { CervicalSeries } from "@/components/cervical-series";
import { ScreenSmartKentFunding } from "@/components/screensmart-kent-funding";
import Link from "next/link";
import Image from "next/image";
import { tlcCampaign } from "@/lib/screensmart-campaign";
import { AfricaPartnershipFeature } from "@/components/africa-partnership-feature";
import { ArrowRight, BrainCircuit, Globe2, GraduationCap, HandHeart, HeartHandshake, Hospital, Lightbulb, Microscope, Network, ShieldCheck, Users, UsersRound } from "lucide-react";
import { CTA } from "@/components/cta";
import { CampaignArtwork, CampaignSpotlight } from "@/components/screensmart-campaign";
import { SectionHeading } from "@/components/section-heading";
import { PageStructuredData } from "@/components/seo-json-ld";
import { createMetadata, HOME_DESCRIPTION } from "@/lib/seo";

const pageTitle = "BloomShield CIC | Cancer Prevention, Implementation Science & Community Partnerships";
export const metadata = createMetadata({ title: pageTitle, description: HOME_DESCRIPTION, path: "/", absoluteTitle: true });

const pillars = [
  { icon: UsersRound, title: "Community-led prevention", text: "We listen, co-design and work with trusted local voices so prevention feels relevant, respectful and reachable." },
  { icon: Microscope, title: "Implementation science", text: "We connect evidence, context and delivery so proven ideas can work across real communities and health systems." },
  { icon: BrainCircuit, title: "Responsible innovation", text: "We explore digital health and AI with equity, safety and human connection built in from the start." }
];

const proofPoints = [
  { icon: Globe2, title: "Multi-country implementation experience", text: "Working across diverse communities and health systems to deliver effective, context-responsive programmes." },
  { icon: HeartHandshake, title: "Evidence-informed partnerships", text: "Partnering with communities, health services, researchers and innovators to drive meaningful change." },
  { icon: Network, title: "International collaborations", text: "Building global partnerships that share knowledge, strengthen systems and advance equity." }
];

const ecosystemRoles = [
  { icon: Users, title: "Communities", text: "Shaping programmes around lived experience, trust, culture and local priorities." },
  { icon: Hospital, title: "Health systems", text: "Embedding practical prevention and earlier diagnosis within routine care pathways." },
  { icon: GraduationCap, title: "Universities", text: "Generating evidence through implementation science, evaluation and applied research." },
  { icon: HandHeart, title: "Charities", text: "Extending reach through trusted relationships and community-based delivery." },
  { icon: Lightbulb, title: "Innovators", text: "Translating responsible technology and new ideas into practical public health solutions." },
  { icon: Globe2, title: "International partners", text: "Sharing knowledge and adapting effective models across countries and health systems." }
];

export default function Home() {
  return <>
    <PageStructuredData name={pageTitle} description={HOME_DESCRIPTION} path="/" kind="home" />
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50 to-emerald-400/10">
      <div aria-hidden="true" className="absolute right-[-8rem] top-[-9rem] hidden h-[32rem] w-[32rem] rounded-full border-[80px] border-white/60 lg:block"/>
      <div className="container-page grid min-h-[720px] items-center gap-12 py-20 lg:grid-cols-[1.08fr_.92fr]">
        <div><p className="eyebrow">Cancer prevention, powered by communities</p><h1 className="display max-w-3xl">Protect lives.<br/>Prevent cancer.<br/><span className="text-teal-600">Empower communities.</span></h1><p className="lead mt-7 max-w-xl">BloomShield combines community insight, implementation science and evidence-informed partnerships to advance equitable cancer prevention across diverse communities and health systems.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/programmes" className="button-primary">Explore our programmes <ArrowRight size={17}/></Link><Link href="/partnerships" className="button-secondary">Partner with us</Link></div></div>
        <div className="relative">
          <section aria-label="ScreenSmart Communities™ Kent funding announcement" className="mb-6">
            <Link href="/programmes/screensmart-communities/kent" aria-label="Explore the Programme: ScreenSmart Communities Kent, funded by The National Lottery Community Fund" className="mx-auto block max-w-[600px] rounded-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
              <Image src="/images/programmes/screensmart-kent-home.png" alt="BloomShield ScreenSmart Communities™ Kent. Funded by The National Lottery Community Fund. Community members gathered together. Explore the Programme." width={1752} height={897} sizes="(min-width: 1024px) 520px, (min-width: 640px) 600px, 100vw" priority className="h-auto w-full rounded-2xl" />
            </Link>
            <details className="mx-auto mt-3 max-w-[600px] rounded-2xl border border-teal-900/10 bg-white"><summary className="cursor-pointer rounded-2xl px-5 py-4 text-base font-semibold text-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-700">Funding acknowledgement</summary><ScreenSmartKentFunding /></details>
          </section>
          <CampaignArtwork priority />
          <Link href={tlcCampaign.href} className="mx-auto mt-6 flex max-w-[600px] items-center gap-4 rounded-2xl border border-teal-900/10 bg-white p-4 shadow-soft transition hover:border-teal-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
            <Image src={tlcCampaign.image} alt={tlcCampaign.imageAlt} width={1254} height={1254} sizes="(min-width: 640px) 160px, 128px" className="h-auto w-32 shrink-0 rounded-xl sm:w-40" />
            <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-widest text-teal-700">Breast awareness</span><span className="mt-2 block font-display text-lg font-semibold text-teal-950">TLC — Touch. Look. Check.</span><span className="mt-3 block text-sm font-bold text-teal-700">Explore the TLC campaign →</span></span>
          </Link>
        </div>
      </div>
    </section>
    <div className="container-page"><CervicalSeries /></div>
    <CampaignSpotlight />
    <AfricaPartnershipFeature />
    <section aria-label="BloomShield experience and partnerships" className="border-y border-teal-900/10 bg-white">
      <div className="container-page grid md:grid-cols-3">
        {proofPoints.map(({ icon: Icon, title, text }, index) => (
          <article className={`flex gap-4 py-7 md:px-7 md:py-9 lg:gap-5 lg:px-9 ${index > 0 ? "border-t border-teal-900/10 md:border-l md:border-t-0" : ""}`} key={title}>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-50 to-teal-100 text-teal-800">
              <Icon className="h-7 w-7" strokeWidth={1.7} />
            </span>
            <div>
              <h2 className="text-sm font-bold uppercase leading-5 tracking-[.08em] text-teal-900">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="section-space"><div className="container-page"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><SectionHeading eyebrow="Why BloomShield" title="Prevention should work for everyone." intro="Too often, the people at greatest risk face the greatest barriers to information, screening and timely support. BloomShield exists to help close that gap."/><div className="grid gap-5 sm:grid-cols-2"><div className="card"><HeartHandshake className="text-teal-600"/><h3 className="mt-6 text-xl font-bold">Built with communities</h3><p className="mt-3 leading-7 text-slate-600">Local knowledge shapes our priorities, language and delivery—not just our feedback forms.</p></div><div className="card sm:translate-y-8"><ShieldCheck className="text-teal-600"/><h3 className="mt-6 text-xl font-bold">Designed for adoption</h3><p className="mt-3 leading-7 text-slate-600">We plan for sustainable implementation from day one, working within real-world systems and constraints.</p></div></div></div></div></section>

    <section className="section-space bg-mist"><div className="container-page"><SectionHeading eyebrow="Our three pillars" title="Care, evidence and progress—working together."/><div className="mt-12 grid gap-6 md:grid-cols-3">{pillars.map(({icon:Icon,title,text},i)=><article key={title} className="rounded-3xl bg-white p-8"><span className="font-display text-sm font-bold text-gold-500">0{i+1}</span><Icon className="mt-8 h-8 w-8 text-teal-600"/><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}</div></div></section>

    <section className="section-space"><div className="container-page"><SectionHeading eyebrow="Flagship programme" title="ScreenSmart Communities™" intro="A community-centred approach to improving cancer awareness, informed choice and access to screening."/><div className="mt-12 grid overflow-hidden rounded-4xl bg-[#062f3b] text-white lg:grid-cols-2"><div className="p-8 sm:p-12"><p className="text-sm font-bold uppercase tracking-widest text-emerald-400">Awareness → confidence → action</p><h3 className="mt-5 font-display text-3xl font-semibold">Screening conversations that begin with trust.</h3><p className="mt-5 leading-7 text-white/70">ScreenSmart Communities™ works alongside local organisations and health partners to understand barriers, strengthen knowledge and create clearer routes into screening.</p><Link href="/programmes/screensmart-communities" className="mt-8 inline-flex items-center gap-2 font-bold text-white underline decoration-emerald-400 decoration-2 underline-offset-8">Discover the programme <ArrowRight size={17}/></Link></div><div className="grid gap-2 p-5 sm:grid-cols-2">{[["Listen","Community insight","bg-[#0b4650]"],["Design","Co-design","bg-[#0d5960]"],["Equip","Trusted messengers","bg-[#0e6c70]"],["Connect","Service navigation","bg-[#147f7d]"],["Learn","Evaluation","bg-[#25958d] sm:col-span-2"]].map(([step,label,colour])=><div key={step} className={`rounded-2xl ${colour} p-5 transition-transform hover:-translate-y-0.5`}><p className="text-xs font-bold uppercase tracking-widest text-white/65">{step}</p><p className="mt-2 text-lg font-semibold">{label}</p></div>)}</div></div></div></section>

    <section className="pb-20 md:pb-28"><div className="container-page"><div className="grid gap-6 rounded-4xl border border-[#d96748]/25 bg-gradient-to-br from-[#fff8f3] to-[#fde8dc] p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a9432d]">Programme Portfolio · Volume 2</p><h2 className="mt-4 font-display text-3xl font-semibold text-[#74301f]">ScreenAccess™</h2><p className="mt-3 max-w-3xl text-lg leading-8 text-[#71483e]">The operational bridge between screening awareness and successful participation—removing practical, social, organisational and geographical barriers.</p></div><Link href="/programmes/screenaccess" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a9432d] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#873822]">Explore ScreenAccess™ <ArrowRight size={17}/></Link></div></div></section>

    <section className="section-space border-y border-teal-900/10 bg-teal-50"><div className="container-page"><SectionHeading eyebrow="How we define impact" title="Progress we can see, learn from and sustain." intro="We do not publish unverified headline statistics. Our work is designed around transparent, programme-specific measures."/><div className="mt-10 grid gap-6 sm:grid-cols-3"><div><p className="text-2xl font-semibold text-teal-700">Reach</p><p className="mt-2 text-slate-600">Who is engaged, and who is still missing?</p></div><div><p className="text-2xl font-semibold text-teal-700">Experience</p><p className="mt-2 text-slate-600">Do people feel informed, respected and able to act?</p></div><div><p className="text-2xl font-semibold text-teal-700">System change</p><p className="mt-2 text-slate-600">What improves in pathways, practice and partnership?</p></div></div></div></section>

    <section className="section-space"><div className="container-page"><SectionHeading align="center" eyebrow="Evidence-informed partnerships" title="Better prevention is a shared endeavour." intro="We connect communities, health systems, research and innovation partners across countries—keeping public benefit and implementation at the centre."/><ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ecosystemRoles.map(({ icon: Icon, title, text })=><li key={title} className="h-full"><article className="group h-full rounded-3xl border border-teal-900/10 bg-gradient-to-br from-white to-teal-50/70 p-6 shadow-sm transition duration-200 motion-safe:hover:-translate-y-1 hover:border-teal-700/20 hover:shadow-soft sm:p-7"><span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-800 transition-colors group-hover:bg-teal-800 group-hover:text-white"><Icon className="h-6 w-6" strokeWidth={1.55}/></span><h3 className="mt-6 text-lg font-bold text-teal-950">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></article></li>)}</ul></div></section>

    <section className="section-space bg-mist"><div className="container-page"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><SectionHeading eyebrow="Latest insights" title="Ideas for more equitable prevention."/><Link href="/research-innovation" className="inline-flex items-center gap-2 font-bold text-teal-700">Explore research <ArrowRight size={17}/></Link></div><div className="mt-10 grid gap-6 md:grid-cols-3">{[
      ["Implementation science","Why good evidence is only the beginning","Closing the gap between what we know and what communities experience."],
      ["Community engagement","Trust is part of the intervention","Meaningful engagement changes programme design, not just programme language."],
      ["Responsible innovation","Equity before automation","Questions every health AI programme should ask before implementation."]
    ].map(([tag,title,text])=><article className="card" key={title}><p className="text-xs font-bold uppercase tracking-widest text-teal-600">{tag}</p><h3 className="mt-5 text-xl font-bold leading-snug">{title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}</div></div></section>
    <section className="pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-28"><div className="container-page"><div className="grid gap-7 rounded-4xl border border-[#4f61cd]/25 bg-gradient-to-br from-[#f7f8ff] to-[#e1e5ff] p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#4051b5]">Programme Portfolio · Volume 3</p><h2 className="mt-4 font-display text-3xl font-semibold text-[#293474]">ScreenConnect™</h2><p className="mt-3 max-w-3xl text-lg leading-8 text-[#4a4f73]">The patient-navigation and care-coordination layer that helps people stay connected from screening through treatment and follow-up.</p></div><Link href="/programmes/screenconnect" className="inline-flex min-h-12 w-full items-center justify-center gap-2 self-end rounded-full bg-[#4051b5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#293474] focus-visible:ring-[#4051b5] sm:w-auto">Explore ScreenConnect™ <ArrowRight aria-hidden="true" size={17}/></Link></div></div></section>
    <CTA/>
  </>;
}
