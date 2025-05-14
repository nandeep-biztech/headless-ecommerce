"use client";

import { useEffect } from "react";

const PrintTrigger = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.print();
    }, 500); // Delay to prevent re-triggering

    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  return null; // No UI needed, just triggers print
};

export default PrintTrigger;
