"use client";

import { ReCaptchaProvider } from "next-recaptcha-v3";
import { useState, useEffect, ReactNode } from "react";

interface OptimizedReCaptchaProviderProps {
  reCaptchaKey: string;
  children: ReactNode;
}

const OptimizedReCaptchaProvider = ({
  reCaptchaKey,
  children,
}: OptimizedReCaptchaProviderProps) => {
  const [shouldLoadReCaptcha, setShouldLoadReCaptcha] = useState(false);

  useEffect(() => {
    // Only load reCAPTCHA when forms are actually interacted with
    const loadReCaptchaOnFormInteraction = (event: Event) => {
      const target = event.target as HTMLElement;
      // Check if the interaction is with a form element
      if (
        target &&
        (target.tagName === "FORM" ||
          target.closest("form") ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.closest("[data-recaptcha-trigger]"))
      ) {
        setShouldLoadReCaptcha(true);
      }
    };

    // Load reCAPTCHA after significant user engagement (longer delay)
    const timeoutId = setTimeout(() => {
      setShouldLoadReCaptcha(true);
    }, 10000); // Load after 10 seconds if no form interaction

    const events = ["focus", "click", "input"];
    events.forEach((event) => {
      document.addEventListener(event, loadReCaptchaOnFormInteraction, {
        passive: true,
      });
    });

    return () => {
      clearTimeout(timeoutId);
      events.forEach((event) => {
        document.removeEventListener(event, loadReCaptchaOnFormInteraction);
      });
    };
  }, []);

  // If reCAPTCHA key is not provided, render children without provider
  if (!reCaptchaKey) {
    return <>{children}</>;
  }

  // If reCAPTCHA should not be loaded yet, render children without provider
  if (!shouldLoadReCaptcha) {
    return <>{children}</>;
  }

  return (
    <ReCaptchaProvider
      reCaptchaKey={reCaptchaKey}
      async={true}
      defer={true}
      nonce={undefined}
    >
      {children}
    </ReCaptchaProvider>
  );
};

export default OptimizedReCaptchaProvider;
