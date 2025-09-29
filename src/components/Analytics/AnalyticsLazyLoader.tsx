"use client";

import {
  AnalyticsProvider,
  HeaderScripts,
  NoScriptProvider,
} from "headless-analytics-scripts";
import Script from "next/script";
import { useCallback, useState } from "react";
import { useUserActivity } from "@/hooks/useUserActivity";

interface AnalyticsWrapperProps {
  headerHtml: string;
  gaId: string;
  metaPixelId: string;
  adWordsId: string;
  locale: string;
}

// Shared lazy loading logic using common hook
function useAnalyticsLazyLoading() {
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  const handleUserActivity = useCallback(() => {
    setShouldLoadAnalytics(true);
  }, []);

  const hasTriggered = useUserActivity(handleUserActivity);

  return shouldLoadAnalytics || hasTriggered;
}

// Component for head scripts
export function AnalyticsHeadScripts({
  headerHtml,
  gaId,
  metaPixelId,
  adWordsId,
  locale,
}: AnalyticsWrapperProps) {
  const shouldLoadAnalytics = useAnalyticsLazyLoading();

  return (
    <>
      <HeaderScripts html={headerHtml} Script={Script} />
      {shouldLoadAnalytics && (
        <AnalyticsProvider
          gaId={gaId}
          metaPixelId={metaPixelId}
          adWordsId={adWordsId}
          Script={Script}
          locale={locale}
        />
      )}
    </>
  );
}

// Component for body scripts
export function AnalyticsBodyScripts({ metaPixelId }: { metaPixelId: string }) {
  const shouldLoadAnalytics = useAnalyticsLazyLoading();

  return shouldLoadAnalytics ? (
    <NoScriptProvider metaPixelId={metaPixelId} />
  ) : null;
}