import Image from "next/image";
import Link from "next/link";
import { InsightArticle } from "@/components/insight-article";
import { getInsightAuthors, insights } from "@/lib/insights";
import { createInsightMetadata, SITE_URL } from "@/lib/seo";

const article = insights.find(item => item.slug === "beyond-the-app-putting-women-at-the-centre-of-femtech-innovation")!;
const authors = getInsightAuthors(article);
const collection = "/insights/series-collections";

export const metadata = {
  ...createInsightMetadata({
    title: article.seoTitle!,
    description: article.seoDescription!,
    path: article.href!,
    socialImage: article.socialImage!,
    socialImageAlt: article.socialImageAlt!,
    socialImageWidth: article.socialImageWidth!,
    socialImageHeight: article.socialImageHeight!,
    socialImageType: article.socialImageType,
    type: "article",
    authors: authors.map(author => author.name),
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    keywords: article.tags,
  }),
  title: { absolute: article.seoTitle! },
  publisher: "BloomShield CIC",
};

export default function WomenCentredFemTechPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    image: SITE_URL + article.socialImage,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { "@type": "Person", name: "Dr Femi Olaleye" },
    publisher: { "@type": "Organization", name: "BloomShield CIC", url: SITE_URL },
    mainEntityOfPage: SITE_URL + article.href,
    articleSection: article.area,
    isPartOf: { "@type": "CreativeWorkSeries", name: article.collection },
    position: article.seriesPosition,
    inLanguage: "en-GB",
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <InsightArticle
      category={article.area}
      crossTag="The FemTech Ecosystem · Part 2 of 3"
      title={article.title}
      subtitle="Designed with women, not just for women."
      articleSlug={article.slug}
      date={article.publishedAt!}
      dateIso={article.publishedAtIso!}
      readTime="3 min read"
      authors={authors}
      publisher="BloomShield CIC"
      standfirst={article.description}
      image={article.image}
      imageAlt={article.imageAlt}
      editorialHeroFirst
      heroClassName="aspect-[16/9]"
      heroImageClassName="object-contain object-center"
      domains={["People", "Partnerships", "Systems", "Innovation", "Equity", "Impact"]}
      tags={article.tags}
      linkedinBeforeContact
      linkedinDiscussionCard
      linkedinDiscussionImage={article.socialImage}
      linkedinDiscussionImageClassName="object-contain"
      linkedinDiscussionUrl={article.linkedinDiscussionUrl}
      linkedinDiscussionTitle="Join the discussion on LinkedIn"
      linkedinDiscussionDescription="What would change if women were involved from the very beginning of FemTech product design?"
      engagementContactLabel="Contact BloomShield"
      previous={{ label: "Part 1 — FemTech and the Missing Prevention Conversation", href: "/insights/series-collections/femtech-and-the-missing-prevention-conversation" }}
      next={{ label: "Part 3 — From Promise to Proof", href: "/insights/series-collections/from-promise-to-proof-femtech-real-health-impact" }}
      relatedContent={<section className="insight-article-end-section"><h2>The FemTech Ecosystem</h2><p>Part 2 of a three-part editorial series. Read the opening essay on prevention and the final instalment on evidence, real health impact and ecosystem collaboration.</p><Link href={collection}>Explore Series &amp; Collections</Link></section>}
    >
      <p><strong>After more than a decade delivering cancer screening services to over 100,000 women in Nigeria, I have learnt something that no technology platform can teach you on its own: women know far more about the barriers to their healthcare than we sometimes give them credit for.</strong></p>
      <p>Having worked at the frontline of cancer prevention in one of the world&apos;s most complex and often chaotic healthcare environments, I can confidently say that I have developed an insider&apos;s understanding of what influences women&apos;s decisions about their health.</p>
      <p>I have encountered women who understand the importance of screening but fear the procedure. Women who want to be screened but cannot justify the cost. Women who complete screening but struggle to navigate what happens next.</p>
      <p>And women who simply want reliable information, respectful treatment and greater control over their healthcare choices.</p>
      <p>These experiences have shaped how I think about FemTech.</p>

      <div aria-hidden="true" className="mt-12 mb-6 h-px w-12 bg-[#b9892f] sm:mt-14" />
      <h2 className="!mt-0">Are we building what women actually want?</h2>
      <p>FemTech is attracting growing attention from entrepreneurs, investors, clinicians and technology developers.</p>
      <p>We are seeing applications for menstrual health, fertility, cancer prevention, diagnostics and increasingly sophisticated AI-powered solutions.</p>
      <p>But I believe we must ask a fundamental question:</p>
      <p><strong>Are we designing around women&apos;s real experiences, or around our own assumptions about what they need?</strong></p>
      <p>In my experience, women rarely describe their healthcare challenges in the language of technology developers.</p>
      <p>They don&apos;t necessarily ask for dashboards, algorithms or artificial intelligence.</p>
      <p>They want to know where they can obtain a trustworthy service, what it will cost, whether the procedure will hurt, what their results mean and what they should do next.</p>
      <p>These are practical questions. And they should influence what we build.</p>

      <h2>Women are not one uniform market</h2>
      <p>One of the most important lessons from my years in cancer prevention is that there is no single category called <em>the African woman</em>.</p>
      <p>The needs of a digitally confident professional in Lagos may be very different from those of a market trader in a rural community.</p>
      <p>Age, education, culture, affordability, geography and previous healthcare experiences all influence how women engage with preventive services.</p>
      <p>Yet both women deserve healthcare innovations designed with their circumstances in mind.</p>
      <p><strong>User-centred FemTech is not about building one application and expecting every woman to adapt to it. It is about understanding women well enough to design solutions that fit their lives.</strong></p>

      <h2>From experience to co-creation</h2>
      <p>Even after working with more than 100,000 women, I would never claim that my experience alone tells me everything women want.</p>
      <p>That is precisely why listening remains essential.</p>
      <p>Women should be involved before a product is developed, throughout its design and during its evaluation.</p>
      <p>We need to observe how they interact with our ideas, listen when they challenge our assumptions and be prepared to change direction.</p>
      <p>Sometimes the most valuable innovation will not be the most technologically sophisticated.</p>
      <p>It might simply be a better way for a woman to keep her screening history, find an appropriate clinic or access a preventive service with dignity and confidence.</p>

      <figure className="my-12 overflow-hidden rounded-2xl border border-teal-900/10 bg-[#071b43]">
        <Image
          src="/images/insights/femtech-part2-accept-sims-ai.png"
          alt="Concept illustration of ACCEPT SIMS AI with proposed screening navigation, communication, reminders and follow-up support functions."
          width={1528}
          height={1029}
          sizes="(min-width: 1024px) 736px, 100vw"
          className="h-auto w-full object-contain"
        />
        <figcaption className="bg-white px-5 py-4 text-sm leading-6 text-slate-600">
          <strong>ACCEPT SIMS AI™ | By BloomShield.</strong> Exploring how AI-supported screening intelligence, referral navigation and follow-up might strengthen continuity of care. Conceptual illustration only: depicted features should not be understood as deployed functionality or evidence of clinical effectiveness.{" "}
          <Link href="/research-innovation/accept-sims-ai" className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900">Explore ACCEPT SIMS AI™</Link>.
        </figcaption>
      </figure>

      <h2>The next chapter of FemTech</h2>
      <p>My journey from clinical practice and cancer prevention into digital-health innovation has reinforced one conviction:</p>
      <p><strong>Technology should serve the woman, not require the woman to serve the technology.</strong></p>
      <p>The FemTech ecosystem has an extraordinary opportunity to bring together clinical experience, technology, investment and women&apos;s lived experiences.</p>
      <p>But we must remember whose health we are ultimately seeking to improve.</p>
      <p>After a decade of listening to women, I am convinced that the most promising innovations will emerge when we stop assuming we know what women need — and invite them to help us build it.</p>
      <blockquote><p><strong>The future of FemTech should not simply be designed for women. It should be shaped by them.</strong></p></blockquote>
      <p><em>Continue to <Link href="/insights/series-collections/from-promise-to-proof-femtech-real-health-impact">Part 3 of 3 — From Promise to Proof</Link>.</em></p>
    </InsightArticle>
  </>;
}
