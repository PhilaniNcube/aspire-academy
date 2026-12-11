export interface NavItem {
  label: string;
  href: string;
}

export interface ImpactStat {
  value: string;
  label: string;
}

export interface ProgrammeItem {
  number: string;
  category: string;
  title: string;
  description: string;
  tag: string;
  accent: "blue" | "amber" | "crimson";
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: string;
  feature?: boolean;
}

export const SITE_BRAND = {
  shortTitleTop: "ASPIRE TO BE BEYOND",
  shortTitleBottom: "AMBITIONS ACADEMY",
  fullName: "Aspire to Be Beyond Ambitions Academy",
  acronym: "ATBA",
  motto: "Equipping mankind for an everlasting future",
  npoNumber: "316-739",
  pboNumber: "930091934",
} as const;

export const ANNOUNCEMENT_BAR = {
  lead: "Learning close to home.",
  highlight: "Possibility without limits.",
  location: "Port Elizabeth, Eastern Cape",
} as const;

export const HEADER_NAV: NavItem[] = [
  { label: "Our purpose", href: "#purpose" },
  { label: "What we do", href: "#programmes" },
  { label: "Gallery", href: "#gallery" },
  { label: "Community", href: "#community" },
];

export const HERO_CONTENT = {
  eyebrow: "A LOCAL ACADEMY WITH A WIDER HORIZON",
  titleStart: "Every learner has a future",
  titleEmphasis: "worth reaching for.",
  lead: "At Aspire to Be Beyond Ambitions Academy, children and young people in Port Elizabeth at large find support to keep learning, set their sights higher and take their next step.",
  primaryCta: { label: "Explore our programmes", href: "#programmes" },
  secondaryCta: { label: "Why we’re here", href: "#purpose" },
  photoQuoteLine1: "Small steps.",
  photoQuoteLine2: "A bigger horizon.",
  photoLocation: "PORT ELIZABETH · EASTERN CAPE",
  badgeLine1: "Aspire",
  badgeLine2: "Higher",
  verticalCaption: "SINCE 2023 · NPO 316-739",
  scrollCue: "SCROLL TO SEE WHAT’S POSSIBLE",
} as const;

export const IMPACT_INTRO = {
  eyebrow: "GROWING WITH OUR COMMUNITY",
  copy: "Grounded in local needs. Focused on what comes next.",
} as const;

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: "2023",
    label: "The year the academy was established",
  },
  {
    value: "99.9%",
    label: "Reported pass rate among afternoon programme learners",
  },
  {
    value: "25",
    label: "Learners enrolled in the Second Chance Matric Programme",
  },
  {
    value: "4",
    label: "Community members in an accredited building course",
  },
];

export const PURPOSE_CONTENT = {
  eyebrow: "ROOTED HERE, REACHING FURTHER",
  titleStart: "Education should make",
  titleEmphasis: "more possible.",
  paragraphs: [
    "In rural and disadvantaged communities, ambition is everywhere — but access to support can be harder to find. Aspire to Be Beyond Ambitions Academy exists to help bridge that gap for children and youth across Port Elizabeth.",
    "Our mission is to equip young people to pursue their ambitions through education and training. We meet learners where they are, then help them keep moving.",
  ],
  pillars: [
    "Learner-centred support",
    "Practical pathways",
    "Community-led growth",
  ],
} as const;

export const PROGRAMMES_HEADER = {
  eyebrow: "SUPPORT FOR THE NEXT STEP",
  title: "One learner. Many ways forward.",
  note: "From the classroom to career choices, we help make a next step feel within reach.",
} as const;

export const PROGRAMMES: ProgrammeItem[] = [
  {
    number: "01",
    category: "ACADEMY",
    title: "Afternoon learning",
    description:
      "A steady place to ask questions, practise what was taught and grow confidence beyond the school day.",
    tag: "TUTORING & ACADEMIC SUPPORT",
    accent: "blue",
  },
  {
    number: "02",
    category: "PATHWAYS",
    title: "A second chance",
    description:
      "Support for young people returning to complete their matric and open up their next chapter.",
    tag: "SECOND CHANCE MATRIC",
    accent: "amber",
  },
  {
    number: "03",
    category: "FUTURES",
    title: "A path into work",
    description:
      "Career guidance and practical training help young people see where their strengths can take them.",
    tag: "GUIDANCE & SKILLS DEVELOPMENT",
    accent: "crimson",
  },
];

