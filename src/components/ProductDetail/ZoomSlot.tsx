"use client";

import { useProductZoom } from "./ProductZoomContext";

const ZOOM_SCALE = 2.8;

export default function ZoomSlot() {
  const { zoomImage, isZooming, position } = useProductZoom();

  if (!zoomImage) return null;

  return (
    <div
      className={`hidden lg:block absolute top-0 left-0 w-full aspect-square border rounded-xl bg-white shadow-xl transition-opacity duration-300 ${
        isZooming ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{
        backgroundImage: `url(${zoomImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${ZOOM_SCALE * 100}%`,
        backgroundPosition: `${position.x}% ${position.y}%`,
        zIndex: 20,
      }}
    />
  );
}