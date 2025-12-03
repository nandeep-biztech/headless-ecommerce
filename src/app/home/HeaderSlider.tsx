"use client";
import { WidgetAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import { HeaderBanner } from "headless-ui-components/Header";
import { useEffect, useMemo, useState, useCallback } from "react";
import { headerOfferBarSwiperConfig } from "@/config/swiperConfig";

interface HeaderSliderProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
}

const HeaderSlider = ({ headerData }: HeaderSliderProps) => {
  const [visibleSlides, setVisibleSlides] = useState<WidgetAPI.SellItem[]>([]);

  // Prevent recreation on each render
  const handleSlideClose = useCallback((slideId: number) => {
    setVisibleSlides((prev) => prev.filter((slide) => slide.ruleId !== slideId));
  }, []);

  // Memoize slides so SwiperContentSlider doesn’t re-render unnecessarily
  const headerSlides = useMemo(() => {
    return visibleSlides.map((slide) => ({
      id: slide.ruleId,
      Component: HeaderBanner,
      props: {
        sell: slide,
        onClose: () => handleSlideClose(slide.ruleId),
      },
    }));
  }, [visibleSlides, handleSlideClose]);

  // Initialize visible slides when headerData changes
  useEffect(() => {
    if (headerData?.data?.sell) {
      setVisibleSlides(headerData.data.sell);
    }
  }, [headerData]);

  return (
    <SwiperContentSlider
      slides={headerSlides}
      config={headerOfferBarSwiperConfig}
      className="mySwiper static"
    />
  );
};

export default HeaderSlider;
