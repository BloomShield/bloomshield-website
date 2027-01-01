export type InsightStatus = "published" | "forthcoming" | "archive-slot";
export type InsightArea = "Series & Collections" | "Local Lens" | "Conversations" | "Evidence & Policy" | "Implementation & Equity" | "Innovation in Practice";

export type InsightAuthor = {
  id: string;
  type: "person" | "organisation";
  name: string;
  credentials?: string;
  affiliation?: string;
  biography: string;
  guest?: boolean;
};

export type InsightRecord = {
  slug: string;
  collection?: string;
  seriesPosition?: number;
  href?: `/insights/${string}`;
  title: string;
  shortTitle?: string;
  area: InsightArea;
  crossTags: string[];
  status: InsightStatus;
  description: string;
  image?: string;
  imageAlt?: string;
  publishedAt?: string;
  publishedAtIso?: string;
  authorIds?: string[];
  tags?: string[];
  ccpeLens?: string[];
  reflectionQuestion?: string;
  linkedinDiscussionUrl?: string;
  engagementContactLabel?: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  socialImage?: string;
  socialImageAlt?: string;
  socialImageWidth?: number;
  socialImageHeight?: number;
  socialImageType?: "image/jpeg" | "image/png" | "image/webp";
  socialTitle?: string;
  socialDescription?: string;
  keywords?: string[];
  datePublished?: string;
  dateModified?: string;
};

export const insightPublisher = {
  name: "BloomShield Insights",
  organisation: "BloomShield Community Interest Company",
} as const;

export const insightAuthors: Record<string, InsightAuthor> = {
  "bloomshield-cic": { id: "bloomshield-cic", type: "organisation", name: "BloomShield CIC", biography: "BloomShield CIC connects evidence, communities and implementation to advance equitable cancer prevention and earlier diagnosis." },
  "femi-olaleye": {
    id: "femi-olaleye",
    type: "person",
    name: "Dr Femi Olaleye",
    credentials: "Global Health Specialist & Cancer Prevention Expert",
    affiliation: "Founder & CEO, BloomShield CIC",
    biography: "Dr Femi Olaleye is a global health specialist and cancer prevention expert, and the founder of BloomShield CIC. His work focuses on equitable cancer prevention, screening access, implementation, community engagement and partnerships that translate evidence into practical improvements in cancer care.",
  },
};

export function getInsightAuthors(record: Pick<InsightRecord, "authorIds">) {
  return (record.authorIds ?? []).map(id => insightAuthors[id]).filter((author): author is InsightAuthor => Boolean(author));
}

export const ccpeDomains = ["People", "Partnerships", "Systems", "Innovation", "Equity", "Impact"] as const;

export const conversationsSeries = {
  title: "Conversations Across the Cancer Care Ecosystem",
  href: "/insights/conversations" as const,
  description: "Conversations Across the Cancer Care Ecosystem examines organisations, leaders and innovations shaping the future of equitable cancer care — exploring not only what they are building, but what it takes for good ideas to work in real health systems.",
  image: "/images/insights/conversations-saratani-ai.png" as const,
  overviewImage: "/images/insights/from-diagnostics-to-access-card-artwork.png" as const,
  imageAlt: "BloomShield Conversations: From Diagnostics to Access, featuring Olusola ‘Shola’ Ogunbowale and Dr Femi Olaleye.",
  seoTitle: "Conversations Across the Cancer Care Ecosystem",
  seoDescription: "BloomShield Insights conversations with leaders and innovators shaping equitable cancer prevention, screening and care across health systems.",
  canonicalUrl: "/insights/conversations",
  socialImage: "/images/insights/conversations-saratani-ai.png",
  socialImageAlt: "BloomShield Insights conversation with Dr Sang’udi Sang’udi of SarataniAI about equitable cervical cancer screening.",
  socialImageWidth: 1672,
  socialImageHeight: 941,
  keywords: ["equitable cancer care", "cancer screening innovation", "health systems", "cancer care partnerships", "SarataniAI"],
};

export const localLensSeries = {
  title: "BloomShield Local Lens",
  href: "/insights/local-lens" as const,
  description: "A recurring BloomShield Insights series examining local cancer data, the inequalities beneath the averages, and the community and system responses that can make prevention and early diagnosis more equitable.",
  image: "/images/insights/local-lens-medway-card.png" as const,
  imageAlt: "BloomShield Local Lens Medway and Kent edition: cancer screening statistics for breast, bowel and cervical screening alongside a Medway and Kent map and local community scene.",
  seoTitle: "BloomShield Local Lens | Local Cancer Data and Health Equity",
  seoDescription: "BloomShield Local Lens connects local cancer data, inequality gaps, community voices and practical action through editions on cancer screening in Medway and Kent, Liverpool, Devon, Cornwall and the Isles of Scilly, West London, Greater Manchester, and Havering, East London.",
  canonicalUrl: "/insights/local-lens",
  socialImage: "/images/insights/local-lens-medway-card.png",
  socialImageAlt: "BloomShield Local Lens Medway and Kent edition exploring what local cancer screening data tells us.",
  socialImageWidth: 1672,
  socialImageHeight: 941,
  keywords: ["BloomShield Local Lens", "local cancer data", "cancer screening inequalities", "Medway", "Kent", "Liverpool", "health equity", "community health"],
};

export const partnershipPlaybook = {
  title: "The Partnership Playbook for Equitable Cancer Care",
  description: "The foundational BloomShield Insights archive: an eight-part series and a final handover essay on building partnerships capable of advancing equitable cancer care.",
  slots: [
    ...Array.from({ length: 8 }, (_, index) => ({ label: `Part ${index + 1}`, status: "Archive slot" })),
    { label: "Why I wrote the series", status: "Handover essay" },
  ],
};

