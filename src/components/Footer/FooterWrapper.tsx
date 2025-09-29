"use client";

import dynamic from "next/dynamic";
import { SettingsAPI } from "headless-api-wrapper-types";

const FooterSkeleton = dynamic(
  () => import("@/components/Footer/FooterSkeleton"),
  { ssr: false }
);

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
  return <Footer settings={settings} localDomains={localDomains} />;
}
