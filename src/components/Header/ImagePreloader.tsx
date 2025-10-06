import { useEffect } from "react";

const ImagePreloader = () => {
  useEffect(() => {
    // Preload critical header images
    const imagesToPreload = [
      "/images/icons/wishlist.svg",
      "/images/icons/cart.svg",
      "/images/icons/quote-icon.svg",
      "/images/icons/user.svg",
    ];

    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return null; // This component doesn't render anything
};

export default ImagePreloader;
