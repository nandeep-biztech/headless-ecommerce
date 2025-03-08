"use client";

export const useScrollTop = () => {
  const handleScrollToTop = (
    identifierId: string,
    offset: number = 200
  ) => {
    const accountTop = document.getElementById(identifierId);
    if (accountTop) {
      const elementPosition = accountTop.getBoundingClientRect().top + window.scrollY;
       // Calculate the position with offset
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      }); 
    }
  }
  
  return {
    handleScrollToTop
  };
}
