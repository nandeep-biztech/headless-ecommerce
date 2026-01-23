import {
  FreeMode,
  EffectFade,
  Navigation,
  Thumbs,
  Pagination,
  Virtual,
  Autoplay,
} from "swiper/modules";
import { SwiperOptions } from "swiper/types";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "@/app/custom-swiper.css";

export type BannerSwiperKeys = "banner" | "brandedBanner";

type BannerSwiperConfig = Record<BannerSwiperKeys, SwiperOptions>;

const swiperConfig: SwiperOptions = {
  navigation: true,
  modules: [Navigation, Virtual],
  spaceBetween: 30,
  slidesPerView: 1.2,
  speed: 800,
  breakpoints: {
    768: {
      slidesPerView: 2.3,
    },
    1024: {
      slidesPerView: 3.3,
    },
    1280: {
      slidesPerView: 4.3,
    },
    1400: {
      slidesPerView: 5.3,
    },
    1800: {
      slidesPerView: 6.3,
    },
  },
  virtual: true,
};

const smallContainerSwiperConfig: SwiperOptions = {
  ...swiperConfig,
  slidesPerView: 1.2,
  breakpoints: {
    768: {
      slidesPerView: 2.3,
    },
    1024: {
      slidesPerView: 3.3,
    },
    1280: {
      slidesPerView: 3.3,
    },
    1400: {
      slidesPerView: 5.3,
    },
    1800: {
      slidesPerView: 5.3,
    },
  },
};

const featuredCategoriesSwiperConfig: SwiperOptions = {
  navigation: true,
  modules: [Navigation, Virtual],
  spaceBetween: 30,
  slidesPerView: 1,
  speed: 800,
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
    1280: {
      slidesPerView: 4,
    },
    1400: {
      slidesPerView: 5,
    },
    1800: {
      slidesPerView: 6,
    },
  },
  virtual: true,
};

const brandedProductSwiperConfig: SwiperOptions = {
  ...swiperConfig,
  slidesPerView: 1,
  breakpoints: {
    1280: {
      slidesPerView: 2.3,
    },
  },
};

const bannerSwiperConfig: BannerSwiperConfig = {
  banner: {
    slidesPerView: 1,
    modules: [Pagination, EffectFade],
    speed: 800,
    effect: "fade",
    fadeEffect: { crossFade: true },
    pagination: { clickable: true },
    loop: true,
  },
  brandedBanner: {
    modules: [Pagination, Virtual],
    spaceBetween: 0,
    pagination: { clickable: true },
    slidesPerView: 1,
    breakpoints: {},
    virtual: true,
  },
};

const productDetailMainGalleryConfig: SwiperOptions = {
  modules: [FreeMode, Navigation, Thumbs, EffectFade],
  speed: 800,
  effect: "fade",
  fadeEffect: { crossFade: true },
  loop: true,
};

const productDetailThumbnailConfig: SwiperOptions = {
  navigation: true,
  spaceBetween: 10,
  slidesPerView: 4.3,
  freeMode: true,
  watchSlidesProgress: true,
  modules: [FreeMode, Navigation, Thumbs],
  breakpoints: {
    768: {
      slidesPerView: 6.3,
      direction: "vertical",
    },
    1024: {
      slidesPerView: 4.3,
      direction: "vertical",
    },
    1280: {
      slidesPerView: 6.3,
      direction: "vertical",
    },
  },
};

const offerBarSwiperConfig: SwiperOptions = {
  autoplay: { delay: 3000, disableOnInteraction: false },
  speed: 2800,
  modules: [Autoplay],
  slidesPerView: 1,
  loop: true,
};

export {
  brandedProductSwiperConfig,
  featuredCategoriesSwiperConfig,
  bannerSwiperConfig,
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
  offerBarSwiperConfig,
  smallContainerSwiperConfig
};
export default swiperConfig;
