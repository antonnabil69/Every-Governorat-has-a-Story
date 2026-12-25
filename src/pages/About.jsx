import AboutHero from "../components/About/AboutHero.jsx";
import AboutWhoWeAre from "../components/About/AboutWhoWeAre.jsx";
import AboutValues from "../components/About/AboutValues.jsx";
import AboutStories from "../components/About/AboutStories.jsx";
import AboutCta from "../components/About/AboutCta.jsx";

export default function About() {
  return (
    <div className="bg-cream">
      <AboutHero />
      <AboutWhoWeAre />
      <AboutValues />
      <AboutStories />
      <AboutCta />
    </div>
  );
}
