import Link from "next/link";
import { InsightArticle } from "@/components/insight-article";
import { getInsightAuthors, insights } from "@/lib/insights";
import { createInsightMetadata, SITE_URL } from "@/lib/seo";

const article = insights.find(item => item.slug === "from-insight-to-innovation-what-comes-next")!;
const authors = getInsightAuthors(article);

export const metadata = createInsightMetadata({
  title: article.seoTitle!,
  description: article.seoDescription!,
  path: article.href!,
  socialImage: article.socialImage!,
  socialImageAlt: article.socialImageAlt!,
  socialImageWidth: article.socialImageWidth!,
  socialImageHeight: article.socialImageHeight!,
  type: "article",
  authors: authors.map(author => author.name),
  datePublished: article.datePublished,
  dateModified: article.dateModified,
  keywords: article.tags,
});

export default function FromInsightToInnovationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: SITE_URL + article.socialImage,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { "@type": "Organization", name: "BloomShield CIC" },
    publisher: { "@type": "Organization", name: "BloomShield CIC", url: SITE_URL },
    mainEntityOfPage: SITE_URL + article.href,
    articleSection: article.area,
    inLanguage: "en-GB",
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <InsightArticle
      category={article.area}
      crossTag="Editorial Outlook · 2026–2027"
      title={article.title}
      subtitle="Evidence. Innovation. Implementation."
      articleSlug={article.slug}
      date={article.publishedAt!}
      dateIso={article.publishedAtIso!}
      readTime="3 min read"
      authors={authors}
      publisher="BloomShield CIC"
      standfirst={article.description}
      image={article.image!}
      imageAlt={article.imageAlt!}
      heroClassName="aspect-[1752/897]"
      heroImageClassName="object-contain object-center"
      domains={["People", "Partnerships", "Systems", "Innovation", "Equity", "Impact"]}
      tags={article.tags}
      linkedinDiscussionUrl={article.linkedinDiscussionUrl}
      linkedinBeforeContact
      linkedinDiscussionCard
      linkedinDiscussionImage="/images/insights/from-insight-to-innovation-square.png"
      linkedinDiscussionImageClassName="object-contain"
      linkedinDiscussionTitle="Join the discussion on LinkedIn"
      linkedinDiscussionDescription="Continue the conversation on evidence, innovation and community implementation."
      linkedinDiscussionLinkLabel="Read the LinkedIn article"
      engagementContactLabel="Partner with BloomShield"
      references={[]}
      relatedContent={<section className="insight-article-end-section"><h2>Explore the next chapter</h2><p>Discover our evolving research direction and community-centred programmes.</p><p><Link href="/research/screenconnect">Explore ScreenConnect Digital™</Link></p><p><Link href="/programmes/screensmart-communities">Explore ScreenSmart Communities™ Kent</Link></p></section>}
    >
      <p>Throughout 2026, <strong>BloomShield Insights</strong> has explored the complex relationship between cancer outcomes, geography, deprivation and access to healthcare.</p>
      <p>Through our <em>Local Lens</em> series, we have examined how the circumstances of different communities shape opportunities for cancer prevention, early detection and timely care. These explorations have reinforced a central conviction: understanding health inequalities is essential, but understanding alone cannot close the gaps.</p>
      <p>The next challenge is translating evidence into meaningful action.</p>

      <h2 className="!mt-12 sm:!mt-14">A turning point: from evidence to implementation</h2>
      <p>That transition has received a significant boost.</p>
      <p>BloomShield CIC has secured funding from <strong>The National Lottery Community Fund</strong> to deliver <strong>ScreenSmart Communities™ Kent</strong>, a 12-month community cancer awareness and screening engagement programme.</p>
      <p>Made possible thanks to National Lottery players, the award represents more than financial support. It provides an opportunity to translate our community-centred public-health approach into structured delivery, working alongside local organisations, community champions and trusted networks.</p>
      <p>The programme will focus on improving cancer awareness, encouraging informed participation in screening and addressing barriers that prevent underserved communities from engaging with available services.</p>
      <p>For BloomShield, this marks an important organisational milestone: <strong>moving from identifying challenges and developing solutions towards delivering, measuring and learning from interventions in real communities.</strong></p>

      <h2>Innovation beyond technology</h2>
      <p>Implementation is only one part of the next chapter.</p>
      <p>Our growing interest in digital health and FemTech reflects a complementary ambition: exploring how technology, responsible innovation and implementation science can support prevention, early detection and continuity of care.</p>
      <p>Digital applications offer possibilities for improving information, navigation, engagement and follow-up. Yet technology alone does not guarantee better outcomes.</p>
      <p>Its usefulness depends on clinical relevance, appropriate safeguards, reliable evidence, community trust and effective integration into healthcare pathways.</p>
      <p>These questions will inform a new three-part BloomShield Insights editorial series, <strong>The FemTech Ecosystem: From Innovation to Impact</strong>, examining prevention, real-world effectiveness and the partnerships needed to make women&apos;s health innovation more equitable.</p>
      <p>The series builds naturally on Local Lens, extending the conversation from <em>where inequalities exist</em> to <em>how innovation might help address them</em>.</p>

      <h2>Looking ahead to 2027</h2>
      <p>As we enter the new year, our editorial attention will increasingly turn towards implementation, partnerships and emerging lessons from community-based cancer prevention initiatives.</p>
      <p>ScreenSmart Communities™ Kent will provide an important starting point, alongside developing partnership opportunities in Bradford, Blackburn and other communities.</p>
      <p>We intend to share not simply programme announcements, but the practical questions that accompany delivery: How do we engage communities effectively? What helps people overcome screening barriers? How do we measure meaningful progress? And what can different localities learn from one another?</p>
      <p>These are questions that require evidence, collaboration and humility. Successful implementation cannot be assumed; it must be demonstrated.</p>
      <p>For BloomShield, the coming year is therefore about building delivery capacity, testing approaches, documenting learning and strengthening the connections between public-health evidence and community action.</p>
      <p>Our guiding ambition remains unchanged: <strong>Protect. Prevent. Empower.</strong></p>
      <blockquote><p>In 2026, we explored where the gaps exist. <strong>In 2027, we begin demonstrating how we intend to close them.</strong></p></blockquote>
      <p><em>BloomShield CIC gratefully acknowledges The National Lottery Community Fund and National Lottery players for supporting ScreenSmart Communities™ Kent.</em></p>
    </InsightArticle>
  </>;
}
