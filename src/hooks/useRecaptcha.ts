import { useCallback, useEffect } from "react";
import { useUserActivity } from "./useUserActivity";

// Global type for grecaptcha
declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string }
      ) => Promise<string>;
    };
    recaptchaLoaded?: boolean;
    recaptchaSiteKey?: string;
    recaptchaInitialized?: boolean;
  }
}

export const useRecaptcha = (
  siteKey?: string,
  isPrintingPage: boolean = false
) => {
  const generateRecaptchaToken = async (action: string): Promise<string> => {
    // Check if we're on client side and reCAPTCHA is loaded
    if (
      typeof window === "undefined" ||
      !window.recaptchaLoaded ||
      !window.grecaptcha ||
      !window.recaptchaSiteKey
    ) {
      console.warn("reCAPTCHA not loaded yet, skipping token generation");
      return "";
    }

    try {
      const token = await window.grecaptcha.execute(window.recaptchaSiteKey, {
        action,
      });
      return token;
    } catch (error) {
      console.error("reCAPTCHA token generation failed:", error);
      return "";
    }
  };

  // Load script function
  const loadScript = useCallback(() => {
    if (!siteKey) return;

    // Check if script already exists
    const existingScript = document.querySelector('script[src*="recaptcha"]');
    if (existingScript) {
      if (window.grecaptcha) {
        window.grecaptcha.ready(() => {
          window.recaptchaLoaded = true;
        });
      }
      return;
    }

    // Create and load script
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      if (window.grecaptcha) {
        window.grecaptcha.ready(() => {
          window.recaptchaLoaded = true;
          // Execute a dummy action to show it's being used
          window.grecaptcha
            .execute(siteKey, { action: "page_view" })
            .catch(() => {
              // Ignore errors for dummy execution
            });
        });
      }
    };

    script.onerror = () => {
      console.error("Failed to load reCAPTCHA script");
    };

    document.head.appendChild(script);
  }, [siteKey]);

  // Initialize reCAPTCHA state
  useEffect(() => {
    // Check if we're on client side
    if (typeof window === "undefined") {
      return;
    }

    // Prevent multiple initializations
    if (window.recaptchaInitialized || isPrintingPage || !siteKey) {
      return;
    }

    window.recaptchaInitialized = true;
    window.recaptchaSiteKey = siteKey;
  }, [siteKey, isPrintingPage]);

  // Use user activity hook at top level - only if we should load reCAPTCHA
  const shouldLoad =
    siteKey && !isPrintingPage && typeof window !== "undefined";
  const conditionalCallback = useCallback(() => {
    if (shouldLoad) {
      loadScript();
    }
  }, [shouldLoad, loadScript]);

  useUserActivity(conditionalCallback); // No fallback timer

  return {
    generateRecaptchaToken,
    isReCaptchaLoaded:
      typeof window !== "undefined" ? window.recaptchaLoaded || false : false,
  };
};
