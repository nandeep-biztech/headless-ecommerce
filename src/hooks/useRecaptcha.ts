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

export const useRecaptcha = () => {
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

  const loadRecaptcha = (siteKey: string, isPrintingPage: boolean = false) => {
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

    // Load script after page load and user interaction
    const loadScript = () => {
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
    };

    // Load on first user interaction (click, scroll, keypress) or after delay
    let loaded = false;
    const loadOnInteraction = () => {
      if (!loaded) {
        loaded = true;
        loadScript();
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

    // Fallback: load after 5 seconds if no interaction
    // setTimeout(() => {
    //   if (!loaded) {
    //     loaded = true;
    //     loadScript();
    //     // Remove event listeners
    //     document.removeEventListener("click", loadOnInteraction);
    //     document.removeEventListener("scroll", loadOnInteraction);
    //     document.removeEventListener("keypress", loadOnInteraction);
    //     document.removeEventListener("touchstart", loadOnInteraction);
    //   }
    // }, 5000);
  };

  return {
    generateRecaptchaToken,
    isReCaptchaLoaded:
      typeof window !== "undefined" ? window.recaptchaLoaded || false : false,
    loadRecaptcha,
  };
};
