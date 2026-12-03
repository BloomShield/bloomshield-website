import {
  ArrowRight,
  Bot,
  ChartNoAxesCombined,
  ClipboardCheck,
  FlaskConical,
  Network,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { CTA } from "@/components/cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { PageStructuredData } from "@/components/seo-json-ld";
import { createMetadata } from "@/lib/seo";

const description = "Applied research in implementation science, digital health, responsible AI, evaluation and learning health systems from BloomShield CIC.";
export const metadata = createMetadata({
  title: "Research & Innovation",
  description,
  path: "/research-innovation",
  socialImage: {
    url: "/images/research-innovation-social-card.png",
    width: 1200,
    height: 630,
    alt: "BloomShield Research & Innovation — Applied research for prevention that works.",
  },
});

const researchAreas = [
  [FlaskConical, "Implementation Science", "Study what enables evidence-based prevention to be adopted, adapted and sustained across real settings.", "from-emerald-50 to-teal-50", "text-teal-700"],
  [Smartphone, "Digital Health", "Design and assess inclusive digital approaches that strengthen access, navigation and human support.", "from-cyan-50 to-sky-50", "text-cyan-700"],
  [ShieldCheck, "Responsible AI", "Explore transparent, fair and accountable uses of AI where there is a clear public benefit.", "from-violet-50 to-indigo-50", "text-indigo-700"],
  [ClipboardCheck, "Evaluation", "Combine implementation, process and outcome measures to understand what changed, for whom and why.", "from-amber-50 to-orange-50", "text-amber-700"],
  [Network, "Learning Health Systems", "Create feedback loops that help communities, practitioners and leaders turn delivery experience into better decisions.", "from-teal-50 to-emerald-50", "text-emerald-700"],
];

export default function Research() {
  return (
    <>
      <PageStructuredData name="Research & Innovation" description={description} path="/research-innovation" breadcrumb="Research & Innovation" kind="research" />
      <PageHero
        visual="research"
        eyebrow="Research & innovation"
        title="Applied research for prevention that works."
        intro="BloomShield works at the intersection of implementation science, digital health and community knowledge—connecting rigorous inquiry with the realities of diverse health systems."
      />

      <section className="section-space bg-[#eef9f6]">
        <div className="container-page">
          <SectionHeading eyebrow="Active research" title="A growing portfolio of applied research." intro="Explore the studies and demonstrators shaping our research in community capacity, digital health and person-centred pathways." />
          {process.env.VCSE_EOI_LISTED === "true" && <article className="mt-8 rounded-3xl border border-teal-900/10 bg-white p-8"><p className="eyebrow">Selective early-adopter programme</p><h2 className="text-2xl font-bold">VCSE Digital Workspace</h2><p className="mt-4 leading-7 text-slate-600">Free workflow discovery for UK VCSE organisations exploring funding, tasks, documents and opportunities.</p><a className="button-primary mt-6" href="/research/vcse-digital-workspace">Explore workflow discovery</a></article>}
          <div className="mt-10 grid overflow-hidden rounded-[2rem] border border-teal-900/10 bg-white shadow-soft lg:grid-cols-[.72fr_1.28fr]">
            <div className="bg-[#0c4038] p-8 text-white sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">Active research project</p>
              <p className="mt-6 font-display text-3xl font-semibold leading-tight">Help shape what comes next.</p>
              <p className="mt-6 font-bold text-[#f3dfb5]">10-minute survey · Open until 24 August 2026</p>
            </div>
            <div className="p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">BloomShield Grassroots VCSE Digital &amp; Organisational Capacity Study 2026</h2>
              <p className="mt-5 max-w-3xl leading-7 text-slate-600">A sector-wide study exploring digital systems, data and organisational capacity — and the practical support grassroots voluntary, community and social enterprise organisations need to thrive.</p>
              <Link href="/research/vcse-digital-capacity-study" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800">Explore the study <ArrowRight aria-hidden="true" size={17} /></Link>
            </div>
          </div>
          <article className="mt-6 rounded-[2rem] border border-teal-900/10 bg-white p-8 shadow-soft sm:p-10">
            <p className="relative isolate w-fit text-xs font-bold uppercase tracking-[.15em] text-[#2946a2] before:absolute before:-inset-x-3 before:-inset-y-1.5 before:-z-10 before:rounded-2xl before:border before:border-[#3858c7]/25 before:bg-[#edf0ff] sm:before:rounded-full">Active development · Synthetic research demonstrator</p>
            <h2 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">ScreenConnect™ Digital</h2>
            <p className="mt-5 max-w-3xl leading-7 text-slate-600">A multi-pathway, person-centred longitudinal research demonstrator for exploring how people move through screening, diagnostic and navigation pathways over time.</p>
            <ul aria-label="Research themes" className="mt-6 flex flex-wrap gap-2">
              {["Digital health", "Implementation science", "Longitudinal pathway research"].map((tag) => <li key={tag} className="rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800">{tag}</li>)}
            </ul>
            <Link href="/research/screenconnect" className="button-primary mt-7">Explore ScreenConnect <ArrowRight aria-hidden="true" size={17} /></Link>
          </article>
          <article className="mt-6 rounded-[2rem] border border-teal-900/10 bg-white p-8 shadow-soft sm:p-10">
            <p className="relative isolate w-fit text-xs font-bold uppercase tracking-[.15em] text-gold-500 before:absolute before:-inset-x-3 before:-inset-y-1.5 before:-z-10 before:rounded-2xl before:border before:border-gold-400/60 before:bg-[#fff7e6] sm:before:rounded-full">ACTIVE DEVELOPMENT · INTELLIGENT SCREENING REGISTRY DEMONSTRATOR</p>
            <h2 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">ACCEPT SIMS™</h2>
            <p className="mt-5 max-w-3xl leading-7 text-slate-600">An AI-enabled cervical cancer screening and navigation demonstrator exploring how screening events, referral completion, follow-up and pathway outcomes can be structured into an operational screening registry.</p>
            <ul aria-label="Research themes" className="mt-6 flex flex-wrap gap-2">
              {["Cervical cancer screening", "Operational screening registry", "Navigation intelligence"].map((tag) => <li key={tag} className="rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800">{tag}</li>)}
            </ul>
            <Link href="/research/accept" className="button-primary mt-7">Explore ACCEPT SIMS <ArrowRight aria-hidden="true" size={17} /></Link>
            <Link href="/research-innovation/accept-sims-africa-partnerships" className="mt-5 block font-bold text-teal-700 underline underline-offset-4">Explore African Research Partnerships →</Link>
          </article>
          <Link
            href="/research-innovation/accept-sims-ai"
            aria-label="Learn about ACCEPT SIMS AI technology and research demonstrator"
            className="group mt-6 flex flex-col gap-5 rounded-[2rem] border border-teal-900/10 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-teal-600/30 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 sm:flex-row sm:items-center sm:justify-between sm:p-7"
          >
            <div className="min-w-0">
              <span className="inline-flex rounded-full border border-teal-700/20 bg-teal-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[.1em] text-teal-800">
                Synthetic-data research demonstrator
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900">ACCEPT SIMS AI™</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-600">
                <strong className="text-slate-800">What it is:</strong> An AI-supported, synthetic-data demonstrator of cervical screening referral intelligence, resource-aware navigation and human review.
              </p>
              <p className="mt-2 max-w-3xl leading-7 text-slate-600">
                <strong className="text-slate-800">Why it was built:</strong> To explore how resource-constrained health programmes can better identify unresolved follow-up and address the gap between screening and diagnostic care.
              </p>
              <p className="mt-3 text-xs font-medium text-slate-500">Research demonstration only · Synthetic data · Not for clinical use · Independently developed by BloomShield’s founder</p>
            </div>
            <span className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-teal-700 px-5 py-3 text-sm font-bold text-white transition group-hover:bg-teal-800 sm:self-center">
              Discover the technology <ArrowRight aria-hidden="true" size={17} />
            </span>
          </Link>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Applied research institute"
            title="Five connected fields. One practical purpose."
            intro="Our research agenda is designed to produce useful knowledge: evidence that informs implementation, strengthens learning and improves equitable cancer prevention."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-6">
            {researchAreas.map(([Icon, title, description, gradient, colour], index) => (
              <article
                className={`group rounded-[2rem] border border-slate-200 bg-gradient-to-br ${gradient} p-7 transition hover:-translate-y-1 hover:shadow-xl ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
                key={title as string}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ${colour}`}>
                  <Icon size={28} />
                </span>
                <h2 className="mt-7 font-display text-2xl font-semibold">{title as string}</h2>
                <p className="mt-3 max-w-xl leading-7 text-slate-600">{description as string}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#071f34] text-white">
        <div className="container-page grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="eyebrow !text-emerald-300">From evidence to learning</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold sm:text-5xl">Research designed to travel into practice.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">We develop questions with the people who will use the answers, combine quantitative and qualitative insight, and design dissemination as part of the work—not as an afterthought.</p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {["Community-engaged", "Methodologically rigorous", "Implementation-ready"].map((item) => (
                <div className="rounded-2xl border border-white/10 bg-white/[.06] p-4 text-sm font-semibold" key={item}>{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[.07] p-8">
            <ChartNoAxesCombined className="h-10 w-10 text-emerald-300" />
            <h3 className="mt-7 font-display text-2xl font-semibold">A learning cycle, not a linear hand-off</h3>
            <ol className="mt-7 space-y-4">
              {["Listen to context and lived experience", "Test evidence-informed approaches", "Evaluate reach, adoption and outcomes", "Adapt, share and sustain learning"].map((item, index) => (
                <li className="flex items-center gap-4" key={item}><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-300 font-bold text-[#071f34]">{index + 1}</span><span className="text-white/80">{item}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-space bg-mist">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Future AI platform"
            title="Human-centred intelligence for prevention pathways."
            intro="Our long-term ambition is to explore an AI-enabled platform that helps partners identify barriers, tailor support and learn across programmes—without losing the judgement, relationships and accountability that safe care requires."
          />
          <div className="rounded-3xl bg-teal-800 p-8 text-white">
            <Bot className="h-10 w-10 text-emerald-300" />
            <h3 className="mt-7 text-2xl font-bold">Principles before product</h3>
            <ul className="mt-5 space-y-4 text-white/75">
              {["Clear purpose and public benefit", "Community involvement in design and governance", "Data minimisation and meaningful transparency", "Fairness tested across relevant groups", "Human oversight and routes to challenge", "Independent evaluation before scale"].map((item) => (
                <li className="flex gap-3" key={item}><span aria-hidden="true" className="text-emerald-300">•</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CTA title="Build applied knowledge with us." text="We welcome research and innovation partnerships with a credible route to public benefit." />
    </>
  );
}
