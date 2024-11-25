import { Navigation } from "swiper/modules";
import { SwiperOptions } from "swiper/types";

const swiperConfig: SwiperOptions = {
  navigation: true,
  modules: [Navigation],
  spaceBetween: 30,
  loop: true,
  slidesPerView: 2,
  speed: 1800,
  breakpoints: {
    1024: { slidesPerView: 4 },
    1200: { slidesPerView: 5 },
    1600: { slidesPerView: 6 },
  },
};

export default swiperConfig;
