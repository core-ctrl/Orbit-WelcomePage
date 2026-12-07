export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  scrollId?: string;
}

export const SITE_META = {
  brandName: "Orbit",
  domain: "theorbit.in",
  email: "admin@theorbit.in",
  githubOrgUrl: "https://github.com/TheOrbit-Org",
  principle: "Your tools, your machine, a human in control.",
  // TODO_CONFIRM: Confirm hero eyebrow wording.
  heroEyebrow: "ORBIT — SOFTWARE YOU RUN YOURSELF",
  // TODO_CONFIRM: Confirm hero lead paragraph wording.
  heroLead:
    "Orbit builds independent products for film discovery, observability, human-gated mail, and local cloud deployment — useful software designed to keep people in control.",
  // TODO_CONFIRM: Confirm exact short description for metadata and footer colophon.
  tagline:
    "Independent software products built to be useful, understandable, and human-controlled.",
  // TODO_CONFIRM: Confirm or delete this optional partnership/custom enquiry line shown under About/Vision.
  visionEnquiryLine:
    "For custom architecture or partnership enquiries, write to admin@theorbit.in.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "/#products", scrollId: "products" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
  { label: "What's New", href: "/updates" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_SITEMAP = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
  { label: "What's New", href: "/updates" },
  { label: "Blog", href: "/blog" },
] as const;

export const FOOTER_LEGAL = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Security", href: "/legal/security" },
] as const;
