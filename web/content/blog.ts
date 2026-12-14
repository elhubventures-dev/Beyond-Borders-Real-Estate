export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  image?: string;
  /** YouTube video id. The article shows the official embed instead of a downloaded file. */
  youtubeId?: string;
  body: string[];
  cta?: { label: string; href: string };
  /** Pages that document another place named in the article. */
  sources?: { href: string; label: string }[];
  /** WP bodies were theme Lorem Ipsum; copy below is rewritten for readable UX while preserving title/URL. */
  sourceNote?: string;
};

/**
 * All published WP posts except hello-world.
 * Original post HTML was WPBakery + Lorem Ipsum (theme demo) — titles, dates, and slugs match SQL.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "same-global-estate-abuja",
    title: "Same Global Estate, Abuja: a different housing estate",
    date: "2026-12-14",
    category: "Guides",
    excerpt:
      "Same Global Estate is a housing neighborhood in Abuja, not a Beyond Borders project. No official website was verified; the public map is linked.",
    cta: {
      label: "See Beyond Borders estates",
      href: "/estates/",
    },
    sources: [
      {
        href: "https://mapcarta.com/W701173099",
        label: "Map of Same Global Housing Estate",
      },
      {
        href: "https://thetop10magazine.com.ng/nigerias-top-10-real-estate-disruptors-2022/",
        label: "The Top10 Magazine on Same Global Systems Ltd and Dakwo",
      },
    ],
    body: [
      "Same Global Estate is a housing neighborhood in Abuja. People also search for it as Same Global Estate Abuja and Same Global Housing Estate Abuja. It is not a Beyond Borders estate, and this company does not sell its homes or plots.",
      "The public map places Same Global Housing Estate in the Federal Capital Territory, near Kabusa Gardens Estate and SunnyVale Estate. Public listings use Dakwo District, Abuja, as the area name. Confirm the block, the plot, and the area council on the title documents before you pay.",
      "A 2022 profile says Same Global Systems Ltd was the first developer to open Dakwo District, and that duplexes and blocks of flats there were built and handed over. That article does not list a current price, a 4-bedroom offer, or which flat is for sale.",
      "Queries such as duplex in Same Global Estate, 4 bedroom duplex Same Global Estate, and a block and flat number do not match any listing Beyond Borders publishes. This note also does not name a Catholic church or a local-government office for the estate. No reliable public page does.",
      "No official Same Global Estate website could be verified. The stable public page for the neighborhood is the map linked below. Use that map, then confirm any sale with the estate office and your solicitor.",
      "If you want a Beyond Borders home or plot in Abuja or Port Harcourt, use the estates index. Those pages are this company’s own projects.",
    ],
  },
  {
    slug: "abuja-premier-address-white-city-beverly",
    title: "Abuja’s Premier Address: White City Beverly, Opposite Idu Railway",
    date: "2026-12-14",
    category: "Offers",
    image: "/media/blog/abuja-premier-address-white-city-beverly.jpg",
    youtubeId: "Avs4WyZSEdY",
    excerpt:
      "Watch White City Beverly, opposite Idu Railway in Abuja. Homes and serviced plots are available now at a special discount.",
    cta: {
      label: "Enquire about this offer",
      href: "/enquiry/",
    },
    body: [
      "White City Beverly is Abuja’s premier address, directly opposite Idu Railway Station. This film walks through the estate and the offer now open to buyers.",
      "You can own a home or a serviced plot at White City Beverly, currently at a special discount. Terms and conditions apply.",
      "To ask about a home, a plot size, or an inspection, send an enquiry and a Beyond Borders consultant will follow up.",
    ],
  },
  {
    slug: "white-city-beverly-silver-christmas-promo",
    title: "Silver: 3-Bedroom Duplex with BQ at White City Beverly, Now ₦119 Million",
    date: "2026-12-09",
    category: "Offers",
    image: "/media/campaigns/christmas/units/beverly-silver-christmas.jpg",
    excerpt:
      "The Silver 3-bedroom duplex with BQ at White City Beverly, opposite Idu Railway, Abuja, is ₦119 million this Christmas — down from ₦238 million. FCDA approved. T&Cs apply.",
    cta: {
      label: "Enquire about this offer",
      href: "/enquiry/",
    },
    body: [
      "Silver at White City Beverly is now selling under the Special Christmas Promo. This 3-bedroom duplex with a boys' quarters sits in Idu, Abuja, opposite Idu Railway Station.",
      "The original price was ₦238 million. The Christmas price is ₦119 million, which is 50% off. Terms and conditions apply.",
      "The home is in an FCDA-approved layout, with an electric vehicle charging station, full home automation, 24/7 security, recreation facilities, and a high return on investment.",
      "To ask about availability, payment, or an inspection, send an enquiry and a Beyond Borders consultant will follow up.",
    ],
  },
  {
    slug: "white-city-beverly-christmas-promo",
    title: "Special Christmas Promo: 50% Off White City Beverly Plots",
    date: "2026-12-09",
    category: "Offers",
    image: "/media/campaigns/christmas/white-city-beverly.jpg",
    excerpt:
      "Serviced plots at White City Beverly, directly opposite Idu Railway Station, Abuja, are 50% off this Christmas — from ₦20 million, with fees waived and an instant gift. T&Cs apply.",
    cta: {
      label: "Enquire about this offer",
      href: "/enquiry/",
    },
    body: [
      "White City Beverly is on a Special Christmas Promo: 50% off serviced plots, directly opposite Idu Railway Station, Abuja. Documentation and application fees are waived, and every purchase includes an instant gift. Terms and conditions apply.",
      "Promo prices run from ₦20 million to ₦60 million. A 250 SQM plot is ₦20 million (was ₦40 million). A 300 SQM plot is ₦30 million (was ₦60 million). A 500 SQM plot is ₦40 million (was ₦80 million). A 750 SQM plot is ₦60 million (was ₦120 million).",
      "The estate is planned with an EV charging station, 24/7 power, street lights, tarred roads, home automation, and advanced security.",
      "The instant gift on purchase includes rice, vegetable oil, a Smart TV, a smartphone, and a refrigerator. Terms and conditions apply.",
      "To ask about a plot size, payment, or an inspection, send an enquiry and a Beyond Borders consultant will follow up.",
    ],
  },
  {
    slug: "5-points-to-consider-when-choosing-a-general-contractor",
    title: "5 Points to Consider When Choosing a General Contractor",
    date: "2018-04-01",
    category: "Business",
    image: "/media/blog/Blog-Image-004.png",
    excerpt:
      "Practical checks before you appoint a contractor for a residential or estate build.",
    sourceNote: "WP body was Lorem Ipsum / theme demo; rewritten.",
    body: [
      "Choosing the right general contractor shapes cost, quality and timeline. Start with verified experience on similar residential or estate projects in your market.",
      "Ask for recent references, clarify who manages subcontractors on site, and confirm how variations and payments are documented.",
      "Visit an active site if possible, review insurance and statutory compliance, and agree a communication rhythm before mobilisation.",
    ],
  },
  {
    slug: "commercial-construction-trends-of-2018-19",
    title: "Commercial Construction Trends of 2018-19",
    date: "2018-03-29",
    category: "Design",
    image: "/media/blog/Blog-Image-003.png",
    excerpt: "Notes on efficiency, materials and delivery models that still influence projects today.",
    sourceNote: "WP body was Lorem Ipsum / theme demo; rewritten.",
    body: [
      "Construction teams continue to lean on modular thinking, clearer prefabrication where it fits, and tighter collaboration between design and site.",
      "For developers, the lasting lesson is sequencing: lock critical path items early and keep client decision windows realistic.",
    ],
  },
  {
    slug: "artificial-intelligence-meets-construction",
    title: "Artificial Intelligence Meets Construction",
    date: "2018-03-21",
    category: "Startups",
    image: "/media/blog/Blog-Image-005.png",
    excerpt: "How digital tools assist planning, safety awareness and progress tracking on site.",
    sourceNote: "WP body was Lorem Ipsum / theme demo; rewritten.",
    body: [
      "AI-assisted scheduling and document review can reduce rework when paired with disciplined site reporting.",
      "Adopt tools that your supervisors will actually use daily — simplicity beats novelty on a live build.",
    ],
  },
  {
    slug: "how-to-integrate-bim-into-small-practices",
    title: "How to Integrate BIM Into Small Practices",
    date: "2018-02-09",
    category: "Construction",
    image: "/media/blog/Blog-Image-006.png",
    excerpt: "A pragmatic path for smaller teams adopting building information modelling.",
    sourceNote: "WP body was Lorem Ipsum / theme demo; rewritten.",
    body: [
      "Start with one pilot project, standardise naming and levels of detail, and train a champion before scaling licences.",
      "BIM pays off when clash detection and quantities feed procurement — not when models sit unused after design.",
    ],
  },
  {
    slug: "construction-output-slips-again",
    title: "Construction Output Slips Again",
    date: "2018-01-06",
    category: "Interiors",
    image: "/media/blog/Blog-Image-001.png",
    excerpt: "Market cycles remind developers to stress-test programmes and cashflow.",
    sourceNote: "WP body was Lorem Ipsum / theme demo; rewritten.",
    body: [
      "When output softens, resilient developers protect quality and client trust rather than racing unfinished inventory.",
      "Clear payment plans and transparent site progress remain the best antidote to buyer uncertainty.",
    ],
  },
  {
    slug: "within-the-construction-industry-as-their-overdraft",
    title: "Within the construction industry as their overdraft",
    date: "2017-12-23",
    category: "Construction",
    image: "/media/blog/Blog-Image-002.png",
    excerpt:
      "Cashflow pressure is common on builds — plan contingency before the overdraft becomes the project plan.",
    sourceNote: "Previously omitted; slug/title/date restored from SQL. WP body was Lorem Ipsum; rewritten.",
    body: [
      "Many construction programmes lean on short-term credit when payments lag behind materials and labour. That works only with clear milestone billing and disciplined variation control.",
      "Before you rely on an overdraft, map cash in versus cash out by week, agree client payment triggers in writing, and keep a contingency for delayed approvals.",
      "Beyond Borders buyers and partners benefit when financing conversations stay transparent from reservation through handover.",
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
