"use client";

import { useEffect } from "react";

/**
 * Loads Font Awesome CSS asynchronously after first paint so it does not
 * block LCP. Icons may have a brief FOUC on first load.
 */
export default function FontAwesomeStylesheet() {
  useEffect(() => {
    import("@/app/fontawesome/all.min.css");
  }, []);
  return null;
}
