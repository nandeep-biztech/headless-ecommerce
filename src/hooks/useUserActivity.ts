"use client";

import { useEffect, useState } from "react";

// Common hook for tracking user activity and triggering callbacks
export const useUserActivity = (
  callback: () => void,
  fallbackDelay?: number
) => {
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    // Check if we're on client side
    if (typeof window === "undefined") {
      return;
    }

    // Prevent multiple triggers
    if (hasTriggered) {
      return;
    }

    // Load on first user interaction or after delay
    let loaded = false;
    const loadOnInteraction = () => {
      if (!loaded && !hasTriggered) {
        loaded = true;
        setHasTriggered(true);
        callback();

        // Remove all event listeners after first interaction
        document.removeEventListener("click", loadOnInteraction);
        document.removeEventListener("scroll", loadOnInteraction);
        document.removeEventListener("keypress", loadOnInteraction);
        document.removeEventListener("keydown", loadOnInteraction);
        document.removeEventListener("keyup", loadOnInteraction);
        document.removeEventListener("touchstart", loadOnInteraction);
        document.removeEventListener("touchend", loadOnInteraction);
        document.removeEventListener("touchmove", loadOnInteraction);
        document.removeEventListener("mousedown", loadOnInteraction);
        document.removeEventListener("mouseup", loadOnInteraction);
        document.removeEventListener("mousemove", loadOnInteraction);
        document.removeEventListener("mouseenter", loadOnInteraction);
        document.removeEventListener("mouseleave", loadOnInteraction);
        document.removeEventListener("mouseover", loadOnInteraction);
        document.removeEventListener("mouseout", loadOnInteraction);
        document.removeEventListener("change", loadOnInteraction);
        document.removeEventListener("input", loadOnInteraction);
        document.removeEventListener("submit", loadOnInteraction);
      }
    };

    // Add comprehensive user activity listeners
    document.addEventListener("click", loadOnInteraction, { passive: true });
    document.addEventListener("scroll", loadOnInteraction, { passive: true });
    document.addEventListener("keypress", loadOnInteraction, { passive: true });
    document.addEventListener("keydown", loadOnInteraction, { passive: true });
    document.addEventListener("keyup", loadOnInteraction, { passive: true });
    document.addEventListener("touchstart", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("touchend", loadOnInteraction, { passive: true });
    document.addEventListener("touchmove", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("mousedown", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("mouseup", loadOnInteraction, { passive: true });
    document.addEventListener("mousemove", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("mouseenter", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("mouseleave", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("mouseover", loadOnInteraction, {
      passive: true,
    });
    document.addEventListener("mouseout", loadOnInteraction, { passive: true });
    document.addEventListener("change", loadOnInteraction, { passive: true });
    document.addEventListener("input", loadOnInteraction, { passive: true });
    document.addEventListener("submit", loadOnInteraction, { passive: true });

    // Fallback: trigger after specified delay if no interaction (only if delay is provided)
    let fallbackTimer: NodeJS.Timeout | null = null;
    if (fallbackDelay) {
      fallbackTimer = setTimeout(() => {
        if (!loaded && !hasTriggered) {
          loaded = true;
          setHasTriggered(true);
          callback();

          // Remove all event listeners
          document.removeEventListener("click", loadOnInteraction);
          document.removeEventListener("scroll", loadOnInteraction);
          document.removeEventListener("keypress", loadOnInteraction);
          document.removeEventListener("keydown", loadOnInteraction);
          document.removeEventListener("keyup", loadOnInteraction);
          document.removeEventListener("touchstart", loadOnInteraction);
          document.removeEventListener("touchend", loadOnInteraction);
          document.removeEventListener("touchmove", loadOnInteraction);
          document.removeEventListener("mousedown", loadOnInteraction);
          document.removeEventListener("mouseup", loadOnInteraction);
          document.removeEventListener("mousemove", loadOnInteraction);
          document.removeEventListener("mouseenter", loadOnInteraction);
          document.removeEventListener("mouseleave", loadOnInteraction);
          document.removeEventListener("mouseover", loadOnInteraction);
          document.removeEventListener("mouseout", loadOnInteraction);
          document.removeEventListener("change", loadOnInteraction);
          document.removeEventListener("input", loadOnInteraction);
          document.removeEventListener("submit", loadOnInteraction);
        }
      }, fallbackDelay);
    }

    // Cleanup function
    return () => {
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
      }
      document.removeEventListener("click", loadOnInteraction);
      document.removeEventListener("scroll", loadOnInteraction);
      document.removeEventListener("keypress", loadOnInteraction);
      document.removeEventListener("keydown", loadOnInteraction);
      document.removeEventListener("keyup", loadOnInteraction);
      document.removeEventListener("touchstart", loadOnInteraction);
      document.removeEventListener("touchend", loadOnInteraction);
      document.removeEventListener("touchmove", loadOnInteraction);
      document.removeEventListener("mousedown", loadOnInteraction);
      document.removeEventListener("mouseup", loadOnInteraction);
      document.removeEventListener("mousemove", loadOnInteraction);
      document.removeEventListener("mouseenter", loadOnInteraction);
      document.removeEventListener("mouseleave", loadOnInteraction);
      document.removeEventListener("mouseover", loadOnInteraction);
      document.removeEventListener("mouseout", loadOnInteraction);
      document.removeEventListener("change", loadOnInteraction);
      document.removeEventListener("input", loadOnInteraction);
      document.removeEventListener("submit", loadOnInteraction);
    };
  }, [callback, fallbackDelay]);

  return hasTriggered;
};
