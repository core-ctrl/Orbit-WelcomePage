import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEGAL_DOCUMENTS, getLegalDoc } from "@content/legal";
import { SITE_META } from "@content/site";

export function generateStaticParams() {
  return LEGAL_DOCUMENTS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) {
    return { title: "Not Found" };
  }
  return {
    title: doc.title,
    description: `${doc.subtitle} (Draft template — not legal advice.)`,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);

  if (!doc) {
    notFound();
  }

  return (
    <section
      data-surface="light"
      className="min-h-[80vh] border-b border-[var(--line-16)] bg-[var(--paper)] pt-28 pb-20 text-[var(--ink)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="border-x border-[var(--line-08)] px-4 py-8 sm:px-8">
          <div className="legal-masthead">
            <div><p className="font-mono text-xs uppercase tracking-[.16em]">ORBIT / LEGAL</p><h1 className="font-display text-5xl font-extrabold tracking-[-.05em] sm:text-7xl">{doc.title}</h1><p>{doc.subtitle}</p></div>
            <div className="legal-seal" aria-hidden="true"><span>DRAFT</span><i>O</i><small>REVIEW BEFORE USE</small></div>
          </div>
          {/* Mandatory Draft Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-[var(--ink)] bg-[var(--paper)] px-4 py-3">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-2.5 w-2.5 bg-[var(--signal)]" aria-hidden="true" />
              <span>DRAFT — NOT LEGAL ADVICE</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-64)]">
              Last updated: {doc.lastUpdated}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Section Anchor Nav */}
            <aside className="lg:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
                LEGAL SCAFFOLD / SECTIONS
              </p>
              <ul className="mt-4 space-y-2 border-t border-[var(--line-08)] pt-4">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-mono text-xs text-[var(--fg-64)] transition-colors hover:text-[var(--ink)]"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[var(--line-08)] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
                  OTHER DOCUMENTS
                </p>
                <ul className="mt-3 space-y-1.5">
                  {LEGAL_DOCUMENTS.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/legal/${other.slug}`}
                        className={`font-mono text-xs ${
                          other.slug === doc.slug
                            ? "font-semibold text-[var(--ink)] underline underline-offset-4"
                            : "text-[var(--fg-64)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {other.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Document Body */}
            <article className="lg:col-span-8">
              <div className="mt-10 space-y-8 border-t border-[var(--line-16)] pt-8">
                {doc.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 border-b border-[var(--line-08)] pb-8 last:border-b-0"
                  >
                    <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-3">
                      {section.body.map((para) => (
                        <p
                          key={para}
                          className="text-sm leading-relaxed text-[var(--fg-64)]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <p className="mt-8 border border-[var(--line-16)] p-4 font-mono text-xs text-[var(--ink)]">
                Bracketed <code>[CONFIRM]</code> fields must be reviewed and
                finalized before publishing as binding legal terms. Contact:{" "}
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="underline underline-offset-4"
                >
                  {SITE_META.email}
                </a>
                .
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
