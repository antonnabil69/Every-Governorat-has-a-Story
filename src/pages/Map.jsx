import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MAP_HOTSPOTS } from "../components/Explore/RealisticMap.jsx";
import { governorates } from "../data.js";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";
import MapStage from "../components/Explore/MapStage.jsx";
import ExplorePanel from "../components/Explore/ExplorePanel.jsx";

export default function MapPage() {
  const navigate = useNavigate();

  const [zoom, setZoom] = useState(1);

  const [entering, setEntering] = useState(null);
  const enterTimerRef = useRef(null);
  const [selectedId, setSelectedId] = useState(null);
  const selectedGov = governorates.find((g) => g.id === selectedId) || null;

  const rootRef = useRef(null);

  function handleSelect(govId) {
    setSelectedId(govId);
  }

  function handleBack() {
    setSelectedId(null);
  }

  function handleMapEnter(govId, spotId = govId) {
    if (enterTimerRef.current) return;
    if (prefersReducedMotion()) {
      navigate(`/governorate/${govId}`);
      return;
    }
    const spot = MAP_HOTSPOTS[spotId] || MAP_HOTSPOTS[govId];
    setZoom(1);
    setEntering({ x: spot.x, y: spot.y });
    enterTimerRef.current = setTimeout(() => {
      enterTimerRef.current = null;
      navigate(`/governorate/${govId}`);
    }, 1050);
  }

  useEffect(() => {
    setEntering(null);
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(".map-stage-wrap", { scale: 0.97, opacity: 0, duration: 0.9, ease: "power3.out" });
      gsap.from(".map-details-col", { y: 18, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.15, clearProps: "transform,opacity" });
      gsap.from(".map-controls", { y: 14, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.4 });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} dir="ltr" className="relative bg-sand h-[calc(100dvh-4.125rem)] overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 h-full px-2.5 sm:px-4 py-3 sm:py-4">
        <MapStage zoom={zoom} setZoom={setZoom} entering={entering} selectedId={selectedId} onSelect={handleMapEnter} />
        <ExplorePanel selectedId={selectedId} selectedGov={selectedGov} onPick={handleSelect} onBack={handleBack} />
      </div>
    </div>
  );
}
