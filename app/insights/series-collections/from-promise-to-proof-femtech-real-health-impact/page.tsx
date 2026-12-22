import Image from "next/image";
import Link from "next/link";
import { InsightArticle } from "@/components/insight-article";
import { getInsightAuthors, insights } from "@/lib/insights";
import { createInsightMetadata, SITE_URL } from "@/lib/seo";

const article = insights.find(item => item.slug === "from-promise-to-proof-femtech-real-health-impact")!;
const authors = getInsightAuthors(article);
const references = [
  {
    "label": "Cervical Cancer Elimination Initiative",
    "source": "World Health Organization (WHO)",
    "href": "https://www.who.int/initiatives/cervical-cancer-elimination-initiative/"
  },
  {
    "label": "De Novo classification request: Teal Wand (DEN240045), 9 May 2025",
    "source": "US Food and Drug Administration (FDA)",
    "href": "https://www.accessdata.fda.gov/cdrh_docs/pdf24/DEN240045.pdf"
  },
  {
    "label": "CATCH Study Project: Cervical Cancer and Tampon-Based HPV Screening in Nigeria",
    "source": "Equitable Health Access Initiative (EHAI)",
    "href": "https://www.ehainigeria.org/catch-study-project/"
  },
  {
    "label": "Gates Foundation Announces Catalytic Funding to Spark New Era of Women-Centered Research and Innovation, 4 August 2025",
    "source": "Gates Foundation",
    "href": "https://www.gatesfoundation.org/about/newsroom/press-releases/2025/08/womens-health-funding-commitment"
  },
  {
    "label": "Access to cervical cancer prevention and treatment",
    "source": "Unitaid / Clinton Health Access Initiative (CHAI)",
    "href": "https://unitaid.org/project/access-to-cervical-cancer-prevention-and-treatment/"
  }
];
export const metadata = {
  ...createInsightMetadata({title:article.seoTitle!, description:article.seoDescription!, path:article.href!, socialImage:article.socialImage!, socialImageAlt:article.socialImageAlt!, socialImageWidth:article.socialImageWidth!, socialImageHeight:article.socialImageHeight!, socialImageType:article.socialImageType, type:"article",authors:authors.map(author=>author.name),datePublished:article.datePublished,dateModified:article.dateModified,keywords:article.tags}),
  title:{absolute:article.seoTitle!},publisher:"BloomShield CIC",
};

