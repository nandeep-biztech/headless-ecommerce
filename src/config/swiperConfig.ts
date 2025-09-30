import {
  Autoplay,
  FreeMode,
  EffectFade,
  Navigation,
  Thumbs,
  Pagination,
  Virtual,
} from "swiper/modules";
import { SwiperOptions } from "swiper/types";

export type BannerSwiperKeys = "banner" | "brandedBanner";

type BannerSwiperConfig = Record<BannerSwiperKeys, SwiperOptions>;

const swiperConfig: SwiperOptions = {
  navigation: true,
  modules: [Navigation, Virtual],
  spaceBetween: 30,
  slidesPerView: 1,
  speed: 1800,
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
      slidesPerView: 2,
    },
  },
};

const bannerSwiperConfig: BannerSwiperConfig = {
  banner: {
    slidesPerView: 1,
    modules: [Pagination, Autoplay, EffectFade],
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    speed: 3000,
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
  speed: 1800,
  effect: "fade",
  fadeEffect: { crossFade: true },
  loop: true,
};

const productDetailThumbnailConfig: SwiperOptions = {
  navigation: true,
  spaceBetween: 10,
  slidesPerView: 4,
  freeMode: true,
  watchSlidesProgress: true,
  modules: [FreeMode, Navigation, Thumbs],
  breakpoints: {
    768: {
      slidesPerView: 6,
      direction: "vertical",
    },
  },
};

export {
  brandedProductSwiperConfig,
  bannerSwiperConfig,
  productDetailMainGalleryConfig,
  productDetailThumbnailConfig,
};
export default swiperConfig;
