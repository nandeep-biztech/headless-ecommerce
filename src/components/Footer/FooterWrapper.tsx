"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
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
  const [shouldLoadFooter, setShouldLoadFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShouldLoadFooter(true);
      window.removeEventListener("scroll", onScroll);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return shouldLoadFooter ? (
    <Footer settings={settings} localDomains={localDomains} />
  ) : (
    <FooterSkeleton />
  );
}
