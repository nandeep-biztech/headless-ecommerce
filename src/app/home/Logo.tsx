"use client";
import { useLogoContext } from "@/contexts/LogoContext";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface LogoProps {
  src: string;
  type: string;
  homeLink: string;
  imageAlt: string;
}

const Logo = ({ src, type, imageAlt, homeLink }: LogoProps) => {
  const { setNavbarOpen } = useLogoContext();
  return type == "desktop" ? (
    <div className="flex items-center gap-x-2">
      <div
        tabIndex={0}
        className="Hamburger Icon me-2 text-xl xl:hidden"
        onClick={() => setNavbarOpen()}
      >
        <i className="fa-solid fa-bars"></i>
      </div>
      <div className="logo">
        <Link title={imageAlt} href={homeLink}>
          <Image
            src={src}
            width="176"
            height="48"
            alt={imageAlt}
            title={imageAlt}
            className="max-w-32 md:max-w-44"
            priority
            fetchPriority="high"
          />
        </Link>
      </div>
    </div>
  ) : (
    <div className="xl:hidden flex justify-between items-center py-3">
      <Link title={imageAlt} href={homeLink}>
        <Image
          src={src}
          width="176"
          height="48"
          alt={imageAlt}
          title={imageAlt}
          className="max-w-32 md:max-w-44"
          priority
          fetchPriority="high"
        />
      </Link>
      <button title="Close Navbar" onClick={() => setNavbarOpen()}>
        <i className="fa fa-close text-xl"></i>
      </button>
    </div>
  );
};

export default Logo;
