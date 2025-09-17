"use client";

export const useScrollTop = () => {
  const handleScrollToTop = (identifierId: string, offset: number = 200) => {
    // Use requestAnimationFrame to prevent forced reflow
    requestAnimationFrame(() => {
      const element = document.getElementById(identifierId);

      if (element) {
        // Batch DOM reads to prevent forced reflow
        const elementRect = element.getBoundingClientRect();
        const elementPosition = elementRect.top + window.scrollY;
        // Calculate the position with offset
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      } else {
        // Fallback: scroll to top of page if element not found
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    });
  };

  return {
    handleScrollToTop,
  };
};
