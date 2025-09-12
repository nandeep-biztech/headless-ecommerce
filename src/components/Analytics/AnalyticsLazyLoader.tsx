"use client";

import {
  AnalyticsProvider,
  HeaderScripts,
  NoScriptProvider,
} from "headless-analytics-scripts";
import Script from "next/script";
import { useEffect, useState } from "react";

interface AnalyticsWrapperProps {
  headerHtml: string;
  gaId: string;
  metaPixelId: string;
  adWordsId: string;
  locale: string;
}

// Shared lazy loading logic
function useAnalyticsLazyLoading() {
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  useEffect(() => {
    // Check if we're on client side
    if (typeof window === "undefined") {
      return;
    }

    // Load on first user interaction or after delay
    let loaded = false;
    const loadOnInteraction = () => {
      if (!loaded) {
        loaded = true;
        setShouldLoadAnalytics(true);
        // Remove event listeners after first interaction
        document.removeEventListener("click", loadOnInteraction);
        document.removeEventListener("scroll", loadOnInteraction);
        document.removeEventListener("keypress", loadOnInteraction);
        document.removeEventListener("touchstart", loadOnInteraction);
      }
    };

    // Add interaction listeners
    document.addEventListener("click", loadOnInteraction, { passive: true });
    document.addEventListener("scroll", loadOnInteraction, { passive: true });
    document.addEventListener("keypress", loadOnInteraction, { passive: true });
    document.addEventListener("touchstart", loadOnInteraction, {
      passive: true,
    });

    // Fallback: load after 3 seconds if no interaction
    // setTimeout(() => {
    //   if (!loaded) {
    //     loaded = true;
    //     setShouldLoadAnalytics(true);
    //     // Remove event listeners
    //     document.removeEventListener("click", loadOnInteraction);
    //     document.removeEventListener("scroll", loadOnInteraction);
    //     document.removeEventListener("keypress", loadOnInteraction);
    //     document.removeEventListener("touchstart", loadOnInteraction);
    //   }
    // }, 3000);

    // Cleanup function
    return () => {
      document.removeEventListener("click", loadOnInteraction);
      document.removeEventListener("scroll", loadOnInteraction);
      document.removeEventListener("keypress", loadOnInteraction);
      document.removeEventListener("touchstart", loadOnInteraction);
    };
  }, []);

  return shouldLoadAnalytics;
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
