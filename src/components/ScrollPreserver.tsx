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

  useEffect(() => {
    const currentPath = pathname + searchParams.toString();

    // Only proceed if the path actually changed
    if (currentPath !== lastPathRef.current) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        handleScrollToTop("headerTop", 0);
      }, 100);

      lastPathRef.current = currentPath;
    }
  }, [pathname, searchParams, handleScrollToTop]);

  return <>{children}</>;
}
