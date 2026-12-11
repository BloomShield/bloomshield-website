import Image from "next/image";
import Link from "next/link";
import { InsightArticle } from "@/components/insight-article";
import { getInsightAuthors, insights } from "@/lib/insights";
import { createInsightMetadata, SITE_URL } from "@/lib/seo";

const article = insights.find(item => item.slug === "femtech-and-the-missing-prevention-conversation")!;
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

const references = [
  {
    "label": "WHO Global Strategy to Accelerate the Elimination of Cervical Cancer (2020)",
    "href": "https://www.who.int/publications/i/item/9789240014107",
    "source": "World Health Organization"
  },
  {
    "label": "Socioeconomic inequalities in cervical cancer screening coverage in England (2026)",
    "href": "https://pubmed.ncbi.nlm.nih.gov/42816779/",
    "source": "Peer-reviewed research"
  },
  {
    "label": "FemTech: Consumer technology to support women’s health (August 2026)",
    "href": "https://post.parliament.uk/research-briefings/POST-PN-0775/",
    "source": "UK Parliamentary Office of Science and Technology"
  },
  {
    "label": "Impact of screening deprivation gap (2026)",
    "href": "https://www.cancerresearchuk.org/health-professional/our-reports-and-publications/impact-of-screening-deprivation-gap",
    "source": "Cancer Research UK"
  }
];

