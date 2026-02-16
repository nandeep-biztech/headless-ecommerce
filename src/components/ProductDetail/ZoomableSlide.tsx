"use client";

import { useProductZoom } from "./ProductZoomContext";
import React from "react";
import Image from "next/image";

interface ZoomableSlideProps {
  type: "main" | "thumbnail";
  configuration: {
    divClass: string;
    imageConfig: {
      src: string;
      alt: string;
      title: string;
      imageClass: string;
      width: string;
      height: string;
    };
  };
  distance: number;
  zoomContainerWidth: number;
  zoomContainerHeight: number;
  zoomLensScale: number;
  isMobile: boolean;
}

const ZoomableSlide = ({
  configuration,
  isMobile,
}: ZoomableSlideProps) => {
  const {
    setZoomImage,
    setIsZooming,
    updatePosition,
    preloadImage,
  } = useProductZoom();

  const { divClass, imageConfig } = configuration;

  const width = parseInt(imageConfig.width, 10) || 1;
  const height = parseInt(imageConfig.height, 10) || 1;

  if (isMobile) {
    return (
      <div className={divClass}>
        <Image
          src={imageConfig.src}
          alt={imageConfig.alt}
          width={width}
          height={height}
          className={imageConfig.imageClass}
        />
      </div>
    );
  }

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    updatePosition(x, y);
  };

  return (
    <div
      className={divClass}
      onMouseEnter={() => {
        setZoomImage(imageConfig.src);
        preloadImage(imageConfig.src);
        setIsZooming(true);
      }}
      onMouseLeave={() => setIsZooming(false)}
      onMouseMove={handleMove}
    >
      <Image
        src={imageConfig.src}
        alt={imageConfig.alt}
        width={width}
        height={height}
        className={`${imageConfig.imageClass} pointer-events-none select-none`}
      />
    </div>
  );
};

export default ZoomableSlide;