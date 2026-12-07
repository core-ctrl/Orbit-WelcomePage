import type { Metadata } from "next";
import Glyph from "@/components/Glyph";

export const metadata: Metadata = {
  title: "About Orbit",
  description:
    "Why Orbit exists: developers building independent, useful software that keeps people in control.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "Make it useful",
    detail: "Start with a real job someone needs to get done. Keep each product focused on that job.",
  },
  {
    number: "02",
    title: "Keep it understandable",
    detail: "Make the important parts visible, so people can see what the software is doing and why.",
  },
  {
    number: "03",
    title: "Leave people in control",
    detail: "People choose where software runs and stay part of the decisions that matter.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-story-page">
      <section className="subpage-hero about-story-hero">
        <div className="subpage-copy">
          <p className="eyebrow">ABOUT ORBIT · WHY WE BUILD</p>
          <h1>We’re developers building <em className="font-script">useful things.</em></h1>
          <p>
            We’re regular developers who want to make software that helps people in the middle of real work. That’s the simple reason Orbit exists.
          </p>
        </div>
        <div className="about-story-art cyan-plate" aria-label="Useful software, made with care">
          <div className="about-art-index"><span>ORBIT / ABOUT</span><span>01—03</span></div>
          <p className="about-art-statement">BUILD<br/><em>WHAT</em><br/>HELPS.</p>
          <div className="about-art-footer"><i/><span>INDEPENDENT PRODUCTS · SHARED INTENT</span></div>
        </div>
      </section>

      <section className="about-reasons">
        <div className="about-reasons-heading">
          <p className="eyebrow">THE REASON BEHIND THE WORK</p>
          <h2>Useful software should make the work easier.</h2>
          <p>
            We build focused products for different needs. Each one stands on its own; they share the way we want software to treat the people using it.
          </p>
        </div>
        <div className="about-principles">
          {principles.map((principle) => (
            <article className="about-principle" key={principle.number}>
              <span>{principle.number}</span>
              <div><h3>{principle.title}</h3><p>{principle.detail}</p></div>
              <Glyph name="arrow-up-right" className="h-4 w-4" />
            </article>
          ))}
        </div>
      </section>

      <section className="about-note">
        <p className="eyebrow">A NOTE FROM THE PEOPLE BUILDING ORBIT</p>
        <p>We’re learning as we build. We’d rather make something clear and genuinely helpful than add features just to make it look bigger.</p>
        <a href="mailto:admin@theorbit.in">Say hello <Glyph name="arrow-up-right" className="h-4 w-4" /></a>
      </section>
    </div>
  );
}
