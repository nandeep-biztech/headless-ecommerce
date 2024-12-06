import { Navigation, Pagination } from "swiper/modules";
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

const brandedBannerSwiperConfig: SwiperOptions = {
  ...swiperConfig,
  navigation: false,
  modules: [Pagination],
  spaceBetween: 0,
  pagination: { clickable: true },
  slidesPerView: 1,
  breakpoints: {},
};

export { brandedProductSwiperConfig, brandedBannerSwiperConfig };
export default swiperConfig;
