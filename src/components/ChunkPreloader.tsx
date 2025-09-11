"use client";

import { useEffect } from "react";

export default function ChunkPreloader() {
  useEffect(() => {
    // Preload critical chunks after page load
    const preloadCriticalChunks = () => {
      // Preload common chunks that are likely to be used
      const criticalChunks: string[] = [
        // Add specific chunk names that are commonly used
        // These will be determined after analyzing the build
      ];

      criticalChunks.forEach((chunkName) => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.href = `/_next/static/chunks/${chunkName}`;
        document.head.appendChild(link);
      });
    };

    // Preload after a short delay to not block initial render
    const timer = setTimeout(preloadCriticalChunks, 2000);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
