"use client";
import { WidgetAPI } from "headless-api-wrapper-types";
import { SwiperContentSlider } from "headless-ui-components/SwiperSlider";
import { useEffect, useMemo, useState } from "react";
import { offerBarSwiperConfig } from "@/config/swiperConfig";
import { HeaderBanner } from "headless-ui-components/Header";

interface HeaderSliderProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
}

const HeaderSlider = ({ headerData }: HeaderSliderProps) => {
  const [visibleSlides, setVisibleSlides] = useState<WidgetAPI.SellItem[]>([]);

  // Memoize slides so SwiperContentSlider doesn’t re-render unnecessarily
  const headerSlides = useMemo(() => {
    return visibleSlides.map((slide) => ({
      id: slide.ruleId,
      Component: HeaderBanner,
      props: {
        sell: slide,
      },
    }));
  }, [visibleSlides]);

  // Initialize visible slides when headerData changes
  useEffect(() => {
    if (headerData?.data?.sell) {
      setVisibleSlides(headerData.data.sell);
    }
  }, [headerData]);

  return (
    <SwiperContentSlider
      slides={headerSlides}
      config={offerBarSwiperConfig}
      className="mySwiper static bg-[linear-gradient(90deg,_#FF5B23_1.5%,_#EE3B67_29%,_#BB468F_53%,_#775397_100%)]"
    />
  );
};

export default HeaderSlider;
