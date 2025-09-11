"use client";

import { AnalyticsProvider, HeaderScripts } from "headless-analytics-scripts";
import Script from "next/script";

interface AnalyticsWrapperProps {
  headerHtml: string;
  gaId: string;
  metaPixelId: string;
  adWordsId: string;
  locale: string;
}

export default function AnalyticsWrapper({
  headerHtml,
  gaId,
  metaPixelId,
  adWordsId,
  locale,
}: AnalyticsWrapperProps) {
  return (
    <>
      <HeaderScripts html={headerHtml} Script={Script} />
      <AnalyticsProvider
        gaId={gaId}
        metaPixelId={metaPixelId}
        adWordsId={adWordsId}
        Script={Script}
        locale={locale}
      />
    </>
  );
}
