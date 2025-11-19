"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function BannerSliderHome() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");

    // Set initial
    setIsMobile(mq.matches);

    // Listener for resize
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);

    return () => mq.removeEventListener("change", handler);
  }, []);

  // SSR: Before hydration, render nothing → avoids mismatch
  if (isMobile === null) return null;

  const desktopImg = "/images/banner_2x.jpg";
  const mobileImg = "/images/Group_7546_1_.jpg";

  const imageSrc = isMobile ? mobileImg : desktopImg;

  return (
    <section
      className={`relative w-full ${
        isMobile ? "h-[450px]" : "h-[600px]"
      } overflow-hidden`}
    >
      {/* Background image */}
      <Image
        src={imageSrc}
        alt="Offer Banner"
        className="absolute inset-0 w-full h-full object-cover"
        width={isMobile ? 750 : 3840}
        height={isMobile ? 450 : 1216}
        priority
        fetchPriority="high"
      />

      {/* Text Content */}
      <div className="relative z-10 flex flex-col justify-center h-full container mx-auto px-4">
        <p className="bg-white text-primary uppercase text-xs md:text-sm font-medium inline-block px-2 py-1 tracking-widest mb-1">
          Special Offer
        </p>

        <h1 className="text-3xl xl:text-5xl 2xl:text-6xl font-semibold mb-3">
          Shop Our Bestsellers
        </h1>

        <p className="text-lg xl:text-2xl mb-8">
          Exclusive offer get up to 20% OFF this week
        </p>

        <Link
          href="/"
          className="btn-common btn-primary w-fit block transition-all duration-300"
        >
          Shop Now
        </Link>
      </div>

      {/* Gradient overlay (optional) */}
      <div className="absolute inset-0 bg-black/10"></div>
    </section>
  );
}
