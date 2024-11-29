import { Navigation } from "swiper/modules";
import { SwiperOptions } from "swiper/types";

const swiperConfig: SwiperOptions = {
  navigation: true,
  modules: [Navigation],
  spaceBetween: 30,
  slidesPerView: 2,
  speed: 1800,
  breakpoints: {
    1024: { slidesPerView: 4 },
    1200: { slidesPerView: 5 },
    1600: { slidesPerView: 6 },
  },
};

const brandedProductSwiperConfig: SwiperOptions = {
  ...swiperConfig,
  slidesPerView: 1,
  breakpoints: {
    1280: {
      slidesPerView: 2,
    },
  },
};

export { brandedProductSwiperConfig };
export default swiperConfig;
