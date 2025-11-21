"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useScrollTop } from "@/hooks/useScrollTop";

export default function ScrollPreserver({
  children,
}: {
  children: React.ReactNode;
}) {
  const { handleScrollToTop } = useScrollTop();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPathRef = useRef<string>("");

  const isBrandUrl = (path: string) => {
    return (
      path.startsWith(`/brand`) ||
      path.includes(`/brands/`) ||
      path.includes(`/brand/`) ||
      path.includes(`/brands`)
    );
  };

  useEffect(() => {
    const currentPath = pathname + searchParams.toString();

    // Only proceed if the path actually changed
    if (currentPath !== lastPathRef.current) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Check if pathname is a brand URL
        if (isBrandUrl(pathname)) {
          const brandListElement = document.getElementById("brand-list-layout");

          if (brandListElement) {
            // Check if element is visible in viewport
            const rect = brandListElement.getBoundingClientRect();
            const viewportHeight =
              window.innerHeight || document.documentElement.clientHeight;
            const viewportWidth =
              window.innerWidth || document.documentElement.clientWidth;

            // Check if any part of the element is visible in viewport
            const isInViewport =
              rect.top < viewportHeight &&
              rect.bottom > 0 &&
              rect.left < viewportWidth &&
              rect.right > 0;

            // Only scroll if element is not in viewport
            if (!isInViewport) {
              handleScrollToTop("brand-list-layout", 150);
            }
          } else {
            // If element doesn't exist yet, scroll anyway (it might be loading)
            handleScrollToTop("brand-list-layout", 150);
          }
        } else {
          handleScrollToTop("headerTop", 0);
        }
      }, 100);

      lastPathRef.current = currentPath;
    }
  }, [pathname, searchParams, handleScrollToTop]);

  return <>{children}</>;
}
