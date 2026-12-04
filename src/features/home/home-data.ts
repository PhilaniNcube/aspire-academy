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
  location: "Nkandla, Joe Slovo West",
} as const;

export const HEADER_NAV: NavItem[] = [
  { label: "Our purpose", href: "#purpose" },
  { label: "What we do", href: "#programmes" },
  { label: "Community", href: "#community" },
];

export const HERO_CONTENT = {
  eyebrow: "A LOCAL ACADEMY WITH A WIDER HORIZON",
  titleStart: "Every learner has a future",
  titleEmphasis: "worth reaching for.",
  lead: "At Aspire to Be Beyond Ambitions Academy, children and young people in Nkandla find support to keep learning, set their sights higher and take their next step.",
  primaryCta: { label: "Explore our programmes", href: "#programmes" },
  secondaryCta: { label: "Why we’re here", href: "#purpose" },
  photoQuoteLine1: "Small steps.",
  photoQuoteLine2: "A bigger horizon.",
  photoLocation: "NKANDLA · JOE SLOVO WEST",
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
    "In rural and disadvantaged communities, ambition is everywhere — but access to support can be harder to find. Aspire to Be Beyond Ambitions Academy exists to help bridge that gap for children and youth around Nkandla.",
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
