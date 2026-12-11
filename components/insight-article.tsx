import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpenCheck, Mail } from "lucide-react";
import { InsightsShell } from "./insights-shell";
import { InsightsAnalytics } from "./insights-analytics";
import { InsightsArticleInteractions } from "./insights-article-interactions";
import type { InsightAuthor } from "@/lib/insights";

type InsightArticleProps = {
  category: string;
  crossTag: string;
  title: string;
  subtitle?: string;
  articleSlug: string;
  date: string;
  dateIso: string;
  readTime?: string;
  authors: InsightAuthor[];
  publisher: string;
  standfirst: string;
  image?: string;
  imageAlt?: string;
  heroClassName?: string;
  heroImageClassName?: string;
  editorialHeroFirst?: boolean;
  domains: string[];
  ccpeLens?: string[];
  tags?: string[];
  reflectionQuestion?: string;
  linkedinDiscussionUrl?: string;
  linkedinDiscussionTitle?: string;
  linkedinDiscussionDescription?: string;
  linkedinDiscussionLinkLabel?: string;
  linkedinDiscussionCard?: boolean;
  linkedinDiscussionImage?: string;
  linkedinDiscussionImageClassName?: string;
  linkedinBeforeContact?: boolean;
  engagementContactLabel?: string;
  children: React.ReactNode;
  interactionsAfterManuscript?: boolean;
  supportingEditorial?: React.ReactNode;
  contextualCta?: React.ReactNode;
  relatedContent?: React.ReactNode;
  implementationLesson?: React.ReactNode;
  references?: { label: string; href: string; source: string; citation?: React.ReactNode }[];
  referencesHeading?: string;
  previous?: { label: string; href: string };
  next?: { label: string; href: string };
};

