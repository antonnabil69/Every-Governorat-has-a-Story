import {useEffect, useRef, useState} from "react";
import { Navigate, useParams } from "react-router-dom";
import { getLandmark, productsByGovernorate } from "../helpers.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";
import { surfPalette, themeVars } from "../lib/surfPalette.js";
import LandmarkHero from "../components/Landmark/LandmarkHero.jsx";
import LandmarkStory from "../components/Landmark/LandmarkStory.jsx";
import LandmarkGallery from "../components/Landmark/LandmarkGallery.jsx";
import LandmarkProducts from "../components/Landmark/LandmarkProducts.jsx";
import LandmarkLightbox from "../components/Landmark/LandmarkLightbox.jsx";
import LandmarkNotFound from "../components/Landmark/LandmarkNotFound.jsx";

export default function Landmark() {
  const { govId, landmarkId } = useParams();
  const { pick } = useLanguage();
  const heroRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  const found = getLandmark(govId, landmarkId);

  useEffect(() => {
    if (!found || prefersReducedMotion() || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lm-hero-item",
        { opacity: 0, y: 34 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }
      );
      gsap.to(".lm-hero-bg", {
        scale: 1.12,
        duration: 16,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, heroRef);
    return () => ctx.revert();
  }, [found]);

  if (found && found.governorate.id !== govId)
    return <Navigate to={`/governorate/${found.governorate.id}/landmark/${landmarkId}`} replace />;

  if (!found) return <LandmarkNotFound />;

  const { governorate: gov, landmark } = found;
  const palette = surfPalette(gov);
  const vars = themeVars(palette);
  const govName = pick(gov, "name");
  const lmName = pick(landmark, "name");
  const gallery = landmark.gallery?.length ? landmark.gallery : [landmark.image].filter(Boolean);
  const govProducts = productsByGovernorate(gov.id).slice(0, 4);

  return (
    <div className="gov-themed" style={vars}>
      <LandmarkHero gov={gov} landmark={landmark} govName={govName} lmName={lmName} palette={palette} heroRef={heroRef} />
      <LandmarkStory gov={gov} landmark={landmark} govName={govName} lmName={lmName} palette={palette} gallery={gallery} />
      <LandmarkGallery gallery={gallery} lmName={lmName} palette={palette} onOpen={setLightbox} />
      {govProducts.length > 0 && (
        <LandmarkProducts gov={gov} govName={govName} palette={palette} govProducts={govProducts} />
      )}
      {lightbox && (
        <LandmarkLightbox src={lightbox} lmName={lmName} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
}
