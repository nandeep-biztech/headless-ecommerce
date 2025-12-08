"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { SettingsAPI } from "headless-api-wrapper-types";

// Skeleton
const FooterSkeleton = dynamic(
  () => import("@/components/Footer/FooterSkeleton"),
  { ssr: false }
);

// Actual footer (lazy-loaded)
const Footer = dynamic(() => import("@/components/Footer/Footer"), {
  loading: () => <FooterSkeleton />,
  ssr: false,
});

interface FooterWrapperProps {
  settings: SettingsAPI.SettingsResponse;
  localDomains: string[];
}

export default function FooterWrapper({
  settings,
  localDomains,
}: FooterWrapperProps) {
  const pathname = usePathname();

  // Check if we're on the home page (either "/" or "/{locale}")
  const isHomePage = pathname === "/" || /^\/[a-z]{2}$/.test(pathname);

  const [shouldLoadFooter, setShouldLoadFooter] = useState(!isHomePage);

  useEffect(() => {
    // Only apply scroll-based loading on home page
    if (!isHomePage) {
      return;
    }

    const handleScroll = () => {
      setShouldLoadFooter(true);
      window.removeEventListener("scroll", handleScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  return shouldLoadFooter ? (
    <Footer settings={settings} localDomains={localDomains} />
  ) : (
    <FooterSkeleton />
  );
}
