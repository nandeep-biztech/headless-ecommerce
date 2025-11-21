"use client";
import React, { useState } from "react";
import LogoHome from "./LogoHome";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import SearchBar from "@/components/SearchBar";
import HelpHome from "./HelpHome";

const HeaderHomeStatic = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [scrolled] = useState(false);
  const { storeURL } = useLocalization();

  const logoUrl = "/images/Headless_logo.png"; // Fallback logo URL

  return (
    <>
      <header id="headerTop">
        <div
          className={`top-header bg-white ${
            scrolled
              ? "z-[999] fixed top-0 left-0 right-0 animate-[fadeInDown_0.48s_both] shadow-[0_0_17px_-1px_rgba(133,_133,_133,_0.30)]"
              : ""
          }`}
        >
          <div className="container mx-auto">
            <div className="top-header-content flex flex-wrap justify-between py-4 md:py-[22px]">
              <div className="w-full flex flex-wrap justify-between items-center">
                <LogoHome
                  type="desktop"
                  src={logoUrl}
                  setNavbarOpen={() => setIsNavbarOpen((prev) => !prev)}
                  homeLink={`${storeURL}${ROUTES.HOME}`}
                  imageAlt="Headless Logo"
                />
                <SearchBar />
                <HelpHome type="desktop" />
              </div>
            </div>
          </div>
        </div>
        {isNavbarOpen && (
          <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
        )}
      </header>
    </>
  );
};

export default HeaderHomeStatic;
