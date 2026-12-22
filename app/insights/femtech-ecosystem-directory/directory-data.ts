// Public editorial register only. Stable IDs are not account identifiers.
export const categories = {
  "IN": "Innovators & enterprises",
  "VC": "Venture & impact investors",
  "GF": "Grant & philanthropic funders",
  "AC": "Accelerators & innovation networks",
  "EC": "Institutions & research organisations"
} as const;
export type Category = keyof typeof categories;
export type DirectoryEntry = { id:string; name:string; geography:string; category:Category; focus:string; themes:string[]; sources:{label:string;url:string}[] };
export const entries: DirectoryEntry[] = [
  {
    "id": "IN-013",
    "name": "Amra Tech Global",
    "geography": "Ghana",
    "category": "IN",
    "focus": "Female-founded, physician-led reproductive and mental health companion in development; not yet publicly available.",
    "themes": [
      "Reproductive health",
      "mental health",
      "early development"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.amratechglobal.com/about.html"
      }
    ]
  },
  {
    "id": "IN-012",
    "name": "Bubblegum Health",
    "geography": "Africa",
    "category": "IN",
    "focus": "Reproductive-health platform connecting users with female doctors.",
    "themes": [
      "Reproductive health",
      "telehealth",
      "access"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.bubblegumhealth.com/"
      }
    ]
  },
  {
    "id": "IN-002",
    "name": "Clue",
    "geography": "international",
    "category": "IN",
    "focus": "Menstrual health tracking and science-informed education.",
    "themes": [
      "Menstrual health",
      "education",
      "tracking"
    ],
    "sources": [
      {
        "label": "About Clue",
        "url": "https://helloclue.com/about-clue"
      }
    ]
  },
  {
    "id": "IN-010",
    "name": "Dawa Health",
    "geography": "Southern/East Africa",
    "category": "IN",
    "focus": "Point-of-care digital health tools for maternal and women’s health.",
    "themes": [
      "Maternal health",
      "diagnostics",
      "access"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.dawa-health.com/"
      }
    ]
  },
  {
    "id": "IN-016",
    "name": "Débbo Africa",
    "geography": "Nigeria",
    "category": "IN",
    "focus": "Women-centred healthcare enterprise focused on improving access to timely, responsive care.",
    "themes": [
      "Women’s health",
      "access",
      "early detection"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.debbo.africa/about/who-we-are"
      }
    ]
  },
  {
    "id": "IN-004",
    "name": "Elvie",
    "geography": "UK-origin brand",
    "category": "IN",
    "focus": "Women's health device brand; substantially all business and assets sold to Willow Blossom Holdco after administrator appointment in March 2025.",
    "themes": [
      "Devices",
      "historical commercial example"
    ],
    "sources": [
      {
        "label": "Official administration notice",
        "url": "https://uk.elvie.com/pages/appointment-of-administrators"
      }
    ]
  },
  {
    "id": "IN-001",
    "name": "Flo Health",
    "geography": "global",
    "category": "IN",
    "focus": "Hormonal and reproductive health app; cycle tracking, education and personalised insights.",
    "themes": [
      "Reproductive health",
      "education",
      "tracking"
    ],
    "sources": [
      {
        "label": "About Flo",
        "url": "https://flo.health/about-flo"
      }
    ]
  },
  {
    "id": "IN-006",
    "name": "HealthTracka",
    "geography": "Nigeria",
    "category": "IN",
    "focus": "Women's health testing, including HPV DNA testing and other laboratory services.",
    "themes": [
      "Diagnostics",
      "cervical prevention"
    ],
    "sources": [
      {
        "label": "Women's health",
        "url": "https://healthtracka.com/women-health"
      }
    ]
  },
  {
    "id": "IN-014",
    "name": "Her Bloom Technologies",
    "geography": "Africa",
    "category": "IN",
    "focus": "Describes menstrual-health research and development of a period-tracking application.",
    "themes": [
      "Menstrual health",
      "research",
      "development"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://herbloomtech.com/"
      }
    ]
  },
  {
    "id": "IN-020",
    "name": "iSono Health",
    "geography": "USA",
    "category": "IN",
    "focus": "Develops automated, portable three-dimensional breast ultrasound technology for point-of-care imaging.",
    "themes": [
      "Breast health",
      "imaging",
      "diagnostics"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://isonohealth.com/"
      }
    ]
  },
  {
    "id": "IN-015",
    "name": "Jeni",
    "geography": "Ghana",
    "category": "IN",
    "focus": "Reproductive-health app providing stage-specific information, reminders and tracking.",
    "themes": [
      "Reproductive health",
      "education",
      "tracking"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.jeni.care/about"
      }
    ]
  },
  {
    "id": "IN-005",
    "name": "Kasha",
    "geography": "Africa",
    "category": "IN",
    "focus": "Technology-enabled access to health products, with focus on women and accessible distribution.",
    "themes": [
      "Access",
      "distribution",
      "women’s health"
    ],
    "sources": [
      {
        "label": "About Kasha",
        "url": "https://kasha.co/about.html"
      }
    ]
  },
  {
    "id": "IN-017",
    "name": "Malaica",
    "geography": "Kenya",
    "category": "IN",
    "focus": "Maternity care provider combining clinical services, digital support and community-based resources across pregnancy and after birth.",
    "themes": [
      "Maternal health",
      "care pathways",
      "access"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://malaica.com/who-we-are/"
      }
    ]
  },
  {
    "id": "IN-009",
    "name": "Mamotest",
    "geography": "Latin America",
    "category": "IN",
    "focus": "Breast-health access and networked breast imaging; an example of prevention-oriented technology and clinical pathways.",
    "themes": [
      "Breast health",
      "imaging",
      "access"
    ],
    "sources": [
      {
        "label": "Mamotest",
        "url": "https://mamotest.com/"
      },
      {
        "label": "LAVCA interview (secondary)",
        "url": "https://www.lavca.org/feature/scaling-access-to-public-health-in-latin-america-in-conversation-with-mamotest-and-msd/"
      }
    ]
  },
  {
    "id": "IN-003",
    "name": "Maven Clinic",
    "geography": "US/international",
    "category": "IN",
    "focus": "Virtual women’s and family healthcare, fertility through menopause, including employer and health-plan coverage.",
    "themes": [
      "Virtual care",
      "fertility",
      "menopause"
    ],
    "sources": [
      {
        "label": "Maven",
        "url": "https://www.mavenclinic.com/"
      }
    ]
  },
  {
    "id": "IN-007",
    "name": "mDoc",
    "geography": "Nigeria/Africa",
    "category": "IN",
    "focus": "Digital self-care and care-quality support, including NCDs and reproductive-age women.",
    "themes": [
      "Chronic care",
      "navigation",
      "prevention"
    ],
    "sources": [
      {
        "label": "mDoc Quality Network",
        "url": "https://www.mymdoc.com/mdoc-mqn"
      },
      {
        "label": "Yale interview (secondary)",
        "url": "https://insights.som.yale.edu/insights/building-for-profit-health-model-that-reaches-the-poorest"
      }
    ]
  },
  {
    "id": "IN-008",
    "name": "Medlitics",
    "geography": "North America, Europe and Africa",
    "category": "IN",
    "focus": "Describes its platform as AI-enabled chronic care for hypertension, diabetes and mental health. Not established as a specialist FemTech company.",
    "themes": [
      "Chronic care",
      "health technology",
      "adjacent sector"
    ],
    "sources": [
      {
        "label": "Medlitics FAQ",
        "url": "https://www.medlitics.com/faq"
      }
    ]
  },
  {
    "id": "IN-021",
    "name": "mPharma",
    "geography": "Ghana/Nigeria",
    "category": "IN",
    "focus": "Healthcare access enterprise; its Mutti 10,000 Women campaign described HPV testing, vaccination and treatment access. Historical programme example.",
    "themes": [
      "Cervical prevention",
      "access",
      "historical programme"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://wellness.mpharma.com/hpv"
      }
    ]
  },
  {
    "id": "IN-022",
    "name": "Qvin",
    "geography": "USA/Europe",
    "category": "IN",
    "focus": "Menstrual sample collection technology and laboratory research; HPV applications remain research rather than established screening services.",
    "themes": [
      "Menstrual health",
      "diagnostics",
      "research"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://qvin.com/help"
      }
    ]
  },
  {
    "id": "IN-019",
    "name": "Teal Health",
    "geography": "USA",
    "category": "IN",
    "focus": "Develops an at-home vaginal sample collection device for cervical screening; described by the company as FDA-authorized in the US.",
    "themes": [
      "Cervical prevention",
      "self-collection",
      "diagnostics"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.getteal.com/teal-wand"
      }
    ]
  },
  {
    "id": "IN-018",
    "name": "YeneHealth",
    "geography": "Ethiopia",
    "category": "IN",
    "focus": "Female-founded digital platform connecting reproductive-age women with health information, products and services; profiled by HealthTech Hub Africa.",
    "themes": [
      "Reproductive health",
      "access",
      "women-founded"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://thehealthtech.org/company/yenehealth/"
      }
    ]
  },
  {
    "id": "IN-011",
    "name": "Zuri Health",
    "geography": "Nigeria/Africa",
    "category": "IN",
    "focus": "Digital healthcare access platform with women’s health services, alongside its wider clinical offering.",
    "themes": [
      "Access",
      "reproductive health",
      "navigation"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.nigeria.zuri.health/"
      }
    ]
  },
  {
    "id": "VC-009",
    "name": "AAIC",
    "geography": "Africa",
    "category": "VC",
    "focus": "Healthcare and health technology investments including Kenya, Nigeria, South Africa and Egypt.",
    "themes": [
      "Investment",
      "healthcare",
      "health technology"
    ],
    "sources": [
      {
        "label": "Business and funds",
        "url": "https://aa-ic.com/en/service-en/"
      }
    ]
  },
  {
    "id": "VC-007",
    "name": "Africa Health Ventures",
    "geography": "Africa",
    "category": "VC",
    "focus": "Seed-stage healthcare start-ups targeting African markets, with scalability emphasis.",
    "themes": [
      "Venture capital",
      "access",
      "healthcare"
    ],
    "sources": [
      {
        "label": "About",
        "url": "https://africahealthventures.com/about/"
      }
    ]
  },
  {
    "id": "VC-010",
    "name": "Alitheia IDF",
    "geography": "Sub-Saharan Africa",
    "category": "VC",
    "focus": "Gender-lens private equity fund investing in growth-stage, gender-diverse businesses across several sectors including health.",
    "themes": [
      "Gender-lens investment",
      "growth",
      "health"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.alitheiaidf.com/"
      }
    ]
  },
  {
    "id": "VC-005",
    "name": "Amboy Street Ventures",
    "geography": "US-origin",
    "category": "VC",
    "focus": "Seed/Series A women’s health and sexual-health ventures.",
    "themes": [
      "Venture capital",
      "reproductive health"
    ],
    "sources": [
      {
        "label": "Amboy Street",
        "url": "https://www.amboystreet.com/"
      }
    ]
  },
  {
    "id": "VC-004",
    "name": "Avestria Ventures",
    "geography": "US",
    "category": "VC",
    "focus": "Early-stage women’s health and female-led life sciences companies.",
    "themes": [
      "Venture capital",
      "life sciences"
    ],
    "sources": [
      {
        "label": "Entrepreneurs",
        "url": "https://www.avestria.vc/entrepreneurs"
      }
    ]
  },
  {
    "id": "VC-003",
    "name": "FemHealth Ventures",
    "geography": "US-origin",
    "category": "VC",
    "focus": "Early-stage businesses addressing conditions specific to, more common in, or different in women.",
    "themes": [
      "Venture capital",
      "women’s health"
    ],
    "sources": [
      {
        "label": "Approach",
        "url": "https://www.femhealthventures.com/approach"
      }
    ]
  },
  {
    "id": "VC-001",
    "name": "GG Ventures (Goddess Gaia Ventures)",
    "geography": "Europe-origin",
    "category": "VC",
    "focus": "Female-specific biology, performance, data and technology across the lifespan; current thesis includes healthtech and longevity. Stage/mandate to confirm.",
    "themes": [
      "Venture capital",
      "women’s health",
      "longevity"
    ],
    "sources": [
      {
        "label": "Strategy",
        "url": "https://www.goddessgaiaventures.com/strategy"
      }
    ]
  },
  {
    "id": "VC-008",
    "name": "Health54",
    "geography": "Africa",
    "category": "VC",
    "focus": "CFAO healthcare corporate venture capital, seed to Series B, including scalable technology and services.",
    "themes": [
      "Venture capital",
      "healthcare"
    ],
    "sources": [
      {
        "label": "Investment focus",
        "url": "https://health54.africa/what-we-do/"
      }
    ]
  },
  {
    "id": "VC-012",
    "name": "HealthCap Africa",
    "geography": "Africa",
    "category": "VC",
    "focus": "Female-led venture investment firm with healthcare, wellness and technology interests.",
    "themes": [
      "Venture capital",
      "health technology",
      "women-led"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://healthcap.co/"
      }
    ]
  },
  {
    "id": "VC-011",
    "name": "Janngo Capital",
    "geography": "Africa",
    "category": "VC",
    "focus": "Technology venture investor focused on access to essential services, market opportunity and jobs, with emphasis on women and youth.",
    "themes": [
      "Gender-lens investment",
      "venture capital",
      "access"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.janngo.com/janngo-capital-has-reached-the-final-close-of-its-oversubscribed-78-million-fund-marking-africas-largest-gender-equal-tech-vc-fund/"
      }
    ]
  },
  {
    "id": "VC-013",
    "name": "Madiro",
    "geography": "Sub-Saharan Africa",
    "category": "VC",
    "focus": "Philanthropic investment organisation backing healthcare opportunities from pre-seed through Series A.",
    "themes": [
      "Impact investment",
      "healthcare",
      "early stage"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.madiro.org/apply-for-funding"
      }
    ]
  },
  {
    "id": "VC-002",
    "name": "RH Capital",
    "geography": "US-origin",
    "category": "VC",
    "focus": "Venture capital for women's health innovation. Confirm target market and round.",
    "themes": [
      "Venture capital",
      "women’s health"
    ],
    "sources": [
      {
        "label": "RH Capital",
        "url": "https://rhcapital.vc/"
      }
    ]
  },
  {
    "id": "VC-006",
    "name": "Women's Health Impact Fund (WHIF)",
    "geography": "Europe",
    "category": "VC",
    "focus": "Dedicated venture fund for women's health innovation in Europe; describes a €50m fund.",
    "themes": [
      "Venture capital",
      "women’s health"
    ],
    "sources": [
      {
        "label": "WHIF",
        "url": "https://whif.eu/"
      }
    ]
  },
  {
    "id": "GF-011",
    "name": "Beginnings Fund",
    "geography": "Africa",
    "category": "GF",
    "focus": "Philanthropic initiative supporting efforts to reduce preventable maternal and newborn deaths in Africa.",
    "themes": [
      "Maternal health",
      "philanthropy",
      "implementation"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.elmaphilanthropies.org/beginnings-fund"
      }
    ]
  },
  {
    "id": "GF-010",
    "name": "Children’s Investment Fund Foundation (CIFF)",
    "geography": "global/LMICs",
    "category": "GF",
    "focus": "Philanthropic support for sexual and reproductive health and rights, including evidence-led health-system integration.",
    "themes": [
      "Philanthropy",
      "reproductive health",
      "evidence"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://ciff.org/programmes/sexual-and-reproductive-health-and-rights/"
      }
    ]
  },
  {
    "id": "GF-001",
    "name": "Gates Foundation",
    "geography": "LMICs",
    "category": "GF",
    "focus": "Women's health product R&D, diagnostics, vaccines and reproductive health; announced $2.5bn commitment through 2030 in August 2025.",
    "themes": [
      "Philanthropy",
      "R&D",
      "diagnostics"
    ],
    "sources": [
      {
        "label": "Programme",
        "url": "https://www.gatesfoundation.org/our-work/programs/gender-equality/womens-health-innovations"
      },
      {
        "label": "2025 commitment",
        "url": "https://www.gatesfoundation.org/about/newsroom/press-releases/2025/08/womens-health-funding-commitment"
      }
    ]
  },
  {
    "id": "GF-005",
    "name": "Global Innovation Fund",
    "geography": "developing countries",
    "category": "GF",
    "focus": "Scalable poverty-impact innovations, multiple funding stages and instruments.",
    "themes": [
      "Impact funding",
      "scalable innovation"
    ],
    "sources": [
      {
        "label": "Funding approach",
        "url": "https://www.globalinnovation.fund/funding-approach"
      },
      {
        "label": "apply",
        "url": "https://www.globalinnovation.fund/apply-for-funding"
      }
    ]
  },
  {
    "id": "GF-002",
    "name": "Grand Challenges Canada",
    "geography": "global/LMICs",
    "category": "GF",
    "focus": "Locally led innovation; proof/pilot/scale pathways vary by programme, gender lens investing.",
    "themes": [
      "Innovation funding",
      "global health"
    ],
    "sources": [
      {
        "label": "Grand Challenges model",
        "url": "https://www.grandchallenges.ca/grand-challenges-model/"
      },
      {
        "label": "How to apply",
        "url": "https://www.grandchallenges.ca/how-to-apply/"
      }
    ]
  },
  {
    "id": "GF-006",
    "name": "Innovate UK Biomedical Catalyst",
    "geography": "UK",
    "category": "GF",
    "focus": "SME-led health innovation grants across devices and digital health; R&D and commercial translation.",
    "themes": [
      "Translational funding",
      "health technology"
    ],
    "sources": [
      {
        "label": "Programme",
        "url": "https://www.ukri.org/what-we-do/browse-our-areas-of-investment-and-support/biomedical-catalyst/"
      }
    ]
  },
  {
    "id": "GF-007",
    "name": "NIHR Invention for Innovation (i4i)",
    "geography": "UK",
    "category": "GF",
    "focus": "Translational funding for proven-concept medical devices, diagnostics and digital health, with adoption pathway.",
    "themes": [
      "Translational funding",
      "health technology"
    ],
    "sources": [
      {
        "label": "Health and Care Research Wales programme",
        "url": "https://healthandcareresearchwales.org/researchers/funding-schemes/nihr-invention-innovation-i4i-programme"
      }
    ]
  },
  {
    "id": "GF-008",
    "name": "UNFPA Equalizer Accelerator Fund",
    "geography": "global",
    "category": "GF",
    "focus": "Early-stage promising innovations supporting women's and young people's rights and choices; cohort-based support.",
    "themes": [
      "Innovation support",
      "reproductive health"
    ],
    "sources": [
      {
        "label": "Equalizer Challenges",
        "url": "https://www.unfpa.org/equalizer-challenges"
      }
    ]
  },
  {
    "id": "GF-003",
    "name": "UNICEF Femtech Ventures",
    "geography": "emerging markets",
    "category": "GF",
    "focus": "Equity-free frontier-tech funding; functional prototype, open source, eligible-country company and safeguarding. Second call offered up to US$100k plus mentorship.",
    "themes": [
      "Innovation funding",
      "women’s health",
      "frontier technology"
    ],
    "sources": [
      {
        "label": "Second call",
        "url": "https://www.unicef.org/innovation/FemTechCall"
      }
    ]
  },
  {
    "id": "GF-004",
    "name": "Unitaid",
    "geography": "LMICs",
    "category": "GF",
    "focus": "Catalyses access to health products and implementation; cervical screening, treatment and service integration.",
    "themes": [
      "Cervical prevention",
      "health access",
      "implementation"
    ],
    "sources": [
      {
        "label": "CHAI project",
        "url": "https://unitaid.org/project/access-to-cervical-cancer-prevention-and-treatment/"
      },
      {
        "label": "calls",
        "url": "https://unitaid.org/calls-for-proposals/"
      }
    ]
  },
  {
    "id": "GF-009",
    "name": "Wellcome",
    "geography": "international research",
    "category": "GF",
    "focus": "Discovery research into life, health and wellbeing; researcher/team-led evidence generation. Not a general software implementation fund.",
    "themes": [
      "Research funding",
      "discovery"
    ],
    "sources": [
      {
        "label": "Discovery Awards",
        "url": "https://wellcome.org/research-funding/schemes/wellcome-discovery-awards"
      }
    ]
  },
  {
    "id": "AC-002",
    "name": "Accelerating FemTech (Health Innovation Network)",
    "geography": "UK",
    "category": "AC",
    "focus": "Biomedical Catalyst-supported programme in women’s health innovation, including conditions that affect women disproportionately.",
    "themes": [
      "Accelerator",
      "women’s health"
    ],
    "sources": [
      {
        "label": "Programme",
        "url": "https://healthinnovationnetwork.com/programmes/womens-health/accelerating-femtech/"
      }
    ]
  },
  {
    "id": "AC-004",
    "name": "Daya Hub",
    "geography": "East Africa",
    "category": "AC",
    "focus": "FemTech innovation and validation hub focused on supporting women-identifying founders and locally developed solutions.",
    "themes": [
      "Women founders",
      "validation",
      "accelerator"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.dayahub.africa/"
      }
    ]
  },
  {
    "id": "AC-005",
    "name": "FemTech Lab",
    "geography": "global",
    "category": "AC",
    "focus": "Women’s health innovation platform connecting founders, expertise and accelerator support.",
    "themes": [
      "Accelerator",
      "women’s health",
      "networks"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://femtechlab.com/"
      }
    ]
  },
  {
    "id": "AC-003",
    "name": "Glacie Health FemTech Accelerator",
    "geography": "Africa focus",
    "category": "AC",
    "focus": "Early-stage women's health and wellness founders; market readiness and African use cases.",
    "themes": [
      "Accelerator",
      "Africa",
      "women’s health"
    ],
    "sources": [
      {
        "label": "Accelerator",
        "url": "https://www.glaciehealth.co.uk/accelerator"
      }
    ]
  },
  {
    "id": "AC-001",
    "name": "Health Innovation Kent Surrey Sussex",
    "geography": "UK",
    "category": "AC",
    "focus": "Discovery, development, deployment support and health-system navigation.",
    "themes": [
      "Innovation support",
      "health-system adoption"
    ],
    "sources": [
      {
        "label": "Innovator Hub",
        "url": "https://healthinnovation-kss.com/working-with-us/innovator-hub/"
      }
    ]
  },
  {
    "id": "AC-006",
    "name": "HealthTech Hub Africa",
    "geography": "Africa",
    "category": "AC",
    "focus": "Supports health technology ventures seeking to strengthen public health systems through government and ecosystem partnerships.",
    "themes": [
      "Accelerator",
      "public health",
      "implementation"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://thehealthtech.org/the-accelerator/"
      }
    ]
  },
  {
    "id": "EC-004",
    "name": "Africa CDC",
    "geography": "Africa",
    "category": "EC",
    "focus": "Digital health infrastructure, interoperability, primary-care transformation and data sovereignty.",
    "themes": [
      "Health systems",
      "interoperability"
    ],
    "sources": [
      {
        "label": "Digital health and data sovereignty",
        "url": "https://africacdc.org/news-item/digital-health-systems-and-data-sovereignty/"
      },
      {
        "label": "PHC framework",
        "url": "https://africacdc.org/download/primary-health-care-digitalization-framework-2026/"
      }
    ]
  },
  {
    "id": "EC-005",
    "name": "Clinton Health Access Initiative (CHAI)",
    "geography": "LMICs",
    "category": "EC",
    "focus": "In partnership with Unitaid, scaling access to cervical screening and precancer treatment.",
    "themes": [
      "Cervical prevention",
      "implementation"
    ],
    "sources": [
      {
        "label": "Unitaid/CHAI project",
        "url": "https://unitaid.org/project/access-to-cervical-cancer-prevention-and-treatment/"
      }
    ]
  },
  {
    "id": "EC-007",
    "name": "EHAI (CATCH Study)",
    "geography": "Nigeria",
    "category": "EC",
    "focus": "Research project examining tampon-based HPV sampling in collaboration with partners; a clinical research example, not a routine screening service.",
    "themes": [
      "Cervical prevention",
      "research",
      "self-collection"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.ehainigeria.org/catch-study-project/"
      }
    ]
  },
  {
    "id": "EC-006",
    "name": "Gavi, the Vaccine Alliance",
    "geography": "eligible countries",
    "category": "EC",
    "focus": "Supports country HPV immunisation programmes through government and partner delivery.",
    "themes": [
      "HPV vaccination",
      "primary prevention"
    ],
    "sources": [
      {
        "label": "2026 country implementation example",
        "url": "https://www.gavi.org/news/media-room/papua-new-guinea-launches-hpv-vaccination-protect-girls-cervical-cancer"
      }
    ]
  },
  {
    "id": "EC-008",
    "name": "International Agency for Research on Cancer (IARC)",
    "geography": "global",
    "category": "EC",
    "focus": "Cancer research agency contributing evidence and recommendations on prevention and early detection, including cervical screening.",
    "themes": [
      "Cervical prevention",
      "evidence",
      "guidelines"
    ],
    "sources": [
      {
        "label": "Source",
        "url": "https://www.iarc.who.int/cancer-type/cervical-cancer/"
      }
    ]
  },
  {
    "id": "EC-003",
    "name": "NICRAT",
    "geography": "Nigeria",
    "category": "EC",
    "focus": "National cancer research, treatment and coordination; co-launched 2025 cervical screening guidelines with task force.",
    "themes": [
      "Cancer",
      "screening",
      "research"
    ],
    "sources": [
      {
        "label": "Guidelines launch",
        "url": "https://www.nicrat.gov.ng/15/ntf-cce-and-nicrat-launch-cervical-cancer-screening-guidelines-2025/"
      }
    ]
  },
  {
    "id": "EC-001",
    "name": "WHO Cervical Cancer Elimination Initiative",
    "geography": "global",
    "category": "EC",
    "focus": "Policy framework and 90–70–90 global vaccination, screening and treatment targets.",
    "themes": [
      "Cervical prevention",
      "policy"
    ],
    "sources": [
      {
        "label": "WHO initiative",
        "url": "https://www.who.int/initiatives/cervical-cancer-elimination-initiative"
      }
    ]
  },
  {
    "id": "EC-002",
    "name": "World Economic Forum Global Alliance for Women's Health",
    "geography": "global",
    "category": "EC",
    "focus": "Research, investment mobilisation, awareness and collaboration.",
    "themes": [
      "Collaboration",
      "women’s health"
    ],
    "sources": [
      {
        "label": "Alliance",
        "url": "https://initiatives.weforum.org/global-alliance-for-womens-health/home"
      }
    ]
  }
];
