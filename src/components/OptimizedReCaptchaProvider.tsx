"use client";

import { ReCaptchaProvider } from "next-recaptcha-v3";
import { useState, useEffect, ReactNode } from "react";

// Extend Window interface for grecaptcha
declare global {
  interface Window {
    grecaptcha?: any;
  }
}

interface OptimizedReCaptchaProviderProps {
  reCaptchaKey: string;
  children: ReactNode;
}

const OptimizedReCaptchaProvider = ({
  reCaptchaKey,
  children,
}: OptimizedReCaptchaProviderProps) => {
  const [shouldLoadReCaptcha, setShouldLoadReCaptcha] = useState(false);
  const [isRecaptchaReady, setIsRecaptchaReady] = useState(false);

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

  // Check if reCAPTCHA is ready when it should be loaded
  useEffect(() => {
    if (!shouldLoadReCaptcha) return;

    const checkRecaptchaReady = () => {
      if (typeof window !== "undefined" && window.grecaptcha) {
        setIsRecaptchaReady(true);
      } else {
        // Retry after a short delay
        setTimeout(checkRecaptchaReady, 100);
      }
    };

    checkRecaptchaReady();
  }, [shouldLoadReCaptcha]);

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
