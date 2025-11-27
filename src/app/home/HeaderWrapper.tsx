"use client";
import { WidgetAPI } from "headless-api-wrapper-types";
import React, { useEffect, useState } from "react";
import HeaderSlider from "./HeaderSlider";
import Header from "./Header";
import { useLogoContext } from "@/contexts/LogoContext";
import { Store } from "@/types/common.types";
import ImagePreloader from "@/components/Header/ImagePreloader";

interface HeaderWrapperProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeURL: string;
  storeConfigurations: Store[];
}

const HeaderWrapper = ({
  headerData,
  storeURL,
  storeConfigurations,
}: HeaderWrapperProps) => {
  const { isNavbarOpen, isDrawerOpen } = useLogoContext();
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    if (window.innerWidth > 1280) {
      setScrolled(window.scrollY > 180);
    } else {
      setScrolled(window.scrollY > 100);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDrawerOpen || isNavbarOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isDrawerOpen, isNavbarOpen]);
  return (
    <>
      <header id="headerTop">
        <HeaderSlider headerData={headerData} />
        <div
          className={`top-header bg-white ${
            scrolled
              ? "z-[999] fixed top-0 left-0 right-0 animate-[fadeInDown_0.48s_both] shadow-[0_0_17px_-1px_rgba(133,_133,_133,_0.30)]"
              : ""
          }`}
        >
          <Header
            headerData={headerData}
            storeURL={storeURL}
            storeConfigurations={storeConfigurations}
          />
        </div>
        {isNavbarOpen && (
          <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
        )}
      </header>
      <ImagePreloader />
    </>
  );
};

export default HeaderWrapper;