export default function FemTechPromiseToProofPage(){
  const structuredData={"@context":"https://schema.org","@type":"Article",headline:article.title,description:article.seoDescription,image:[SITE_URL+article.image,SITE_URL+article.socialImage],datePublished:article.datePublished,dateModified:article.dateModified,author:{"@type":"Person",name:"Dr Femi Olaleye"},publisher:{"@type":"Organization",name:"BloomShield CIC",url:SITE_URL},mainEntityOfPage:SITE_URL+article.href,articleSection:article.area,isPartOf:{"@type":"CreativeWorkSeries",name:article.collection},position:3,inLanguage:"en-GB",citation:references.map(ref=>ref.href)};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
    <InsightArticle category={article.area} crossTag="The FemTech Ecosystem · Part 3 of 3" title={article.title} subtitle="2026 Year-End Editorial" articleSlug={article.slug} date={article.publishedAt!} dateIso={article.publishedAtIso!} readTime="4 min read" authors={authors} publisher="BloomShield CIC" standfirst={article.description} image={article.image} imageAlt={article.imageAlt} editorialHeroFirst heroClassName="aspect-[16/9]" heroImageClassName="object-contain object-center" domains={["People","Partnerships","Systems","Innovation","Equity","Impact"]} tags={article.tags} linkedinBeforeContact linkedinDiscussionCard linkedinDiscussionImage={article.socialImage} linkedinDiscussionImageClassName="object-contain" linkedinDiscussionUrl={article.linkedinDiscussionUrl} linkedinDiscussionTitle="Join the discussion on LinkedIn" linkedinDiscussionDescription="What will it take for the FemTech ecosystem to turn innovation into real, measurable health impact?" references={references} referencesHeading="References and source links" previous={{label:"Part 2 — Beyond the App",href:"/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation"}} relatedContent={<section className="insight-article-end-section"><h2>The FemTech Ecosystem: From Innovation to Impact</h2><p>The three-part editorial series is complete.</p><p><Link href="/insights/series-collections/femtech-and-the-missing-prevention-conversation">Read Part 1 — FemTech and the Missing Prevention Conversation</Link></p><p><Link href="/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation">Read Part 2 — Beyond the App</Link></p><p><Link href="/insights/femtech-ecosystem-directory">Explore the free FemTech Ecosystem Directory</Link></p></section>}>
      <p>As 2026 draws to a close, I find myself reflecting on a question that has shaped this series: what would it take for FemTech to change not just the way women engage with healthcare, but the health outcomes they experience?</p>
      <p>In <Link href="/insights/series-collections/femtech-and-the-missing-prevention-conversation">Part 1</Link>, I argued that prevention deserves a more prominent place in the FemTech conversation. In <Link href="/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation">Part 2</Link>, I explored why women must be active participants in the design of the solutions intended to serve them.</p>
      <p>The next challenge is to turn that promise into proof.</p>
      <hr aria-hidden="true" className="mt-[3.25rem] mb-[15px] h-px w-12 border-0 bg-[#0f766e]/30" />
      <h2>Beyond adoption: what actually changes?</h2>
      <p>An app download, a reminder sent or a screening kit delivered may represent progress. But none, by itself, demonstrates that a woman&apos;s health has improved.</p>
      <p>The questions that matter are harder. Did she access screening earlier? Did she receive her result? If an abnormality was identified, did she reach the appropriate clinical service? Were financial, geographical or cultural barriers overcome?</p>
      <p>Cervical cancer illustrates this distinction particularly well. The World Health Organization&apos;s <a href="https://www.who.int/initiatives/cervical-cancer-elimination-initiative/" target="_blank" rel="noopener noreferrer">90–70–90 elimination targets</a><sup><a href="#references" aria-label="Reference 1">[1]</a></sup> connect HPV vaccination, high-performance screening and treatment. The ambition cannot be achieved by improving one part of the pathway while neglecting the others.</p>
      <p>For those of us working in prevention, the journey after screening matters as much as the journey towards it.</p>
      <h2>Innovation must earn the evidence</h2>
      <p>Encouraging examples are emerging. In the United States, the FDA authorised the <a href="https://www.accessdata.fda.gov/cdrh_docs/pdf24/DEN240045.pdf" target="_blank" rel="noopener noreferrer">Teal Wand</a><sup><a href="#references" aria-label="Reference 2">[2]</a></sup>, a prescription device for home collection of vaginal specimens for use with a validated HPV assay.</p>
      <p>In Nigeria, the <a href="https://www.ehainigeria.org/catch-study-project/" target="_blank" rel="noopener noreferrer">CATCH Study</a><sup><a href="#references" aria-label="Reference 3">[3]</a></sup>, led by the Equitable Health Access Initiative with Anne&apos;s Day Ltd and supported by Grand Challenges Canada, is evaluating tampon-based self-collection for HPV testing, including acceptability, diagnostic accuracy and cost-effectiveness.</p>
      <p>These are different stages of innovation: one is a regulatory milestone; the other is research designed to answer important clinical and practical questions.</p>
      <p>The distinction matters. Innovation should be celebrated, but evidence must determine what we claim, where a solution can be used and whether it deserves wider adoption.</p>
      <h2>Funding the whole pathway</h2>
      <p>The growing investment in women&apos;s health is welcome. In August 2025, the <a href="https://www.gatesfoundation.org/about/newsroom/press-releases/2025/08/womens-health-funding-commitment" target="_blank" rel="noopener noreferrer">Gates Foundation announced a US$2.5 billion commitment</a><sup><a href="#references" aria-label="Reference 4">[4]</a></sup> through 2030 for women&apos;s health research and development.</p>
      <p>Yet capital alone is not the answer. We also need financing for validation, community engagement, affordable delivery and integration with existing health services.</p>
      <p><a href="https://unitaid.org/project/access-to-cervical-cancer-prevention-and-treatment/" target="_blank" rel="noopener noreferrer">Unitaid&apos;s cervical cancer programme with the Clinton Health Access Initiative</a><sup><a href="#references" aria-label="Reference 5">[5]</a></sup> offers an instructive example, bringing together HPV testing, access to treatment for precancerous lesions and implementation across resource-constrained settings, including several African countries.</p>
      <p>Venture investors, philanthropic funders, researchers, governments and community organisations have different roles. The opportunity lies in connecting them.</p>
      <p>At BloomShield, this thinking informs our work on community cancer prevention, patient navigation and the development of <Link href="/research-innovation/accept-sims-ai">ACCEPT SIMS AI™</Link>. Our ambition is to help make gaps in the screening-to-care pathway visible and addressable. That ambition must itself be tested against evidence, not taken as proof of impact.</p>
      <h2>My year-end gift: a FemTech Ecosystem Directory</h2>
      <p>Throughout this series, I have encountered a rich but sometimes fragmented landscape of organisations working towards better health for women. Finding the right innovator, funder, research partner or support network should not require starting from scratch.</p>
      <p>So, as my final editorial of 2026, I would like to leave my readers, followers and professional connections with something practical: the <strong>BloomShield FemTech Ecosystem Directory</strong>.</p>
      <p>Our first edition brings together 60 carefully selected organisations and programmes:</p>
      <ul><li>22 innovators and enterprises</li><li>13 venture and impact investors</li><li>11 grant, philanthropic and translational funders</li><li>6 accelerators and innovation networks</li><li>8 research, institutional and implementation organisations</li></ul>
      <p>The directory has a global outlook, with deliberate attention to African innovation, prevention and access. It is a free discovery resource, not an endorsement, funding guarantee or exhaustive list. We intend to keep it growing as the ecosystem evolves.</p>
      <figure className="my-10 overflow-hidden rounded-2xl border border-teal-900/10 bg-white p-4 sm:p-6"><Link href="/insights/femtech-ecosystem-directory" className="block"><Image src="/images/insights/femtech-directory-launch.webp" alt="BloomShield FemTech Ecosystem Directory, inaugural edition December 2026: 60 curated organisations and programmes across five categories" width={1122} height={1402} sizes="(min-width: 768px) 480px, 100vw" className="mx-auto h-auto w-full max-w-[480px] rounded-xl"/></Link><figcaption className="mt-4 text-center text-sm text-slate-600">Inaugural edition · Free public access</figcaption></figure><p><Link href="/insights/femtech-ecosystem-directory" className="font-bold text-teal-700 underline underline-offset-4">Explore the FemTech Ecosystem Directory →</Link></p>
      <h2>Looking towards 2027</h2>
      <p>My hope for the coming year is that we become more ambitious about the outcomes FemTech can deliver, and more disciplined about how we demonstrate them.</p>
      <p>To everyone who has read, challenged, shared and contributed to these conversations: thank you.</p>
      <p>May 2027 bring more meaningful partnerships, stronger evidence and innovations that reach women who have too often been left behind.</p>
      <p><strong>Happy New Year.</strong></p>
      <p><em>Dr Femi Olaleye<br/>Founder &amp; CEO, BloomShield CIC</em></p>
    </InsightArticle>
  </>;
}