export const insights: InsightRecord[] = [
  {
    "slug": "from-promise-to-proof-femtech-real-health-impact",
    "linkedinDiscussionUrl": "https://www.linkedin.com/pulse/femtech-from-promise-proof-dr-femi-olaleye-mb-chb-mba-shqce",
    "href": "/insights/series-collections/from-promise-to-proof-femtech-real-health-impact",
    "title": "From Promise to Proof: What Will It Take for FemTech to Deliver Real Health Impact?",
    "area": "Series & Collections",
    "collection": "The FemTech Ecosystem: From Innovation to Impact",
    "seriesPosition": 3,
    "crossTags": [
      "Women's Health",
      "Prevention",
      "Clinical Evidence",
      "Digital Health",
      "Partnerships"
    ],
    "status": "published",
    "description": "Dr Femi Olaleye concludes the FemTech editorial trilogy with a call for evidence, prevention and health-system integration — and a free ecosystem directory of 60 organisations and programmes.",
    "image": "/images/insights/femtech-part3-hero.webp",
    "imageAlt": "Illustrative editorial image of a woman and a female clinician discussing preventive healthcare in a clinic.",
    "publishedAt": "22 December 2026",
    "publishedAtIso": "2026-12-22",
    "authorIds": [
      "femi-olaleye"
    ],
    "tags": [
      "FemTech",
      "Women's Health",
      "Cancer Prevention",
      "Clinical Evidence",
      "Health Equity",
      "African Healthcare",
      "FemTech Ecosystem Directory"
    ],
    "seoTitle": "From Promise to Proof: What Will It Take for FemTech to Deliver Real Health Impact? | BloomShield Insights",
    "seoDescription": "Dr Femi Olaleye concludes the FemTech editorial trilogy with a call for evidence, prevention and health-system integration — and a free ecosystem directory of 60 organisations and programmes.",
    "canonicalUrl": "/insights/series-collections/from-promise-to-proof-femtech-real-health-impact",
    "socialImage": "/images/insights/femtech-part3-square.webp",
    "socialImageAlt": "BloomShield Insights: From Promise to Proof, FemTech & Real Health Impact, Part 3 of 3, 2026 Year-End Editorial.",
    "socialImageWidth": 1254,
    "socialImageHeight": 1254,
    "socialImageType": "image/webp",
    "datePublished": "2026-12-22",
    "dateModified": "2026-12-22"
  },
  {
    slug: "beyond-the-app-putting-women-at-the-centre-of-femtech-innovation",
    linkedinDiscussionUrl: "https://lnkd.in/p/e2qEmGPB",
    href: "/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation",
    title: "Beyond the App: Putting Women at the Centre of FemTech Innovation",
    area: "Series & Collections",
    collection: "The FemTech Ecosystem: From Innovation to Impact",
    seriesPosition: 2,
    crossTags: ["Women's Health", "User-Centred Innovation", "Co-Creation", "Digital Health"],
    status: "published",
    description: "Drawing on a decade delivering cancer screening to over 100,000 women in Nigeria, Dr Femi Olaleye makes the case for FemTech designed with women, not just for women.",
    image: "/images/insights/femtech-part2-hero.webp",
    imageAlt: "Beyond the App: three women co-creating digital healthcare with the ACCEPT SIMS AI emblem, BloomShield Insights Part 2 of 3.",
    publishedAt: "16 December 2026",
    publishedAtIso: "2026-12-16",
    authorIds: ["femi-olaleye"],
    tags: ["FemTech", "Women's Health", "Human-Centred Design", "Co-Creation", "Cancer Prevention", "African Healthcare", "Digital Innovation"],
    seoTitle: "Beyond the App: Putting Women at the Centre of FemTech Innovation | BloomShield Insights",
    seoDescription: "Part 2 of the FemTech Ecosystem: Dr Femi Olaleye draws on screening experience with over 100,000 women to argue for women-centred digital health innovation.",
    canonicalUrl: "/insights/series-collections/beyond-the-app-putting-women-at-the-centre-of-femtech-innovation",
    socialImage: "/images/insights/femtech-part2-square.webp",
    socialImageAlt: "Beyond the App: Designed with women, not just for women. ACCEPT SIMS AI, BloomShield Insights FemTech Part 2 of 3.",
    socialImageWidth: 1254,
    socialImageHeight: 1254,
    socialImageType: "image/webp",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16"
  },

  {
    slug: "femtech-and-the-missing-prevention-conversation",
    linkedinDiscussionUrl: "https://lnkd.in/p/emUaUvg6",
    href: "/insights/series-collections/femtech-and-the-missing-prevention-conversation",
    title: "FemTech and the Missing Prevention Conversation",
    area: "Series & Collections",
    collection: "The FemTech Ecosystem: From Innovation to Impact",
    seriesPosition: 1,
    crossTags: ["Women's Health", "Prevention", "Digital Health", "Implementation Science"],
    status: "published",
    description: "Women's health innovation is advancing. But prevention, early detection, screening navigation and equitable access need a more central place in the FemTech conversation.",
    image: "/images/insights/femtech-part1-hero.jpg",
    imageAlt: "BloomShield Insights FemTech Part 1 editorial hero contrasting the challenges of a cervical screening invitation with the possibilities of accessible information and navigation support.",
    publishedAt: "11 December 2026",
    publishedAtIso: "2026-12-11",
    authorIds: ["bloomshield-cic"],
    tags: ["FemTech", "Women's Health", "Cervical Cancer Prevention", "Screening Equity", "Digital Health", "Implementation Science"],
    seoTitle: "FemTech and the Missing Prevention Conversation | BloomShield Insights",
    seoDescription: "Part 1 of the FemTech Ecosystem: why prevention, early detection, screening navigation and equitable access should be central to women's health innovation.",
    canonicalUrl: "/insights/series-collections/femtech-and-the-missing-prevention-conversation",
    socialImage: "/images/insights/femtech-part1-square.png",
    socialImageAlt: "FemTech and the Missing Prevention Conversation, Part 1 of 3 — BloomShield Insights.",
    socialImageWidth: 1200,
    socialImageHeight: 1200,
    socialImageType: "image/png",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11"
  },

  {
    slug: "from-insight-to-innovation-what-comes-next",
    linkedinDiscussionUrl: "https://www.linkedin.com/pulse/from-insight-innovation-what-comes-next-bloomshield-bloomshield-cic-gopwe",
    href: "/insights/innovation-in-practice/from-insight-to-innovation-what-comes-next",
    title: "From Insight to Innovation: What Comes Next for BloomShield",
    area: "Innovation in Practice",
    crossTags: ["Editorial Outlook", "Cancer Equity", "Implementation Science", "Digital Health"],
    status: "published",
    description: "As 2026 draws to a close, National Lottery funding is helping BloomShield move from examining cancer inequalities towards community implementation, responsible innovation and practical learning.",
    image: "/images/insights/from-insight-to-innovation-hero.png",
    imageAlt: "From Insight to Innovation BloomShield CIC editorial hero, featuring the four innovation icons and the evidence-to-implementation theme.",
    publishedAt: "9 December 2026",
    publishedAtIso: "2026-12-09",
    authorIds: ["bloomshield-cic"],
    tags: ["BloomShield Insights", "Editorial Outlook", "National Lottery Community Fund", "ScreenSmart Communities Kent", "Cancer Equity", "FemTech", "Implementation Science"],
    seoTitle: "From Insight to Innovation: What Comes Next for BloomShield | BloomShield Insights",
    seoDescription: "National Lottery funding helps catalyse BloomShield's move from cancer inequality analysis to community delivery, digital innovation and a new editorial chapter for 2027.",
    canonicalUrl: "/insights/innovation-in-practice/from-insight-to-innovation-what-comes-next",
    socialImage: "/images/insights/from-insight-to-innovation-square.png",
    socialImageAlt: "BloomShield CIC From Insight to Innovation social graphic featuring four named innovation applications.",
    socialImageWidth: 1254,
    socialImageHeight: 1254,
    socialImageType: "image/png",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09"
  },

{
  "slug": "islington-cancer-screening-gap",
  "linkedinDiscussionUrl": "https://www.linkedin.com/pulse/local-lens-010-london-islington-case-study-dr-femi-olaleye-mb-chb-mba-8r0he",
  "href": "/insights/local-lens/islington-cancer-screening-gap",
  "title": "Islington: When World-Class Healthcare Is Nearby, Why Does Screening Still Fall Short?",
  "area": "Local Lens",
  "crossTags": ["Early Diagnosis & Prevention", "Screening Equity"],
  "status": "published",
  "description": "In one of London’s best-connected boroughs, proximity to world-class healthcare does not automatically translate into equitable cancer screening participation.",
  "image": "/images/insights/local-lens-ll010-islington-hero.png",
  "imageAlt": "BloomShield Local Lens LL010 Islington editorial graphic showing diverse residents near Islington Town Hall and asking why screening still falls short despite world-class healthcare nearby.",
  "publishedAt": "23 November 2026",
  "publishedAtIso": "2026-11-23",
  "authorIds": ["femi-olaleye"],
  "tags": ["Islington", "London", "Cancer Screening", "Health Inequalities", "Early Diagnosis", "ScreenConnect Digital", "360-degree pathway visibility"],
  "seoTitle": "Islington Cancer Screening Gap | BloomShield Local Lens LL010",
  "seoDescription": "Islington remains below England averages for breast, bowel and cervical screening. BloomShield Local Lens examines proximity, participation and 360-degree pathway visibility.",
  "canonicalUrl": "/insights/local-lens/islington-cancer-screening-gap",
  "socialImage": "/images/insights/local-lens-ll010-islington-social.png",
  "socialImageAlt": "BloomShield Local Lens LL010 Islington graphic featuring local residents, Islington Town Hall and the question of why screening still falls short despite nearby world-class healthcare.",
  "socialImageWidth": 1723,
  "socialImageHeight": 913,
  "socialImageType": "image/png",
  "datePublished": "2026-11-23",
  "dateModified": "2026-11-23"
},
{
  "slug": "lung-cancer-awareness-month-part-4-from-screening-to-pathway",
  "linkedinDiscussionUrl": "https://www.linkedin.com/feed/update/urn:li:share:7530281593547083777?actorCompanyId=136127344&openCollaboratorList=false",
  "href": "/insights/series-collections/lung-cancer-awareness-month-part-4-from-screening-to-pathway",
  "title": "From Screening to Pathway: What Happens Next Matters Too",
  "area": "Series & Collections",
  "collection": "Lung Cancer Awareness Month 2026",
  "seriesPosition": 4,
  "crossTags": [
    "Lung Cancer",
    "Earlier Diagnosis",
    "Cancer Pathway"
  ],
  "status": "published",
  "description": "Screening is not the endpoint. What happens next matters too.",
  "image": "/images/insights/lung-cancer-awareness-month-part-4-from-screening-to-pathway-hero.jpg",
  "imageAlt": "BloomShield Lung Cancer Awareness Month Part 4 graphic showing a person moving from low-dose CT screening through results, next steps and support.",
  "publishedAt": "22 November 2026",
  "publishedAtIso": "2026-11-22",
  "authorIds": [
    "bloomshield-cic"
  ],
  "tags": [
    "Lung Cancer",
    "Screening",
    "Cancer Pathway",
    "Earlier Diagnosis",
    "ScreenConnect Digital"
  ],
  "seoTitle": "From Screening to Pathway: What Happens Next Matters Too | BloomShield",
  "seoDescription": "The final Lung Cancer Awareness Month instalment follows the journey beyond screening and introduces BloomShield’s ScreenConnect Digital research demonstrator.",
  "canonicalUrl": "/insights/series-collections/lung-cancer-awareness-month-part-4-from-screening-to-pathway",
  "socialImage": "/images/insights/lung-cancer-awareness-month-part-4-from-screening-to-pathway-hero.jpg",
  "socialImageAlt": "BloomShield Lung Cancer Awareness Month Part 4 graphic showing screening, results, next steps and support across the lung cancer pathway.",
  "socialImageWidth": 1672,
  "socialImageHeight": 941,
  "socialImageType": "image/jpeg",
  "datePublished": "2026-11-22",
  "dateModified": "2026-11-22"
},
{
  "slug": "south-yorkshire-cancer-screening-gap",
  "linkedinDiscussionUrl": "https://lnkd.in/p/dB_9mf_U",
  "href": "/insights/local-lens/south-yorkshire-cancer-screening-gap",
  "title": "South Yorkshire's Cancer Screening Gap: The Last Mile Between Invitation and Action",
  "area": "Local Lens",
  "crossTags": [
    "Early Diagnosis & Prevention"
  ],
  "status": "published",
  "description": "Cancer screening saves lives, but an invitation is not the same as participation.",
  "image": "/images/insights/local-lens-ll09-south-yorkshire-card.png",
  "imageAlt": "BloomShield Local Lens graphic highlighting South Yorkshire and Bassetlaw screening inequalities, including lower bowel screening uptake among younger adults and more deprived communities.",
  "publishedAt": "17 November 2026",
  "publishedAtIso": "2026-11-17",
  "authorIds": [
    "bloomshield-cic"
  ],
  "tags": [
    "South Yorkshire & Bassetlaw",
    "Dinnington",
    "Cancer Screening",
    "Early Diagnosis & Prevention"
  ],
  "seoTitle": "South Yorkshire’s Cancer Screening Gap | BloomShield Local Lens",
  "seoDescription": "South Yorkshire and Bassetlaw show substantial differences in bowel screening participation by age and deprivation. BloomShield Local Lens examines the last mile between invitation and action.",
  "canonicalUrl": "/insights/local-lens/south-yorkshire-cancer-screening-gap",
  "socialImage": "/images/insights/local-lens-ll09-south-yorkshire-card.png",
  "socialImageAlt": "BloomShield Local Lens graphic highlighting South Yorkshire and Bassetlaw screening inequalities, including lower bowel screening uptake among younger adults and more deprived communities.",
  "socialImageWidth": 1491,
  "socialImageHeight": 1055,
  "socialImageType": "image/png",
  "datePublished": "2026-11-17",
  "dateModified": "2026-11-17"
},
  {
    "slug": "diagnosed-how-long-until-cancer-treatment-begins",
    "href": "/insights/evidence-policy/diagnosed-how-long-until-cancer-treatment-begins",
    "title": "Diagnosed — How Long Until Cancer Treatment Begins?",
    "area": "Evidence & Policy",
    "collection": "Cancer Diagnosis and Treatment in England",
    "seriesPosition": 2,
    "crossTags": [
      "Cancer Waiting Times"
    ],
    "status": "published",
    "description": "England is diagnosing more cancer earlier. But earlier diagnosis only delivers its full value if patients can move into treatment quickly enough.",
    "image": "/images/insights/england-cancer-treatment-waiting-gap-card.png",
    "imageAlt": "BloomShield Insights graphic showing September results of 76.2% for 28 days, 91.5% for 31 days and 70.7% for 62 days, and the 56.2% quarterly diagnosis result.",
    "publishedAt": "14 November 2026",
    "publishedAtIso": "2026-11-14",
    "datePublished": "2026-11-14",
    "authorIds": [
      "femi-olaleye"
    ],
    "tags": [
      "Early Diagnosis",
      "Cancer Waiting Times",
      "Cancer Treatment"
    ],
    "canonicalUrl": "/insights/evidence-policy/diagnosed-how-long-until-cancer-treatment-begins",
    "seoTitle": "Diagnosed — How Long Until Cancer Treatment Begins? | BloomShield Insights",
    "seoDescription": "England is diagnosing more cancer earlier, but are patients moving into treatment quickly enough? BloomShield examines the latest NHS England 28-day, 31-day and 62-day cancer waiting-time results.",
    "socialImage": "/images/insights/england-cancer-treatment-waiting-gap-card.png",
    "socialImageAlt": "BloomShield Insights graphic showing September results of 76.2% for 28 days, 91.5% for 31 days and 70.7% for 62 days, and the 56.2% quarterly diagnosis result.",
    "socialImageWidth": 1254,
    "socialImageHeight": 1254,
    "socialImageType": "image/png"
  },
{
  "slug": "lung-cancer-awareness-month-part-3-invitation-participation",
  "linkedinDiscussionUrl": "https://lnkd.in/p/ei5m48mN",
  "href": "/insights/series-collections/lung-cancer-awareness-month-part-3-invitation-participation",
  "title": "Lung cancer screening: invitation is not the same as participation",
  "area": "Series & Collections",
  "collection": "Lung Cancer Awareness Month 2026",
  "seriesPosition": 3,
  "crossTags": [
    "Lung Cancer",
    "Earlier Diagnosis"
  ],
  "status": "published",
  "description": "After the invitation arrives, what happens next?",
  "image": "/images/insights/lung-cancer-awareness-month-part-3-invitation-participation-hero.png",
  "imageAlt": "BloomShield Lung Cancer Awareness Month Part 3 graphic showing mature adults discussing a lung health check invitation with a healthcare professional, highlighting the steps from understanding an invitation to completing follow-up.",
  "publishedAt": "18 November 2026",
  "publishedAtIso": "2026-11-18",
  "authorIds": [
    "bloomshield-cic"
  ],
  "tags": [
    "Lung Cancer",
    "Screening",
    "Earlier Diagnosis"
  ],
  "seoTitle": "Lung Cancer Screening: Invitation ≠ Participation | BloomShield",
  "seoDescription": "An invitation to lung cancer screening does not automatically become participation. BloomShield examines the barriers between eligibility, invitation, Lung Health Checks and screening.",
  "canonicalUrl": "/insights/series-collections/lung-cancer-awareness-month-part-3-invitation-participation",
  "socialImage": "/images/insights/lung-cancer-awareness-month-part-3-invitation-participation-hero.png",
  "socialImageAlt": "BloomShield Lung Cancer Awareness Month Part 3 graphic showing mature adults discussing a lung health check invitation with a healthcare professional, highlighting the steps from understanding an invitation to completing follow-up.",
  "socialImageWidth": 1672,
  "socialImageHeight": 941,
  "socialImageType": "image/png",
  "datePublished": "2026-11-18",
  "dateModified": "2026-11-18"
},
{
  "slug": "lung-cancer-awareness-month-part-2-screening",
  "href": "/insights/series-collections/lung-cancer-awareness-month-part-2-screening",
  "title": "Lung screening: what is the test — and who is eligible?",
  "area": "Series & Collections",
  "collection": "Lung Cancer Awareness Month 2026",
  "seriesPosition": 2,
  "crossTags": [
    "Lung Cancer",
    "Earlier Diagnosis"
  ],
  "status": "published",
  "description": "Lung cancer screening in England is targeted at people who are at higher risk — particularly because lung cancer can develop before symptoms appear.",
  "image": "/images/campaigns/lung-cancer-awareness-november-2026-part-2.png",
  "imageAlt": "BloomShield Lung Cancer Awareness Month, Part 2 of 4. Two adults beside a scene showing a CT scanner and a healthcare professional.",
  "publishedAt": "13 November 2026",
  "publishedAtIso": "2026-11-13",
  "authorIds": [
    "bloomshield-cic"
  ],
  "tags": [
    "Lung Cancer",
    "Screening",
    "Earlier Diagnosis"
  ],
  "linkedinDiscussionUrl": "https://www.linkedin.com/feed/update/urn:li:share:7526856307870470144?actorCompanyId=136127344&openCollaboratorList=false",
  "seoTitle": "Lung Cancer Screening: Who Is Eligible and What Test Is Used? | BloomShield",
  "seoDescription": "Who is eligible for NHS lung cancer screening in England, and what test is used? BloomShield explains the lung health check and low-dose CT pathway.",
  "canonicalUrl": "/insights/series-collections/lung-cancer-awareness-month-part-2-screening",
  "socialImage": "/images/campaigns/lung-cancer-awareness-november-2026-part-2.png",
  "socialImageAlt": "BloomShield Lung Cancer Awareness Month, Part 2 of 4. Two adults beside a scene showing a CT scanner and a healthcare professional.",
  "socialImageWidth": 1254,
  "socialImageHeight": 1254,
  "socialImageType": "image/png",
  "datePublished": "2026-11-13",
  "dateModified": "2026-11-13"
},
  {
    "slug": "kirklees-mobile-cervical-screening",
    "href": "/insights/local-lens/kirklees-mobile-cervical-screening",
    "title": "When Screening Moves Closer to Communities",
    "shortTitle": "What Kirklees’ mobile cervical screening approach tells us about accessibility, trust and adapting services around people.",
    "area": "Local Lens",
    "crossTags": [
      "Kirklees",
      "Cervical Screening",
      "Screening Access"
    ],
    "status": "published",
    "description": "Kirklees brought cervical screening into community settings through a mobile drop-in service. BloomShield Local Lens examines what service adaptation can mean for access and participation.",
    "image": "/images/insights/local-lens-kirklees-card.png",
    "imageAlt": "BloomShield Local Lens LL08: When screening moves closer to communities in Kirklees.",
    "publishedAt": "10 November 2026",
    "publishedAtIso": "2026-11-10",
    "authorIds": [
      "bloomshield-cic"
    ],
    "tags": [
      "Kirklees",
      "Cervical screening",
      "Community delivery",
      "Screening access"
    ],
    "canonicalUrl": "/insights/local-lens/kirklees-mobile-cervical-screening",
    "socialImage": "/images/insights/local-lens-kirklees-card.png",
    "socialImageAlt": "BloomShield Local Lens LL08: When screening moves closer to communities in Kirklees.",
    "socialImageWidth": 1254,
    "socialImageHeight": 1254,
    "socialImageType": "image/png"
  },
  {
    slug: "england-diagnosing-more-cancer-are-we-catching-it-earlier",
    href: "/insights/evidence-policy/england-diagnosing-more-cancer-are-we-catching-it-earlier",
    title: "England Is Diagnosing More Cancer. Are We Catching It Earlier?",
    area: "Evidence & Policy",
    collection: "Cancer Diagnosis and Treatment in England",
    seriesPosition: 1,
    crossTags: ["Early Diagnosis"],
    status: "published",
    description: "New NHS data record 373,574 cancer diagnoses in England in 2024. BloomShield examines reported progress in earlier diagnosis, with 56.7% of first new cancers diagnosed at stages 1–2.",
    image: "/images/insights/england-cancer-diagnosis-square.png",
    imageAlt: "BloomShield Insights Part 1 artwork showing an illustrative clinical team and England’s 2024 cancer diagnosis figures.",
    publishedAt: "5 November 2026",
    publishedAtIso: "2026-11-05",
    authorIds: ["femi-olaleye"],
    tags: ["Early Diagnosis","Cancer Screening","Health Equity"],
    linkedinDiscussionUrl: "https://www.linkedin.com/pulse/england-diagnosing-more-cancer-we-catching-earlier-dr-femi-si7ve",
    seoTitle: "England Is Diagnosing More Cancer. Are We Catching It Earlier? | BloomShield",
    seoDescription: "New NHS data record 373,574 cancer diagnoses in England in 2024. BloomShield examines reported progress in earlier diagnosis, with 56.7% of first new cancers diagnosed at stages 1–2.",
    canonicalUrl: "/insights/evidence-policy/england-diagnosing-more-cancer-are-we-catching-it-earlier",
    socialImage: "/images/insights/england-cancer-diagnosis-square.png",
    socialImageAlt: "BloomShield Insights Part 1 artwork showing an illustrative clinical team and England’s 2024 cancer diagnosis figures.",
    socialImageWidth: 1254,
    socialImageHeight: 1254,
    datePublished: "2026-11-05",
  },
{
  "slug": "bedford",
  "href": "/insights/local-lens/bedford",
  "title": "What Happens When Cervical Screening Adapts to the People It Serves?",
  "shortTitle": "Local Lens 007 — Bedford",
  "area": "Local Lens",
  "crossTags": [
    "Cervical Screening",
    "Primary Care"
  ],
  "status": "published",
  "description": "At one Bedford GP practice, cervical screening uptake rose following a programme of service improvements. The results raise a wider question: should screening services adapt more deliberately to the people they are trying to reach?",
  "image": "/images/insights/local-lens-bedford-card.png",
  "imageAlt": "Bedford, Cauldwell Medical Centre: reported cervical screening uptake, June 2022–March 2023; ages 25–49: 54% to 69%; ages 50–64: 62% to 72%. Source: Santos et al., BMJ Open Quality, 2025. People shown are illustrative.",
  "publishedAt": "3 November 2026",
  "publishedAtIso": "2026-11-03",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Local Lens",
    "Bedford",
    "Cervical Screening",
    "Implementation research"
  ],
  "ccpeLens": [
    "Understand",
    "Validate",
    "Implement",
    "Evaluate",
    "Scale"
  ],
  "engagementContactLabel": "Research and implementation collaboration",
  "seoTitle": "Local Lens: Bedford — Cervical Screening and Service Adaptation | BloomShield",
  "seoDescription": "At a Bedford GP practice, cervical screening uptake rose across two age groups following quality-improvement interventions. BloomShield examines the evidence and implementation questions.",
  "canonicalUrl": "/insights/local-lens/bedford",
  "socialImage": "/images/insights/local-lens-bedford-card.png",
  "socialImageAlt": "Bedford, Cauldwell Medical Centre: reported cervical screening uptake, June 2022–March 2023; ages 25–49: 54% to 69%; ages 50–64: 62% to 72%. Source: Santos et al., BMJ Open Quality, 2025. People shown are illustrative.",
  "socialImageWidth": 1199,
  "socialImageHeight": 1312,
  "socialImageType": "image/png",
  "datePublished": "2026-11-03",
  "dateModified": "2026-11-03"
},
{
  "slug": "know-the-signs-act-early",
  "href": "/insights/series-collections/know-the-signs-act-early",
  "title": "Lung Cancer Awareness Month: Know the Signs. Act Early.",
  "area": "Series & Collections",
  "collection": "Lung Cancer Awareness Month 2026",
  "seriesPosition": 1,
  "crossTags": [
    "Lung Cancer",
    "Earlier Diagnosis"
  ],
  "status": "published",
  "description": "Recognising symptoms matters. Acting on them matters too. But knowing when and how to seek help is just as important.",
  "image": "/images/campaigns/lung-cancer-awareness-november-2026-portrait.jpg",
  "imageAlt": "BloomShield Lung Cancer Awareness Month: Know the signs. Act early. Protect your lungs. Symptom checklist and advice to speak to your GP.",
  "publishedAt": "1 November 2026",
  "publishedAtIso": "2026-11-01",
  "authorIds": [
    "bloomshield-cic"
  ],
  "tags": [
    "Lung Cancer",
    "Symptoms",
    "Earlier Diagnosis"
  ],
  "seoTitle": "Know the Signs. Act Early. | BloomShield",
  "seoDescription": "Recognise possible lung cancer symptoms, learn when to seek medical advice, and explore BloomShield's November Lung Cancer Awareness Month campaign.",
  "canonicalUrl": "/insights/series-collections/know-the-signs-act-early",
  "socialImage": "/images/campaigns/lung-cancer-awareness-november-2026-landscape.jpg",
  "socialImageAlt": "BloomShield November Lung Cancer Awareness Month: Know the signs. Act early. Protect your lungs.",
  "socialImageWidth": 1536,
  "socialImageHeight": 658,
  "socialImageType": "image/jpeg",
  "datePublished": "2026-11-01",
  "dateModified": "2026-11-01"
},
{
  "slug": "screenconnect-digital-research-demonstrator",
  "href": "/insights/innovation-in-practice/screenconnect-digital-research-demonstrator",
  "title": "ScreenConnect Digital™: From Concept to Working Research Demonstrator",
  "area": "Innovation in Practice",
  "crossTags": [
    "Research & Innovation"
  ],
  "status": "published",
  "description": "Introducing ScreenConnect Digital™, BloomShield's working synthetic-data research demonstrator exploring 360° cancer screening journeys, pathway continuity, barriers, interventions and outcomes.",
  "image": "/images/insights/screenconnect-digital-unveiling-card.png",
  "imageAlt": "Unveiling ScreenConnect Digital™: The 360° Cancer Screening Journey.",
  "publishedAt": "1 November 2026",
  "publishedAtIso": "2026-11-01",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Research & Innovation",
    "ScreenConnect Digital™",
    "Synthetic data",
    "Screening pathways",
    "Implementation research"
  ],
  "canonicalUrl": "/insights/innovation-in-practice/screenconnect-digital-research-demonstrator",
  "socialImage": "/images/insights/screenconnect-digital-unveiling-card.png",
  "socialImageAlt": "Unveiling ScreenConnect Digital™: The 360° Cancer Screening Journey.",
  "socialImageWidth": 1448,
  "socialImageHeight": 1086,
  "socialImageType": "image/png",
  "seoDescription": "Introducing ScreenConnect Digital™, BloomShield's working synthetic-data research demonstrator exploring 360° cancer screening journeys, pathway continuity, barriers, interventions and outcomes.",
  "datePublished": "2026-11-01",
  "dateModified": "2026-11-01"
},
{
  "slug": "havering-east-london",
  "href": "/insights/local-lens/havering-east-london",
  "title": "Local Lens: Havering, East London",
  "shortTitle": "What happens when we stop waiting for non-responders?",
  "area": "Local Lens",
  "crossTags": [
    "Cancer Screening",
    "Health Inequalities",
    "Primary Care"
  ],
  "status": "published",
  "description": "In Havering, a GP-led bowel screening initiative reported an extraordinary increase in participation. But its most important lesson may be how primary care used information it already held to identify people who had not completed screening — and reach them differently.",
  "image": "/images/insights/local-lens-havering-card.png",
  "imageAlt": "BloomShield Local Lens LL-006: Havering, East London, community members and an illustrative NHS bowel screening FIT kit; reported Havering North PCN uptake from 65.5% in November 2021 to 96.6% in December 2021.",
  "publishedAt": "27 October 2026",
  "publishedAtIso": "2026-10-27",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Local Lens",
    "Havering",
    "East London",
    "Bowel Screening",
    "Health Inequalities",
    "Primary Care"
  ],
  "ccpeLens": [
    "Understand",
    "Validate",
    "Implement",
    "Evaluate"
  ],
  "engagementContactLabel": "Share local insight",
  "seoTitle": "Local Lens: Havering, East London",
  "seoDescription": "BloomShield Local Lens examines how Havering North PCN identified bowel-screening non-responders, tailored community outreach and reported a rise in screening participation from 65.5% to 96.6% during 2021.",
  "canonicalUrl": "/insights/local-lens/havering-east-london",
  "socialImage": "/images/insights/local-lens-havering-hero.png",
  "socialImageAlt": "BloomShield Local Lens Edition 06: Havering, East London — historical Havering North PCN bowel screening participation, November–December 2021.",
  "socialImageWidth": 1672,
  "socialImageHeight": 941,
  "socialImageType": "image/png",
  "keywords": [
    "Local Lens",
    "Havering North PCN",
    "Bowel Screening",
    "Non-responders",
    "Health Inequalities"
  ],
  "datePublished": "2026-10-27",
  "dateModified": "2026-10-27"
},
{
  "slug": "from-gaps-to-the-360-journey",
  "href": "/insights/series-collections/from-gaps-to-the-360-journey",
  "title": "From Gaps to the 360° Journey",
  "area": "Series & Collections",
  "collection": "Breast Cancer Awareness Month",
  "seriesPosition": 3,
  "crossTags": [
    "Breast Screening",
    "Health Inequalities"
  ],
  "status": "published",
  "description": "From identifying inequalities to understanding what happens next.",
  "image": "/images/insights/breast-cancer-awareness-part-3-360-journey-square.png",
  "imageAlt": "BloomShield Part 3: From gaps to the 360° journey, community screening conversations, ScreenConnect Digital dashboard and the full screening pathway.",
  "publishedAt": "24 October 2026",
  "publishedAtIso": "2026-10-24",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Breast Cancer Awareness Month",
    "Breast Screening",
    "Health Inequalities",
    "Local Lens",
    "ScreenConnect Digital"
  ],
  "canonicalUrl": "/insights/series-collections/from-gaps-to-the-360-journey",
  "socialImage": "/images/insights/breast-cancer-awareness-part-3-360-journey-hero.png",
  "socialImageAlt": "From gaps to the 360° journey — Breast Cancer Awareness Month, Part 3 of 3.",
  "socialImageWidth": 1672,
  "socialImageHeight": 941,
  "socialImageType": "image/png",
  "seoDescription": "The final part of BloomShield’s Breast Cancer Awareness Month series explores the 360° cancer screening journey and introduces ScreenConnect™ Digital as a research demonstrator for understanding what happens inside the screening gap.",
  "datePublished": "2026-10-24",
  "dateModified": "2026-10-24"
},
{
  "slug": "greater-manchester",
  "linkedinDiscussionUrl": "https://lnkd.in/p/ec3UaHcY",
  "href": "/insights/local-lens/greater-manchester",
  "title": "Local Lens: Greater Manchester",
  "shortTitle": "What happens when the screening pathway adapts to the person?",
  "area": "Local Lens",
  "crossTags": [
    "Cancer Screening",
    "Health Inequalities",
    "Early Diagnosis"
  ],
  "status": "published",
  "description": "Greater Manchester is showing that screening inequalities are not fixed — and that targeted, personalised support can change participation and pathway outcomes.",
  "image": "/images/insights/local-lens-greater-manchester-hero.png",
  "imageAlt": "BloomShield Local Lens LL-005: Greater Manchester, community screening support and selected breast, bowel and lung screening programme outcomes.",
  "publishedAt": "18 October 2026",
  "publishedAtIso": "2026-10-18",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Local Lens",
    "Greater Manchester",
    "Cancer Screening",
    "Health Inequalities",
    "Early Diagnosis"
  ],
  "ccpeLens": [
    "Understand",
    "Validate",
    "Implement",
    "Evaluate"
  ],
  "engagementContactLabel": "Share local insight",
  "seoTitle": "Local Lens: Greater Manchester",
  "seoDescription": "BloomShield Local Lens examines how Greater Manchester is using targeted screening, community support and pathway adaptation to reduce cancer inequalities — and what happens when the pathway adapts to the person.",
  "canonicalUrl": "/insights/local-lens/greater-manchester",
  "socialImage": "/images/insights/local-lens-greater-manchester-card.png",
  "socialImageAlt": "BloomShield Local Lens LL-005: Greater Manchester — what happens when the screening pathway adapts to the person?",
  "socialImageWidth": 1672,
  "socialImageHeight": 941,
  "socialImageType": "image/png",
  "keywords": [
    "Local Lens",
    "Greater Manchester",
    "Cancer Screening",
    "Health Inequalities",
    "Pathway Adaptation"
  ],
  "datePublished": "2026-10-18",
  "dateModified": "2026-10-18"
},
{
  "slug": "west-london",
  "linkedinDiscussionUrl": "https://lnkd.in/p/eUEwNyhr",
  "href": "/insights/local-lens/west-london",
  "title": "Local Lens: West London",
  "shortTitle": "World-class cancer services are near you — why do women still miss out?",
  "area": "Local Lens",
  "crossTags": [
    "Cancer Screening",
    "Health Inequalities",
    "Early Diagnosis"
  ],
  "status": "published",
  "description": "West London combines world-class cancer infrastructure with some of the lowest breast screening participation in England. The question is not simply whether services exist — but whether proximity is converting into participation.",
  "image": "/images/insights/local-lens-west-london-hero.png",
  "imageAlt": "BloomShield Local Lens LL-004: West London, women outside Chelsea and Westminster Hospital, and breast screening coverage comparisons for England, London and Kensington and Chelsea.",
  "publishedAt": "12 October 2026",
  "publishedAtIso": "2026-10-12",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Local Lens",
    "West London",
    "Cancer Screening",
    "Breast Screening",
    "Health Inequalities",
    "Early Diagnosis"
  ],
  "ccpeLens": [
    "Understand",
    "Validate",
    "Implement",
    "Evaluate"
  ],
  "engagementContactLabel": "Share local insight",
  "seoTitle": "Local Lens: West London",
  "seoDescription": "BloomShield Local Lens examines why West London can combine world-class cancer services with some of the lowest breast screening participation in England — and what may be getting in the way.",
  "canonicalUrl": "/insights/local-lens/west-london",
  "socialImage": "/images/insights/local-lens-west-london-card.png",
  "socialImageAlt": "BloomShield Local Lens LL-004: West London — world-class cancer services are near you; why do women still miss out?",
  "socialImageWidth": 1448,
  "socialImageHeight": 1086,
  "socialImageType": "image/png",
  "keywords": [
    "Local Lens",
    "West London",
    "Breast Screening",
    "Cancer Screening",
    "Health Inequalities",
    "RM Partners",
    "Screening Access"
  ],
  "datePublished": "2026-10-12",
  "dateModified": "2026-10-12"
},
{
  "slug": "breast-screening-gaps-what-are-we-actually-seeing",
  "href": "/insights/series-collections/breast-screening-gaps-what-are-we-actually-seeing",
  "title": "Breast Screening Gaps: What Are We Actually Seeing?",
  "area": "Series & Collections",
  "collection": "Breast Cancer Awareness Month",
  "seriesPosition": 2,
  "crossTags": [
    "Breast Screening",
    "Health Inequalities"
  ],
  "status": "published",
  "description": "From Medway and Kent to Liverpool and the South West, BloomShield Local Lens is beginning to reveal different kinds of breast screening inequality. The next question is not simply whether gaps exist — but what they are, why they occur, and how widespread they really are.",
  "image": "/images/insights/breast-screening-gaps-card.png",
  "imageAlt": "BloomShield Breast Cancer Awareness Month Part 2: Breast Screening Gaps, featuring three women outside an NHS building and the screening pathway.",
  "publishedAt": "11 October 2026",
  "publishedAtIso": "2026-10-11",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Breast Cancer Awareness Month",
    "Breast Screening",
    "Health Inequalities",
    "Local Lens",
    "NHS"
  ],
  "canonicalUrl": "/insights/series-collections/breast-screening-gaps-what-are-we-actually-seeing",
  "socialImage": "/images/insights/breast-screening-gaps-card.png",
  "socialImageAlt": "Breast Screening Gaps: What Are We Actually Seeing? — Part 2 of 3.",
  "socialImageWidth": 1448,
  "socialImageHeight": 1086,
  "socialImageType": "image/png",
  "seoDescription": "BloomShield examines emerging breast screening gaps across Medway and Kent, Liverpool, and Devon, Cornwall and the Isles of Scilly — asking what the gaps are, why they occur and where people may be lost along the screening journey.",
  "datePublished": "2026-10-11",
  "dateModified": "2026-10-11"
},
{
  "slug": "devon-cornwall-isles-of-scilly",
  "href": "/insights/local-lens/devon-cornwall-isles-of-scilly",
  "title": "Local Lens: Devon, Cornwall & the Isles of Scilly",
  "shortTitle": "Can funding trusted local organisations help close the screening gap?",
  "area": "Local Lens",
  "crossTags": [
    "Cancer Screening",
    "Health Inequalities",
    "Rural Health"
  ],
  "status": "published",
  "description": "Strong overall screening performance can still hide local inequality.",
  "image": "/images/insights/local-lens-devon-cornwall-scilly-hero.png",
  "imageAlt": "BloomShield Local Lens LL-003: Devon, Cornwall and the Isles of Scilly map, screening gap headline, coastal community members and Local data. Local voices. Local action. branding.",
  "publishedAt": "6 October 2026",
  "publishedAtIso": "2026-10-06",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Local Lens",
    "Devon",
    "Cornwall",
    "Isles of Scilly",
    "Cancer Screening",
    "Health Inequalities",
    "Rural Health",
    "VCSE",
    "Community Engagement",
    "Early Diagnosis",
    "Peninsula Cancer Alliance"
  ],
  "ccpeLens": [
    "Understand",
    "Validate",
    "Implement",
    "Evaluate"
  ],
  "reflectionQuestion": "If screening inequality is partly about trust, access and local context, should trusted community organisations be treated as part of the screening infrastructure itself?",
  "linkedinDiscussionUrl": "https://lnkd.in/p/eBvdZCWk",
  "engagementContactLabel": "Share local insight",
  "seoTitle": "Local Lens: Devon, Cornwall & the Isles of Scilly",
  "seoDescription": "Strong overall screening performance can still hide local inequality.",
  "canonicalUrl": "/insights/local-lens/devon-cornwall-isles-of-scilly",
  "socialImage": "/images/insights/local-lens-devon-cornwall-scilly-hero.png",
  "socialImageAlt": "BloomShield Local Lens LL-003: Devon, Cornwall and the Isles of Scilly map, screening gap headline, coastal community members and Local data. Local voices. Local action. branding.",
  "socialImageWidth": 1672,
  "socialImageHeight": 941,
  "socialImageType": "image/png",
  "socialTitle": "Local Lens: Devon, Cornwall & the Isles of Scilly",
  "socialDescription": "Can funding trusted local organisations help close the screening gap?",
  "keywords": [
    "Local Lens",
    "Devon",
    "Cornwall",
    "Isles of Scilly",
    "Cancer Screening",
    "Health Inequalities",
    "Rural Health",
    "VCSE",
    "Community Engagement",
    "Early Diagnosis",
    "Peninsula Cancer Alliance"
  ],
  "datePublished": "2026-10-06",
  "dateModified": "2026-10-06"
},
{
  "slug": "before-we-talk-about-the-gaps",
  "seriesPosition": 1,
  "linkedinDiscussionUrl": "https://www.linkedin.com/pulse/before-we-talk-gaps-dr-femi-olaleye-mb-chb-mba-z2xre",
  "href": "/insights/series-collections/before-we-talk-about-the-gaps",
  "title": "Before We Talk About the Gaps",
  "area": "Series & Collections",
  "collection": "Breast Cancer Awareness Month",
  "crossTags": [
    "Breast Screening",
    "Health Inequalities"
  ],
  "status": "published",
  "description": "Recognising the people behind breast cancer prevention and screening — and asking why too many women are still not reaching services already available to them.",
  "image": "/images/insights/breast-cancer-awareness-before-gaps-card.png",
  "imageAlt": "BloomShield Breast Cancer Awareness Month artwork: Before we talk about the gaps, featuring four women outside an NHS building and pink ribbons.",
  "publishedAt": "2 October 2026",
  "publishedAtIso": "2026-10-02",
  "authorIds": [
    "femi-olaleye"
  ],
  "tags": [
    "Breast Cancer Awareness Month",
    "Breast Cancer",
    "Cancer Screening",
    "Breast Screening",
    "Early Diagnosis",
    "Health Inequalities",
    "Local Lens",
    "NHS"
  ],
  "canonicalUrl": "/insights/series-collections/before-we-talk-about-the-gaps",
  "socialImage": "/images/insights/breast-cancer-awareness-before-gaps-card.png",
  "socialImageAlt": "Before we talk about the gaps — BloomShield Breast Cancer Awareness Month.",
  "socialImageWidth": 1254,
  "socialImageHeight": 1254,
  "socialImageType": "image/png",
  "keywords": [
    "Breast Cancer Awareness Month",
    "Breast Cancer",
    "Cancer Screening",
    "Breast Screening",
    "Early Diagnosis",
    "Health Inequalities",
    "Local Lens",
    "NHS"
  ],
  "datePublished": "2026-10-02",
  "dateModified": "2026-10-02"
},
  {
    slug: "county-durham-breast-services-review",
    href: "/insights/implementation-equity/county-durham-breast-services-review",
    title: "4,500 Breast Cancer Records Under Review in County Durham: What Went Wrong, What Changed — and What We Can Learn",
    shortTitle: "County Durham breast services review",
    area: "Implementation & Equity",
    crossTags: ["Clinical Governance", "Service Improvement", "Breast Cancer"],
    status: "published",
    description: "A careful look at County Durham’s historic breast-services review, the changes the Trust reports making, and what clinical audit, implementation and evaluation can teach health systems.",
    image: "/images/insights/county-durham-breast-services-review-card.png",
    imageAlt: "BloomShield Insight card for the County Durham breast services review, showing University Hospital of North Durham and a map locating County Durham.",
    publishedAt: "26 September 2026",
    publishedAtIso: "2026-09-26",
    authorIds: ["femi-olaleye"],
    tags: ["Implementation & Equity", "Breast Cancer", "Clinical Governance", "Quality Improvement", "Patient Safety", "County Durham", "NHS"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    reflectionQuestion: "When a service identifies serious failure, how will it demonstrate—openly and over time—that the changes it makes are improving care?",
    linkedinDiscussionUrl: "https://www.linkedin.com/pulse/4500-breast-cancer-records-under-review-county-durham-dr-femi-telce",
    engagementContactLabel: "Share evidence or perspective",
    seoTitle: "County Durham Breast Services Review: What Changed and What We Can Learn",
    seoDescription: "What County Durham’s breast-services look-back tells us about clinical audit, implementation, governance and sustaining safer cancer care.",
    canonicalUrl: "/insights/implementation-equity/county-durham-breast-services-review",
    socialImage: "/images/insights/county-durham-breast-services-review-card.png",
    socialImageAlt: "County Durham breast services review: University Hospital of North Durham and a map locating County Durham.",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    socialImageType: "image/png",
    keywords: ["County Durham breast services", "breast services look-back", "clinical governance", "quality improvement", "implementation science", "patient safety", "breast cancer care"],
    datePublished: "2026-09-26",
    dateModified: "2026-09-26",
  },
  {
    slug: "liverpool",
    href: "/insights/local-lens/liverpool",
    title: "Local Lens: Liverpool",
    shortTitle: "When screening exists but people still don’t get screened",
    area: "Local Lens",
    crossTags: ["Cancer Screening", "Health Inequalities", "Early Diagnosis"],
    status: "published",
    description: "Local data. Local voices. Local action. When screening exists but people still don’t get screened — what Liverpool can teach us.",
    image: "/images/insights/local-lens-liverpool-hero.png",
    imageAlt: "BloomShield Local Lens Liverpool banner showing the Royal Liver Building, a Liverpool location marker, an NHS University Hospitals of Liverpool Group mobile breast-screening unit, local community members and screening-data panels.",
    publishedAt: "28 September 2026",
    publishedAtIso: "2026-09-28",
    authorIds: ["femi-olaleye"],
    tags: ["Local Lens", "Liverpool", "Cancer Screening", "Breast Screening", "Cervical Screening", "Health Inequalities", "Early Diagnosis"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    reflectionQuestion: "What is getting in the way — and what is already working?",
    linkedinDiscussionUrl: "https://lnkd.in/p/emRVa7SU",
    engagementContactLabel: "Share local insight",
    seoTitle: "Local Lens: Liverpool | When Screening Exists but People Still Don’t Get Screened",
    seoDescription: "Liverpool’s cancer screening challenge: local data on breast, bowel and cervical screening, access barriers, community responses and what service redesign can teach us.",
    canonicalUrl: "/insights/local-lens/liverpool",
    socialImage: "/images/insights/local-lens-liverpool-hero.png",
    socialImageAlt: "BloomShield Local Lens Liverpool: cancer screening access, local data and a mobile breast-screening unit.",
    socialImageWidth: 1983,
    socialImageHeight: 793,
    socialImageType: "image/png",
    socialTitle: "Local Lens: Liverpool",
    socialDescription: "When screening exists but people still don’t get screened — what Liverpool can teach us.",
    keywords: ["Local Lens", "Liverpool", "cancer screening", "breast screening", "cervical screening", "health inequalities", "early diagnosis"],
    datePublished: "2026-09-28",
    dateModified: "2026-09-28",
  },
  {
    slug: "medway-kent",
    href: "/insights/local-lens/medway-kent",
    title: "Cancer screening in Medway: what the local data tells us",
    shortTitle: "Local Lens: Medway & Kent",
    area: "Local Lens",
    crossTags: ["Cancer Screening", "Health Equity", "Community"],
    status: "published",
    description: "BloomShield Local Lens begins in Medway and Kent, examining screening progress, the inequality gaps beneath local averages, and how community and system partners can respond.",
    image: "/images/insights/local-lens-medway-hero.png",
    imageAlt: "BloomShield Local Lens banner for Medway and Kent showing breast, bowel and cervical screening statistics, a Medway and Kent map, local landmarks and community members.",
    publishedAt: "20 September 2026",
    publishedAtIso: "2026-09-20",
    authorIds: ["femi-olaleye"],
    tags: ["Local Lens", "Medway", "Kent", "Cancer Screening", "Breast Screening", "Bowel Screening", "Cervical Screening", "Health Inequalities", "Early Diagnosis", "Community Health"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    reflectionQuestion: "What are you seeing locally? Who is still being missed? And what would help more people complete the screening pathway?",
    linkedinDiscussionUrl: "https://lnkd.in/p/ed-8pcsi",
    engagementContactLabel: "Share local insight",
    seoTitle: "Cancer Screening in Medway: What the Local Data Tells Us",
    seoDescription: "Current breast, bowel and cervical screening data for Medway, the inequalities beneath the averages, and what local partners are doing to improve access.",
    canonicalUrl: "/insights/local-lens/medway-kent",
    socialImage: "/images/insights/local-lens-medway-hero.png",
    socialImageAlt: "Cancer screening in Medway: current breast, bowel and cervical screening figures compared with England.",
    socialImageWidth: 1983,
    socialImageHeight: 793,
    keywords: ["cancer screening Medway", "Medway cancer data", "Kent cancer screening", "breast screening Medway", "bowel screening Medway", "cervical screening Medway", "cancer screening inequalities", "health equity Medway"],
    datePublished: "2026-09-20",
    dateModified: "2026-09-20",
  },
  {
    slug: "from-inequality-to-pathway-intelligence",
    crossTags: ["Implementation & Equity", "Systems", "Equity"],
    href: "/insights/evidence-policy/from-inequality-to-pathway-intelligence",
    title: "From Inequality to Pathway Intelligence: What Happens Between Invitation and Treatment?",
    shortTitle: "From Inequality to Pathway Intelligence",
    area: "Evidence & Policy",
    status: "published",
    description: "New England breast cancer evidence shows that inequalities can emerge across screening, diagnosis and treatment. What happens when we look at the pathway as a connected journey?",
    image: "/images/insights/from-inequality-to-pathway-intelligence-hero.png",
    imageAlt: "BloomShield Research graphic showing two women and a cancer screening pathway from invitation through diagnosis and treatment, introducing the concept of pathway intelligence.",
    publishedAt: "10 November 2026",
    publishedAtIso: "2026-11-10",
    authorIds: ["femi-olaleye"],
    tags: ["Breast Cancer", "Cancer Screening", "Health Inequalities", "Health Equity", "Screening Pathways", "Implementation Science", "ScreenConnect Digital"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    linkedinDiscussionUrl: "https://lnkd.in/p/daF5BPbe",
    seoTitle: "From Inequality to Pathway Intelligence | BloomShield Insights",
    seoDescription: "A new England breast cancer study shows inequalities across screening, diagnosis and treatment. BloomShield explores why understanding the full pathway matters.",
    canonicalUrl: "/insights/evidence-policy/from-inequality-to-pathway-intelligence",
    socialImage: "/images/insights/from-inequality-to-pathway-intelligence-hero.png",
    socialImageAlt: "BloomShield Research graphic showing two women and a cancer screening pathway from invitation through diagnosis and treatment, introducing the concept of pathway intelligence.",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    socialImageType: "image/png",
    socialTitle: "From Inequality to Pathway Intelligence: What Happens Between Invitation and Treatment?",
    socialDescription: "New evidence shows that cancer inequalities can emerge across the pathway. BloomShield explores what happens between invitation, diagnosis and treatment — and why pathway intelligence matters.",
    datePublished: "2026-11-10",
    dateModified: "2026-11-10",
  },

  {
    slug: "australia-world-eliminating-cervical-cancer",
    href: "/insights/evidence-policy/australia-world-eliminating-cervical-cancer",
    title: "Australia → World: What Does It Really Take to Eliminate Cervical Cancer?",
    shortTitle: "Australia → World: eliminating cervical cancer",
    area: "Evidence & Policy",
    crossTags: ["Implementation & Equity", "Systems", "Equity"],
    status: "published",
    description: "Australia is moving towards cervical cancer elimination. The real lesson for the world is how vaccination, screening, data, follow-up and policy were connected into a system.",
    image: "/images/insights/australia-success-story-banner-1.png",
    imageAlt: "BloomShield Insights Australia to World graphic exploring what it takes to eliminate cervical cancer, featuring Sydney and a connected world map.",
    publishedAt: "12 September 2026",
    publishedAtIso: "2026-09-12",
    authorIds: ["femi-olaleye"],
    tags: ["Cervical Cancer", "HPV", "Cancer Prevention", "Cancer Screening", "Health Policy", "Implementation Science", "Health Equity", "Australia"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    reflectionQuestion: "What would it take for every health system to connect prevention, screening, diagnosis, treatment and follow-up into a pathway that reaches every woman?",
    linkedinDiscussionUrl: "https://www.linkedin.com/pulse/australia-world-how-do-you-actually-eliminate-cancer-dr-femi-vryze",
    seoTitle: "Australia → World: What Does It Really Take to Eliminate Cervical Cancer? | BloomShield Insights",
    seoDescription: "Australia is on track to eliminate cervical cancer as a public-health problem by 2035. BloomShield examines the system behind its progress and what other countries can learn.",
    canonicalUrl: "/insights/evidence-policy/australia-world-eliminating-cervical-cancer",
    socialImage: "/images/insights/australia-banner.jpg",
    socialImageAlt: "Australia to World — BloomShield Insights perspective on how Australia is working towards cervical cancer elimination.",
    socialImageWidth: 1093,
    socialImageHeight: 346,
    socialImageType: "image/jpeg",
    socialTitle: "Australia → World: What Does It Really Take to Eliminate Cervical Cancer?",
    socialDescription: "Australia’s cervical cancer progress is not the story of one breakthrough. It is the story of a system. What can the rest of the world learn?",
    keywords: ["cervical cancer elimination Australia", "HPV vaccination Australia", "cervical screening Australia", "HPV self-collection", "cancer prevention", "health systems", "health equity"],
    datePublished: "2026-09-12",
    dateModified: "2026-09-12",
  },
  {
    slug: "hpv-self-testing-screening-gap",
    href: "/insights/evidence-policy/hpv-self-testing-screening-gap",
    title: "HPV Self-Testing Is a Major Step Forward — But Will It Close the Screening Gap?",
    shortTitle: "HPV self-testing and the screening gap",
    area: "Evidence & Policy",
    crossTags: ["Implementation & Equity", "Systems", "Equity"],
    status: "published",
    description: "NHS England’s national offer could remove an important barrier to screening. Its impact will depend on whether under-screened women complete the pathway from invitation to follow-up.",
    image: "/images/insights/hpv-self-testing.png",
    imageAlt: "NHS HPV home testing kit and cervical screening self-testing in England",
    publishedAt: "25 August 2026",
    publishedAtIso: "2026-08-25",
    authorIds: ["femi-olaleye"],
    tags: ["Cervical Cancer", "HPV", "HPV Home Testing Kit", "Cancer Screening", "Prevention", "Health Equity", "NHS England", "Implementation"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    reflectionQuestion: "What would it take for HPV self-testing to translate from easier access into equitable completion of the full screening pathway?",
    linkedinDiscussionUrl: "https://lnkd.in/p/eCgDe-ka",
    seoTitle: "NHS HPV Self-Testing in England: Can Home Testing Close the Gap?",
    seoDescription: "NHS England is rolling out HPV self-testing for women overdue for cervical screening. Can home testing improve uptake, reduce inequalities and follow-up?",
    canonicalUrl: "/insights/evidence-policy/hpv-self-testing-screening-gap",
    socialImage: "/images/insights/hpv-self-testing.png",
    socialImageAlt: "NHS HPV home testing kit and cervical screening self-testing in England",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    keywords: ["HPV Home Testing Kit", "HPV self testing UK", "NHS HPV self testing", "cervical screening home test", "HPV self sampling England", "cervical cancer screening at home", "NHS cervical screening self test", "cervical screening inequalities"],
    datePublished: "2026-08-25",
    dateModified: "2026-08-25",
  },
  {
    slug: "from-diagnostics-to-access-africa",
    href: "/insights/conversations/from-diagnostics-to-access-africa",
    title: "From Diagnostics to Access",
    shortTitle: "From Diagnostics to Access",
    area: "Series & Collections",
    crossTags: ["Conversations", "Implementation & Equity", "Innovation in Practice"],
    status: "published",
    description: "What it will take to build resilient diagnostic ecosystems across Africa.",
    image: "/images/insights/from-diagnostics-to-access-hero-banner.png",
    imageAlt: "From Diagnostics to Access - BloomShield Conversations Across the Cancer Care Ecosystem with Olusola ‘Shola’ Ogunbowale, interviewed by Dr Femi Olaleye.",
    publishedAt: "4 September 2026",
    publishedAtIso: "2026-09-04",
    authorIds: ["femi-olaleye"],
    tags: ["Diagnostics", "Africa", "Molecular Diagnostics", "HPV", "Cervical Cancer", "Health Systems", "Access", "Health Equity", "Local Manufacturing", "QIAGEN"],
    ccpeLens: ["Understand", "Validate", "Implement", "Evaluate"],
    reflectionQuestion: "What will it take to make advanced diagnostics reachable, affordable, sustainable and scalable for the people who need them most?",
    linkedinDiscussionUrl: "https://lnkd.in/p/eiSbKPMh",
    engagementContactLabel: "Continue the conversation",
    seoTitle: "From Diagnostics to Access | BloomShield Conversations",
    seoDescription: "A BloomShield conversation with Olusola ‘Shola’ Ogunbowale on equitable access to molecular diagnostics and resilient diagnostic systems across Africa.",
    canonicalUrl: "/insights/conversations/from-diagnostics-to-access-africa",
    socialImage: "/images/insights/from-diagnostics-to-access-hero-banner.png",
    socialImageAlt: "From Diagnostics to Access - BloomShield Conversations Across the Cancer Care Ecosystem with Olusola ‘Shola’ Ogunbowale, interviewed by Dr Femi Olaleye.",
    socialImageWidth: 1536,
    socialImageHeight: 512,
    keywords: ["Diagnostics", "Africa", "Molecular Diagnostics", "HPV", "Cervical Cancer", "Health Systems", "Access", "Health Equity", "Local Manufacturing", "QIAGEN"],
    datePublished: "2026-09-04",
    dateModified: "2026-09-04",
  },
  {
    slug: "saratani-ai",
    title: "Dr Sang’udi Sang’udi | SarataniAI",
    area: "Series & Collections",
    crossTags: ["Innovation in Practice", "Systems", "Equity"],
    status: "forthcoming",
    description: "A forthcoming BloomShield Insights conversation exploring AI-enabled cervical cancer screening, frontline healthcare delivery and what innovation must overcome to work in low-resource settings.",
    image: "/images/insights/conversations-saratani-ai.png",
    imageAlt: "BloomShield Insights conversation with Dr Sang’udi Sang’udi of SarataniAI about equitable cervical cancer screening.",
  },
  {
    slug: "prevention-gap",
    href: "/insights/series-collections/cervical-cancer-awareness-month-2027/prevention-gap",
    canonicalUrl: "/insights/series-collections/cervical-cancer-awareness-month-2027/prevention-gap",
    title: "Who gets the chance to prevent cervical cancer?",
    area: "Series & Collections",
    collection: "Cervical Cancer Awareness Month 2027",
    seriesPosition: 1,
    status: "published",
    description: "Cervical Cancer Awareness Month 2027 · Part 1 of 4. Who gets missed as England, the United States and Nigeria work towards WHO’s 90–70–90 targets?",
    crossTags: ["Health inequalities", "Implementation science", "Cancer prevention"],
    tags: ["Cervical screening", "HPV vaccination", "Treatment", "Health equity", "ACCEPT SIMS"],
    keywords: ["Cervical cancer awareness month", "90 70 90", "907090", "WHO targets", "Cervical cancer elimination", "Cervical cancer screening", "Prevention gap", "USA", "UK", "Africa", "Dr Femi Olaleye", "January 2027"],
    publishedAt: "1 January 2027",
    publishedAtIso: "2027-01-01",
    authorIds: ["femi-olaleye"],
    image: "/images/insights/cervical-hero.webp",
    imageAlt: "Cervical Cancer Awareness Month, Part 1 of 4. 90:70:90 — vaccination, screening and treatment.",
    socialImage: "/images/insights/cervical-part-1-linkedin.webp",
    linkedinDiscussionUrl: "https://www.linkedin.com/feed/update/urn:li:share:7544822519871033346?actorCompanyId=136127344&openCollaboratorList=false",
  },
];

export const insightAreas = [
  { name: "Overview", href: "/insights", description: "The full BloomShield Insights publishing programme." },
  { name: "Series & Collections", href: "/insights/series-collections", description: "Sustained editorial programmes that build knowledge across connected questions." },
  { name: "Local Lens", href: "/insights/local-lens", description: "Local data, inequality gaps, community voices and practical action." },
  { name: "Conversations", href: "/insights/conversations", description: "Conversations with people shaping more equitable cancer care." },
  { name: "Evidence & Policy", description: "What emerging evidence and policy decisions mean for equitable cancer prevention." },
] as const;
