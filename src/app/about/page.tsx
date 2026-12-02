
import type { Metadata } from "next";

import AboutContent from "./about-content";

export const metadata: Metadata = {
  title: "About | Görkem Altun",
  description:
    "Learn more about Görkem Altun, his academic interests, approach to technology, and ongoing work.",
};

export default function AboutPage() {
  return <AboutContent />;
}