export default function FemTechMissingPreventionPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    image: SITE_URL + article.socialImage,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { "@type": "Organization", name: "BloomShield CIC" },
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
      crossTag="The FemTech Ecosystem · Part 1 of 3"
      title={article.title}
      subtitle="Women's health innovation is gathering momentum. But are we paying enough attention to prevention, early detection and the women who remain underserved?"
      articleSlug={article.slug}
      date={article.publishedAt!}
      dateIso={article.publishedAtIso!}
      readTime="4 min read"
      authors={authors}
      publisher="BloomShield CIC"
      standfirst={article.description}
      image={article.image!}
      imageAlt={article.imageAlt!}
      editorialHeroFirst
      heroClassName="aspect-[16/9]"
      heroImageClassName="object-contain object-center"
      domains={["People", "Partnerships", "Systems", "Innovation", "Equity", "Impact"]}
      tags={article.tags}
      references={references}
      referencesHeading="References and further reading"
      linkedinBeforeContact
      linkedinDiscussionCard
      linkedinDiscussionImage="/images/insights/femtech-part1-square.png"
      linkedinDiscussionImageClassName="object-contain"
      linkedinDiscussionUrl={article.linkedinDiscussionUrl}
      linkedinDiscussionTitle="Join the discussion on LinkedIn"
      linkedinDiscussionDescription="What might make prevention and screening pathways easier to navigate, especially for underserved women?"
      engagementContactLabel="Contact BloomShield"
      relatedContent={<section className="insight-article-end-section"><h2>The FemTech Ecosystem</h2><p>Part 1 of a three-part editorial series on prevention, evidence and the partnerships needed to turn innovation into impact.</p><Link href={collection}>Explore Series &amp; Collections</Link></section>}
    >
      <p>Women&apos;s health innovation is experiencing renewed attention. From menstrual health and fertility tracking to menopause support, diagnostics and digitally enabled care, FemTech is creating opportunities to address health needs that have historically received insufficient attention.</p>
      <p>This is welcome progress.</p>
      <p>Yet an important question deserves greater prominence: <strong>how much of this innovation is helping women prevent disease, detect health problems earlier and navigate their way into appropriate care?</strong></p>
      <p>The distinction matters. Innovation is not simply about developing technology. It is about improving health.</p>

      <div aria-hidden="true" className="mt-12 mb-6 h-px w-12 bg-[#b9892f] sm:mt-14" />
      <h2 className="!mt-0">Prevention deserves a bigger place</h2>
      <p>FemTech is not exclusively concerned with consumer wellness or reproductive health. Its potential extends into disease prevention, screening, early diagnosis and long-term health management.</p>
      <p>Consider cervical cancer.</p>
      <p>The World Health Organization&apos;s global elimination strategy establishes three targets for 2030: 90% HPV vaccination coverage among girls by age 15, 70% screening coverage at the recommended ages, and appropriate treatment for 90% of women identified with cervical disease.</p>
      <p>These targets demonstrate something fundamental: prevention, screening and treatment must function as a connected system.</p>
      <p>A digital innovation that helps women understand screening, access services or complete necessary follow-up could have meaningful public-health value.</p>
      <p>But only if it demonstrably improves those processes.</p>
      <p>The challenge is not necessarily inventing another application. It may be making established, evidence-based interventions work better for women who are currently missing out.</p>

      <h2>The inequality behind the innovation</h2>
      <p>Access remains a defining challenge.</p>
      <p>Recent research examining cervical screening coverage in England found a pronounced socioeconomic gradient: estimated coverage was <strong>73.5% in the most affluent areas compared with 66.1% in the most deprived.</strong></p>
      <p>That difference is more than a statistical observation. It represents unequal opportunities to benefit from an established cancer prevention programme.</p>
      <p>Digital technology could help address some barriers through accessible information, appointment support, language adaptation, navigation and reminders.</p>
      <p>However, the reverse is also possible.</p>
      <p>Innovations designed around digitally confident, relatively affluent users may unintentionally reinforce existing inequalities. Smartphone access, digital literacy, language, disability, privacy and trust all influence whether a technology is genuinely accessible.</p>
      <p>This is why meaningful community involvement cannot be treated as an optional addition to product development.</p>
      <p><strong>The people most likely to be excluded must have a voice in designing the solutions intended to reach them.</strong></p>

      <h2>From technological promise to public-health value</h2>
      <p>The evidence question is equally important.</p>
      <p>A 2026 briefing from the UK Parliamentary Office of Science and Technology highlighted opportunities within FemTech alongside unresolved questions about clinical evidence, regulation, privacy and inequalities.</p>
      <p>The lesson is not that innovation should slow down. It is that enthusiasm must be accompanied by proportionate safeguards and credible evaluation.</p>
      <p>For prevention-focused technologies, useful measures might include screening participation, referral completion, timely follow-up, user understanding and differences in outcomes between population groups.</p>
      <p>Downloads, registrations and engagement statistics may demonstrate interest. They cannot, on their own, establish clinical effectiveness or improved health outcomes.</p>
      <p>This distinction becomes particularly important when artificial intelligence enters the conversation.</p>
      <p>AI-assisted tools may support communication, workflow organisation or research. But claims involving clinical prediction, diagnosis or decision-making require appropriate validation, governance and regulatory consideration.</p>
      <p>Responsible innovation starts by recognising these boundaries.</p>

      <figure className="my-12 overflow-hidden rounded-2xl border border-teal-900/10 bg-[#031d33]">
        <Image
          src="/images/insights/femtech-part1-screenconnect.jpg"
          alt="Conceptual ScreenConnect Digital artwork showing potential areas of screening support, navigation and follow-up; not a depiction of validated or deployed clinical functionality."
          width={1528}
          height={1029}
          sizes="(min-width: 1024px) 736px, 100vw"
          className="h-auto w-full object-contain"
        />
        <figcaption className="bg-white px-5 py-4 text-sm leading-6 text-slate-600">
          <strong>ScreenConnect Digital™ | BloomShield.</strong> An emerging research demonstrator exploring screening pathways, engagement and continuity of care. Conceptual illustration only; the depicted capabilities are not evidence of deployed functionality or clinical effectiveness.
        </figcaption>
      </figure>

      <h2>A different conversation about FemTech</h2>
      <p>The opportunity ahead is to connect technological creativity more closely with public-health priorities.</p>
      <p>That means bringing clinicians, researchers, community organisations, technology developers and health systems together earlier in the innovation process.</p>
      <p>It also means asking different questions.</p>
      <p>Who is this innovation designed to reach? Which barrier does it address? What evidence supports its intended use? Can it work within existing services? And how will we know whether it improves access or outcomes?</p>
      <p>These questions should shape investment, evaluation and implementation.</p>
      <p>FemTech has an important role to play in the future of women&apos;s health. Its greatest contribution may come not only from technologies that help women understand their bodies, but also from innovations that enable more women to benefit from prevention and timely healthcare.</p>
      <blockquote><p><strong>The next frontier for FemTech should not simply be smarter technology. It should be more equitable prevention, earlier detection and better health outcomes.</strong></p></blockquote>
    </InsightArticle>
  </>;
}
