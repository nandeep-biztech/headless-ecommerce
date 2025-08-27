"use client";

export const useScrollTop = () => {
  const handleScrollToTop = (identifierId: string, offset: number = 200) => {
    const element = document.getElementById(identifierId);

    if (element) {
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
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
  };

  return {
    handleScrollToTop,
  };
};
