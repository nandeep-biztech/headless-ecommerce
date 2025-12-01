"use client";
import { WidgetAPI } from "headless-api-wrapper-types";

import { SwiperContentSlider } from "headless-ui-components/Utilities";
import { HeaderBanner } from "headless-ui-components/Header";
import { useEffect, useState } from "react";
import { headerOfferBarSwiperConfig } from "@/config/swiperConfig";

interface HeaderSliderProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
}

const HeaderSlider = ({ headerData }: HeaderSliderProps) => {
  const [visibleSlides, setVisibleSlides] = useState<WidgetAPI.SellItem[]>([]);

  const handleSlideClose = (slideId: number) => {
    setVisibleSlides((prev) =>
      prev.filter((slide) => slide.ruleId !== slideId)
    );
  };

  const getHeaderSlides = (data: WidgetAPI.GetHeaderInfoResponse) => {
    if (!data?.data?.sell) return [];

    return visibleSlides.map((slide) => ({
      id: slide.ruleId,
      Component: HeaderBanner,
      props: {
        sell: slide,
        onClose: () => handleSlideClose(slide.ruleId),
      },
    }));
  };

  const headerSlides = getHeaderSlides(headerData);

  useEffect(() => {
    // Initialize visible slides when headerData changes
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
