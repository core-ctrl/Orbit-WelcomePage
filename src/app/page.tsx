import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";

export const metadata: Metadata = {
  title: "Software you run yourself",
  description:
    "Orbit builds independent software products that help people get things done while keeping humans in control.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeExperience />;
}
