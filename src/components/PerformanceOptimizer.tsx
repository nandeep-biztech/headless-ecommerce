"use client";

import { useEffect } from "react";

/**
 * Performance optimization component for mobile LCP improvements
 */
const PerformanceOptimizer = () => {
  useEffect(() => {
    // Preload critical images on mobile
    const preloadCriticalImages = () => {
      const criticalImages = document.querySelectorAll(
        'img[data-priority="true"]'
      );
      criticalImages.forEach((img) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = img.getAttribute("src") || "";
        document.head.appendChild(link);
      });
    };

    // Optimize scroll performance
    const optimizeScroll = () => {
      let ticking = false;
      const updateScroll = () => {
        // Add any scroll optimizations here
        ticking = false;
      };

      const requestTick = () => {
        if (!ticking) {
          requestAnimationFrame(updateScroll);
          ticking = true;
        }
      };

      window.addEventListener("scroll", requestTick, { passive: true });
      return () => window.removeEventListener("scroll", requestTick);
    };

    // Initialize optimizations
    preloadCriticalImages();
    const cleanupScroll = optimizeScroll();

    return () => {
      cleanupScroll();
    };
  }, []);

  return null; // This component doesn't render anything
};

export default PerformanceOptimizer;
