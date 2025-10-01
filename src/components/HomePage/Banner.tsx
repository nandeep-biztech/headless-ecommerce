"use client";

import { useEffect } from "react";
import BannerSkeleton from "./BannerSkeleton";
import { useBannerAndCategory } from "@/hooks/useBannerAndCategory";
import dynamic from "next/dynamic";

const BannerSlider = dynamic(() => import("@/components/BannerSlider"));
const RenderHtml = dynamic(() => import("@/components/RenderHtml"));

const Banner = () => {
  const { bannerDetails, staticDetails, loading, fetchBannerDetails } =
    useBannerAndCategory();

  useEffect(() => {
    fetchBannerDetails();
  }, [fetchBannerDetails]);

  if (loading) return <BannerSkeleton />;

  return (
    <>
      {bannerDetails.length > 0 && (
        <section className="banner-slider">
          <div className="banner-container">
            <BannerSlider
              bannerDetails={bannerDetails}
              type="banner"
              sliderClassName="swiper banner-slider"
            />
          </div>
        </section>
      )}
      {staticDetails && <RenderHtml htmlContent={staticDetails} />}
    </>
  );
};

export default Banner;
