"use client";

import { useEffect } from "react";

/**
 * Loads Swiper CSS asynchronously after first paint so it does not
 * block LCP. Sliders may have a brief FOUC on first load until CSS applies.
 */
export default function SwiperStylesheet() {
  useEffect(() => {
    import("@/app/swiper-styles.css");
  }, []);
  return null;
}
