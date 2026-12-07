type LegalSection = { id: string; heading: string; body: string[] };
type LegalDocument = {
  slug: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
};

const draftSections = (topic: string): LegalSection[] => [
  { id: "overview", heading: "Overview", body: [`This ${topic.toLowerCase()} document is a draft template and must be reviewed and completed before publication.`, "Replace bracketed fields with confirmed information about the relevant Orbit product and its operator."] },
  { id: "information", heading: "Information and use", body: ["[CONFIRM] Describe what information is collected, how it is used, and the choices available to users."] },
  { id: "contact", heading: "Contact", body: ["For questions about this draft, contact admin@theorbit.in."] },
];

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  { slug: "privacy", title: "Privacy policy", subtitle: "A draft privacy policy template", lastUpdated: "Draft", sections: draftSections("Privacy") },
  { slug: "terms", title: "Terms of service", subtitle: "A draft terms template", lastUpdated: "Draft", sections: draftSections("Terms") },
];

export function getLegalDoc(slug: string) {
  return LEGAL_DOCUMENTS.find((document) => document.slug === slug);
}
