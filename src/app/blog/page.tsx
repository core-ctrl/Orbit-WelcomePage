import type { Metadata } from "next";
import { BLOG_THEMES } from "@content/pages";
import { SITE_META } from "@content/site";
import Glyph from "@/components/Glyph";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical discoveries, experiments, product articles, and engineering insights from Orbit — coming soon.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <div className="blog-page">
    <section className="subpage-hero blog-hero"><div className="subpage-copy"><p className="eyebrow">THE ORBIT JOURNAL · COMING SOON</p><h1>Notes from<br/>the <em>work.</em></h1><p>Technical discoveries, experiments and product thinking from the people building Orbit.</p><a href={SITE_META.githubOrgUrl} target="_blank" rel="noopener noreferrer" className="text-action">Follow the work on GitHub <Glyph name="arrow-up-right" className="h-4 w-4"/></a></div><div className="blog-art cyan-plate"><span className="journal-glyph">O<span>.</span></span><p className="plate-caption">A journal for things we learned while building</p></div></section>
    <section className="subpage-content blog-content"><div className="blog-lead"><p className="eyebrow">FIRST ENTRIES IN PROGRESS</p><h2>Ideas worth<br/><em>writing down.</em></h2></div><div className="theme-list">{BLOG_THEMES.map((theme) => <article key={theme.index} className="theme-row"><span>{theme.index}</span><div><h3>{theme.title}</h3><p>{theme.description}</p></div><span className="theme-mark" aria-hidden="true">↗</span></article>)}</div></section>
  </div>;
}
