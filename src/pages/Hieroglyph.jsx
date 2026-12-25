import HieroglyphIntro from "../components/Hieroglyph/HieroglyphIntro.jsx";
import HieroglyphToolSection from "../components/Hieroglyph/HieroglyphToolSection.jsx";
import HieroglyphVisitLink from "../components/Hieroglyph/HieroglyphVisitLink.jsx";

export default function Hieroglyph() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <HieroglyphIntro />
      <HieroglyphToolSection />
      <HieroglyphVisitLink />
    </section>
  );
}