export function InsightArticle({ category, crossTag, title, subtitle, articleSlug, date, dateIso, readTime, authors, publisher, standfirst, image, imageAlt, heroClassName = "aspect-[16/9]", heroImageClassName = "object-cover", editorialHeroFirst = false, domains, ccpeLens, tags, reflectionQuestion, linkedinDiscussionUrl, linkedinDiscussionTitle = "Join the conversation on LinkedIn", linkedinDiscussionDescription = "Share your perspective and tag BloomShield CIC.", linkedinDiscussionLinkLabel, linkedinDiscussionCard = false, linkedinDiscussionImage = "/images/insights/local-lens-greater-manchester-card-v2.png", linkedinDiscussionImageClassName = "object-cover", linkedinBeforeContact = false, engagementContactLabel = "Contact BloomShield", children, interactionsAfterManuscript = false, supportingEditorial, contextualCta, relatedContent, implementationLesson, references, referencesHeading = "References and source links", previous, next }: InsightArticleProps) {
  return <InsightsShell>
    <InsightsAnalytics articleTitle={title} articleSlug={articleSlug} contentSection={category} trackArticle />
    <article data-insights-article>
      <header className="bg-[#f7f5ef]">
        <div className={editorialHeroFirst ? "container-page pt-9 pb-8 md:pt-14 md:pb-12" : "container-page py-14 md:py-20"}>
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900"><ArrowLeft aria-hidden="true" size={18}/> All Insights</Link>
          <div className="mt-10 flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-[.15em] text-teal-700"><span className="rounded-full border border-teal-700/25 px-4 py-2">{category}</span><span>{crossTag}</span></div>
          <h1 className={editorialHeroFirst ? "mt-6 max-w-5xl font-display text-[2.4rem] font-semibold leading-[1.09] tracking-[-.035em] text-ink sm:text-5xl lg:text-[3.5rem]" : "mt-7 max-w-5xl font-display text-4xl font-semibold leading-[1.1] tracking-[-.035em] text-ink sm:text-5xl lg:text-[3.5rem]"}>{title}</h1>
          {subtitle ? <p className={editorialHeroFirst ? "mt-5 max-w-4xl font-display text-xl font-medium leading-snug text-teal-900 sm:text-2xl" : "mt-4 max-w-4xl font-display text-2xl font-semibold leading-tight text-teal-900 sm:text-3xl"}>{subtitle}</p> : null}
          {editorialHeroFirst && image ? <figure className="mt-7 overflow-hidden rounded-2xl bg-teal-900 shadow-[0_18px_48px_-30px_rgba(3,56,55,.45)] sm:mt-9"><div className={`relative ${heroClassName}`}><Image src={image} alt={imageAlt ?? ""} fill sizes="(min-width: 1240px) 1150px, 100vw" className={heroImageClassName} priority /></div></figure> : null}
          {!editorialHeroFirst ? <p className="mt-8 max-w-[52rem] border-l-2 border-[#b9892f] pl-5 text-[1.2rem] leading-8 text-slate-700 sm:pl-7 sm:text-[1.4rem] sm:leading-9">{standfirst}</p> : null}
          <div className={editorialHeroFirst ? "mt-6 max-w-[52rem] border-t border-teal-900/10 pt-5" : "mt-9 max-w-[52rem] border-t border-teal-900/10 pt-7"}>
            <p className="text-lg text-slate-700">By <strong className="text-ink">{authors.map(author => author.name).join(" & ")}</strong></p>
            {authors.map(author => <p key={author.id} className="mt-2 text-sm italic leading-6 text-slate-600">{[author.credentials, author.affiliation].filter(Boolean).join(" | ")}</p>)}
            <time dateTime={dateIso} className="mt-3 block text-sm italic text-slate-600">{date}</time>
            {readTime ? <p className="mt-3 text-sm text-slate-600">{readTime}</p> : null}
            <p className="mt-4 text-xs font-bold uppercase tracking-[.14em] text-teal-700">Published by {publisher}</p>
          </div>
        </div>
        {!editorialHeroFirst && image ? <div className="container-page pb-12 md:pb-16"><div className={`relative ${heroClassName} overflow-hidden rounded-[1.5rem] bg-teal-900`}><Image src={image} alt={imageAlt ?? ""} fill sizes="(min-width: 1240px) 1150px, 100vw" className={heroImageClassName} priority /></div></div> : null}
      </header>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_15.5rem] lg:py-24">
        <div className="insight-prose min-w-0">
          <div className="insight-manuscript">{children}</div>
          {interactionsAfterManuscript ? <InsightsArticleInteractions articleTitle={title} articleSlug={articleSlug} contentSection={category} /> : null}
          {supportingEditorial}
          {references?.length ? <section className="insight-article-end-section" aria-labelledby="references">
            <h2 id="references">{referencesHeading}</h2>
            <ol className="mt-6 space-y-5">
              {references.map(reference => <li key={reference.href} className="pl-2"><a href={reference.href} target="_blank" rel="noopener noreferrer" className="font-bold text-teal-700 underline decoration-teal-700/30 underline-offset-4 hover:decoration-teal-700">{reference.citation ?? reference.label}</a>{reference.citation ? null : <span className="mt-1 block text-sm text-slate-500">{reference.source}</span>}</li>)}
            </ol>
          </section> : null}
          <section className="insight-article-end-section" aria-labelledby="about-the-author">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-700">Contributor</p>
            <h2 id="about-the-author" className="mt-4">{authors.length > 1 ? "About the authors" : "About the author"}</h2>
            <div className="mt-7 space-y-6">
              {authors.map(author => <div className="rounded-[1.5rem] border border-teal-900/10 bg-white p-7 sm:p-8" key={author.id}>
                <h3 className="!mt-0">{author.name}</h3>
                {author.credentials ? <p className="!mt-2 italic text-slate-600">{author.credentials}</p> : null}
                {author.affiliation ? <p className="!mt-1 italic text-slate-600">{author.affiliation}</p> : null}
                <p>{author.biography}</p>
              </div>)}
            </div>
          </section>
          <section className="insight-article-end-section" aria-label="Article engagement">
            {reflectionQuestion ? <div className="rounded-[1.5rem] border border-[#b9892f]/25 bg-[#f3ead6] p-7 sm:p-9">
              <p className="!mt-0 text-xs font-extrabold uppercase tracking-[.18em] text-[#75551b]">A question for reflection</p>
              <p className="mt-5 font-display text-[1.35rem] font-semibold leading-[1.4] text-ink sm:text-[1.55rem]">{reflectionQuestion}</p>
            </div> : null}
            {!interactionsAfterManuscript ? <InsightsArticleInteractions articleTitle={title} articleSlug={articleSlug} contentSection={category} /> : null}
            {linkedinBeforeContact && linkedinDiscussionUrl ? <div className="border-b border-teal-900/10 py-5" aria-label="Continue the conversation">
              <a href={linkedinDiscussionUrl} target="_blank" rel="noopener noreferrer" aria-label="Join the conversation about this article on LinkedIn (opens in a new tab)" data-insights-event="insights_linkedin_click" className={linkedinDiscussionCard ? "group -mx-3 flex min-h-11 items-center gap-4 rounded-2xl border border-teal-900/10 bg-white p-3 text-ink shadow-[0_12px_30px_rgba(7,59,59,0.08)] transition hover:-translate-y-0.5 hover:border-teal-900/20 hover:shadow-[0_16px_36px_rgba(7,59,59,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:gap-5 sm:p-4" : "group -mx-3 flex min-h-11 items-start justify-between gap-5 rounded-lg px-3 py-5 text-ink transition hover:bg-teal-50/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:items-center"}>
                {linkedinDiscussionCard ? <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-teal-900 sm:h-24 sm:w-32"><Image src={linkedinDiscussionImage} alt="" fill sizes="128px" className={linkedinDiscussionImageClassName} /></span> : null}
                <span className="min-w-0 flex-1"><span className="flex items-center gap-2 font-display text-lg font-semibold text-teal-900 sm:text-xl"><span aria-hidden="true" className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#0a66c2] font-sans text-[.68rem] font-extrabold leading-none text-white sm:h-6 sm:w-6 sm:text-[.75rem]">in</span>{linkedinDiscussionTitle}</span><span className="mt-1.5 block text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{linkedinDiscussionDescription}</span>{linkedinDiscussionLinkLabel ? <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-teal-700 underline decoration-teal-700/30 underline-offset-4">{linkedinDiscussionLinkLabel}<ArrowUpRight aria-hidden="true" size={15} /></span> : null}</span><ArrowUpRight aria-hidden="true" className="shrink-0 text-[#85601e] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={21} />
              </a>
            </div> : null}
            <div className="border-b border-teal-900/10 py-5 sm:flex sm:items-center sm:justify-between sm:gap-8">
                <div className="flex items-start gap-3">
                  <Mail aria-hidden="true" className="mt-1 shrink-0 text-[#85601e]" size={20} />
                  <div>
                    <h3 className="!mt-0 !text-lg sm:!text-xl">Corrections, evidence or partnership follow-up</h3>
                    <p className="!mt-1.5 text-base leading-7 text-slate-600">Suggest a correction, share relevant evidence or explore a partnership.</p>
                  </div>
                </div>
                <Link href="/contact" data-insights-event="insights_contact_click" className="mt-3 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-bold text-teal-800 underline decoration-teal-700/30 underline-offset-4 transition hover:bg-teal-50 hover:decoration-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:mt-0">{engagementContactLabel}<ArrowRight aria-hidden="true" size={17} /></Link>
            </div>
          </section>
          {!linkedinBeforeContact && linkedinDiscussionUrl ? <section className="insight-article-end-section" aria-label="Continue the conversation">
            <a href={linkedinDiscussionUrl} target="_blank" rel="noopener noreferrer" aria-label="Join the conversation about this article on LinkedIn (opens in a new tab)" data-insights-event="insights_linkedin_click" className="group -mx-3 flex min-h-11 items-start justify-between gap-5 rounded-lg px-3 py-5 text-ink transition hover:bg-teal-50/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:items-center">
              <span><span className="block font-display text-lg font-semibold text-teal-900 sm:text-xl">{linkedinDiscussionTitle}</span><span className="mt-1.5 block text-base leading-7 text-slate-600">{linkedinDiscussionDescription}</span>{linkedinDiscussionLinkLabel ? <span className="mt-2 block text-sm font-bold text-teal-700 underline decoration-teal-700/30 underline-offset-4">{linkedinDiscussionLinkLabel}</span> : null}</span><ArrowUpRight aria-hidden="true" className="mt-1 shrink-0 text-[#85601e] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:mt-0" size={21} />
            </a>
          </section> : null}
          {contextualCta}
          <section className="insight-article-end-section" aria-labelledby="ccpe-lens">
            <div className="rounded-[1.5rem] bg-[#073b3b] p-7 text-white sm:p-9">
              <p className="!mt-0 text-xs font-bold uppercase tracking-[.2em] text-[#e7bd68]">Cancer Care Partnership Ecosystem</p>
              <h2 id="ccpe-lens" className="mt-4 !text-2xl !text-white sm:!text-3xl">CCPE Lens</h2>
              {ccpeLens?.length ? <ol className="mt-6 flex list-none flex-wrap items-center gap-3 !pl-0" aria-label="CCPE implementation cycle">{ccpeLens.map((stage, index) => <li className="flex items-center gap-3 !pl-0 font-bold" key={stage}><span className="rounded-full border border-[#e7bd68]/50 px-4 py-2">{stage}</span>{index < ccpeLens.length - 1 ? <span aria-hidden="true" className="text-[#e7bd68]">→</span> : null}</li>)}</ol> : null}
              <p className="mt-4 text-lg leading-8 text-white/75">This Insight is indexed through the domains most relevant to implementation and equitable impact.</p>
              <div className="relative mt-7 pt-5">
                <span aria-hidden="true" className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-gradient-to-b from-[#e7bd68]/80 to-[#e7bd68]/20" />
                <div className="rounded-xl border border-white/15 bg-white/[.06] px-5 py-4 sm:flex sm:items-center sm:gap-5 sm:px-6">
                  <p className="!mt-0 shrink-0 text-[.68rem] font-extrabold uppercase tracking-[.18em] text-[#e7bd68]">Cross-cutting domains</p>
                  <span aria-hidden="true" className="hidden h-7 w-px bg-white/20 sm:block" />
                  <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 !pl-0 sm:mt-0 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5" aria-label="CCPE cross-cutting domains">{domains.map(domain => <li className="flex items-center gap-2 !pl-0 text-sm font-bold text-white/90" key={domain}><span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e7bd68]" />{domain}</li>)}</ul>
                </div>
              </div>
            </div>
            {implementationLesson ? <aside className="mt-8 border-l-[3px] border-[#b9892f] bg-[#f5eedf] px-6 py-7 sm:px-8" aria-labelledby="implementation-lesson">
              <BookOpenCheck aria-hidden="true" className="text-[#75551b]" />
              <h2 id="implementation-lesson" className="mt-4 !text-2xl">Implementation Lesson</h2>
              <div className="mt-3 text-[1.0625rem] leading-8 text-slate-700">{implementationLesson}</div>
            </aside> : null}
          </section>
          {relatedContent}
        </div>
        <aside className="lg:sticky lg:top-36 lg:h-fit" aria-label="Article details">
          <div className="rounded-[1.5rem] border border-teal-900/10 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-700">Publication</p>
            <h2 className="mt-4 font-display text-2xl font-semibold">{publisher}</h2>
            <p className="mt-3 text-sm font-semibold text-ink">{category}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Published <time dateTime={dateIso}>{date}</time></p>
          </div>
          <div className="mt-5 rounded-[1.5rem] border border-teal-900/10 bg-[#f7f5ef] p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-teal-700">Tags</p><ul className="mt-4 flex flex-wrap gap-2">{(tags ?? [category, crossTag, ...domains]).map(tag => <li className="rounded-full bg-white px-3 py-2 text-xs font-bold text-teal-800" key={tag}>{tag}</li>)}</ul></div>
        </aside>
      </div>

      <nav aria-label="Article navigation" className="border-t border-teal-900/10 bg-white">
        <div className="container-page grid gap-4 py-10 sm:grid-cols-2">
          {previous ? <Link href={previous.href} data-insights-event="insights_related_content_click" className="rounded-2xl border border-teal-900/10 p-5 font-bold text-teal-800"><span className="mb-2 block text-xs uppercase tracking-widest text-slate-500">Previous</span><span className="flex items-center gap-2"><ArrowLeft aria-hidden="true" size={17}/>{previous.label}</span></Link> : <span />}
          {next ? <Link href={next.href} data-insights-event="insights_related_content_click" className="rounded-2xl border border-teal-900/10 p-5 text-right font-bold text-teal-800"><span className="mb-2 block text-xs uppercase tracking-widest text-slate-500">Next</span><span className="flex items-center justify-end gap-2">{next.label}<ArrowRight aria-hidden="true" size={17}/></span></Link> : null}
        </div>
      </nav>
    </article>
  </InsightsShell>;
}