export const ROOM_TO_LEARN_CONTENT = {
  eyebrow: "THE WORK BEHIND THE AMBITION",
  titleStart: "Room to learn.",
  titleEmphasis: "People who care.",
  lead: "A good learning space is more than a desk and a lesson. It is the chance to try again, ask for help and discover what you can do with the right support around you.",
  cardTitleLine1: "Learn",
  cardTitleLine2: "together.",
  cardCaption: "PATIENT SUPPORT, ONE STEP AT A TIME.",
  checklist: [
    "Afternoon tutoring and academic support",
    "Guidance for education and career choices",
    "Community awareness and skills development",
  ],
} as const;

export const GALLERY_CONTENT = {
  eyebrow: "MOMENTS THAT MOVE US FORWARD",
  titleStart: "The academy,",
  titleEmphasis: "as it really looks.",
  note: "Lessons, gatherings and small celebrations from our year together. Select a photograph to see it larger.",
} as const;

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/academy-9.jpeg",
    alt: "Academy community members standing together on stage with gift bags after a celebration",
    caption: "A community to celebrate with",
    category: "Community",
    feature: true,
  },
  {
    src: "/images/academy-2.jpeg",
    alt: "Two women smiling over tea and sandwiches at a community gathering",
    caption: "Tea, sandwiches and good company",
    category: "Community",
  },
  {
    src: "/images/academy-6.jpeg",
    alt: "A keynote speaker at a wooden podium beside a projection screen",
    caption: "A keynote worth listening to",
    category: "Gatherings",
  },
  {
    src: "/images/academy-11.jpeg",
    alt: "Community members singing and celebrating together in a hall",
    caption: "Celebrating together",
    category: "Community",
  },
  {
    src: "/images/academy-3.jpeg",
    alt: "Learners seated in rows listening during an academy event",
    caption: "A room full of learners",
    category: "Learning",
  },
  {
    src: "/images/academy-10.jpeg",
    alt: "An audience seated in a hall watching a speaker on stage",
    caption: "Every seat matters",
    category: "Gatherings",
  },
  {
    src: "/images/academy-14.jpeg",
    alt: "Community members gathered under a shelter to hand out parcels",
    caption: "Support that reaches further",
    category: "Outreach",
  },
  {
    src: "/images/academy-15.jpeg",
    alt: "Three women standing together in graduation gowns",
    caption: "A next step, earned",
    category: "Recognition",
  },
  {
    src: "/images/academy-13.jpeg",
    alt: "Framed certificates of appreciation arranged on a table",
    caption: "Recognising the people behind the work",
    category: "Recognition",
  },
];

export const COMMUNITY_SKILLS_CONTENT = {
  eyebrow: "LEARNING THAT REACHES BEYOND SCHOOL",
  titleStart: "Skills build confidence — and ",
  titleEmphasis: "new possibilities.",
  paragraphs: [
    "Education can take many forms. Alongside learner support, the academy connects community members with practical development opportunities.",
    "Four community members are currently participating in an accredited building and construction course — a practical path to build skills for the future.",
  ],
  cta: { label: "Talk with the academy", href: "#contact" },
} as const;

export const FINAL_CTA_CONTENT = {
  eyebrow: "THE NEXT STEP STARTS HERE",
  titleStart: "Let’s help more young people ",
  titleEmphasis: "move forward.",
  cta: { label: "Connect with ATBA", href: "#contact" },
} as const;

export const REGISTRATION_FORM = {
  label: "Download registration form",
  href: "/documents/registration-form.pdf",
  downloadName: "ATBA-registration-form.pdf",
} as const;

export const CONTACT_DETAILS = {
  addressLine1: "Ilithalethu Community Pre-School Building",
  addressLine2: "32568 Ntlane Street, Nkandla, Joe Slovo West, 6220",
  phoneDisplay: "067 058 5412",
  phoneHref: "tel:+27670585412",
  email: "Ithimnamlamli273@gmail.com",
  emailHref: "mailto:Ithimnamlamli273@gmail.com",
  bankName: "First National Bank (FNB)",
  accountNumber: "63215534248",
  accountHolder: "Aspire To Be Beyond Ambitions Academy",
} as const;
