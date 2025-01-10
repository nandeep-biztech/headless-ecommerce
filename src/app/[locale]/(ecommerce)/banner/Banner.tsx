"use client";
import { fetchStaticBlock } from "@/actions/widget";
import BannerSlider from "@/components/BannerSlider";
import RenderHtml from "@/components/RenderHtml";
import { WidgetAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";
import BannerSkeleton from "./BannerSkeleton";

const Banner = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bannerDetails, setBannerDetails] = useState<WidgetAPI.Banner[]>([]);
  const [staticDetails, setStaticDetails] = useState<string | null>(null);
  const envVariables = process.env.NEXT_PUBLIC_STORE_DETAILS;
  console.log(envVariables);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const bannerResponse = await fetchStaticBlock("bannerSlider");
      setLoading(false);

      if (bannerResponse) {
        setBannerDetails(bannerResponse.banners || []);
        setStaticDetails(bannerResponse.staticDetails || null);
      }
    };

    setIsMobile(window.innerWidth < 768);
    fetchData();
  }, []);
  return (
    <>
      {loading ? (
        <BannerSkeleton />
      ) : (
        <>
          {bannerDetails.length > 0 && (
            <section className="banner-slider">
              <div className="banner-container">
                <BannerSlider
                  bannerDetails={bannerDetails}
                  type="banner"
                  sliderClassName="swiper banner-slider"
                  isMobile={isMobile}
                />
              </div>
            </section>
          )}
          {staticDetails && <RenderHtml htmlContent={staticDetails} />}
        </>
      )}
    </>
  );
};

export default Banner;
