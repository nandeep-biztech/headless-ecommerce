"use client";
import { WidgetAPI, WishlistAPI } from "headless-api-wrapper-types";
import { HeaderBanner, Logo } from "headless-ui-components/Header";
import { SwiperContentSlider } from "headless-ui-components/Utilities";
import Cookies from "js-cookie";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState, useTransition } from "react";
import { Autoplay } from "swiper/modules";
import { SwiperOptions } from "swiper/types";
import AccountInfo from "./Header/AccountInfo";
import SearchBar from "./SearchBar";
import dynamic from "next/dynamic";
import MegaMenuSkeleton from "./MegaMenu/MegaMenuSkeleton";
import CurrencyLanguageSkeleton from "./Header/CurrencyLanguageSkeleton";
import HelpSkeleton from "./Header/HelpSkeleton";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { useCartDetails } from "@/contexts/CartContext";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { currencyConfig } from "@/utils/validation";

const NavBar = dynamic(() => import("./Header/NavBar"), {
  ssr: false,
  loading: () => <MegaMenuSkeleton />,
});
const MiniCart = dynamic(
  () => import("@/app/[locale]/(ecommerce)/cart/Minicart"),
  {
    ssr: false,
  }
);
const Help = dynamic(
  () => import("headless-ui-components/Header").then((mod) => mod.Help),
  {
    ssr: false,
    loading: () => <HelpSkeleton />,
  }
);
const CurrencySelection = dynamic(
  () => import("headless-ui-components/Header").then((mod) => mod.CurrencySelection),
  {
    ssr: false,
  }
);
const LanguageSelection = dynamic(
  () => import("headless-ui-components/Header").then((mod) => mod.LanguageSelection),
  {
    ssr: false,
    loading: () => <CurrencyLanguageSkeleton />,
  }
);

interface Props {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  currentLocale: string;
}

const Header = ({ headerData, currentLocale }: Props) => {
  const router = useRouter();
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [visibleSlides, setVisibleSlides] = useState<WidgetAPI.SellItem[]>([]);
  const { storeURL } = useContext(LocalizationContext);
  const { setWishlistCount, setWishlistItems } = useWishlistContext();
  const { isLoggedIn } = useCustomerInfo();
  const { generateCartId, refetchCartDetails } = useCartDetails();
  const [megaMenuData, setMegaMenuData] =
    useState<WidgetAPI.MegaMenuResponse | null>(null);
  const [, startTransition] = useTransition();
  const [selectedCurrency, setSelectedCurrency] = useState<string>(
    Cookies.get("CURRENT_CURRENCY") || ""
  );

  const handleScroll = () => {
    if (window.innerWidth > 1280) {
      setScrolled(window.scrollY > 180);
    } else {
      setScrolled(window.scrollY > 100);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchWishlistCount = async () => {
      try {
        const response: WishlistAPI.WishlistCountResponse = await fetchClient
          .endpoint(API_ROUTES.GET_WISHLIST_COUNT)
          .get();
          setWishlistCount(response.data?.count ?? null);
          setWishlistItems(response.data?.sku ?? []);
      } catch (error) {
        console.error("Failed to fetch wishlist count:", error);
      }
    };

    if (isLoggedIn) fetchWishlistCount();
  }, [setWishlistCount, isLoggedIn, setWishlistItems]);

  const handleLanguageSelection = (languageCode: string) => {
    const currentPath = window.location.pathname;
    const newPath = updatePathWithLanguage(currentPath, languageCode);
    router.push(newPath);
    window.location.href = newPath;
  };

  const updatePathWithLanguage = (
    currentPath: string,
    languageCode: string
  ) => {
    const regex = /^\/[a-z]{2}(\/|$)/;
    const match = regex.exec(currentPath);
    return match?.[0]
      ? currentPath.replace(/^\/[a-z]{2}/, `/${languageCode}`)
      : `/${languageCode}${currentPath}`;
  };

  const handleCurrencySelection = (currencyCode: string, reloadPage: boolean = true, refetchCart: boolean = false) => {
    startTransition(() => {
      Cookies.set("CURRENT_CURRENCY", currencyCode, { path: "/", expires: 365 });
      setSelectedCurrency(currencyCode);
    });
  
    (async () => {
      try {
        const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
        await fetchClient
          .endpoint(API_ROUTES.CHANGE_CURRENCY)
          .post({ currencyCode, cartId });
  
          if (reloadPage) {
            window.location.reload();
          } else if (refetchCart) {
            await refetchCartDetails();
          }
      } catch (error) {
        console.error(error);
      }
    })();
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

  const handleSlideClose = (slideId: number) => {
    setVisibleSlides((prev) =>
      prev.filter((slide) => slide.ruleId !== slideId)
    );
  };

  useEffect(() => {
    // Initialize visible slides when headerData changes
    if (headerData?.data?.sell) {
      setVisibleSlides(headerData.data.sell);
    }
  }, [headerData]);

  const headerSlides = getHeaderSlides(headerData);
  const swiperConfig: SwiperOptions = {
    autoplay: { delay: 3000, disableOnInteraction: false },
    speed: 2800,
    modules: [Autoplay],
    slidesPerView: 1,
    loop: true,
  };

  const languageData = headerData?.data?.language ?? {
    available: [],
    defaultStoreCode: "",
  };
  const currencyData = headerData?.data?.currency ?? {
    available: [],
    default: "",
  };
  if (!Cookies.get("CURRENT_CURRENCY")) {
    handleCurrencySelection(currencyData.default, false, true);
  }

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    (async () => {
      if (!cartId) {
        await generateCartId();
      }
    })();
  }, [generateCartId]);

  useEffect(() => {
    (async () => {
      const response: WidgetAPI.MegaMenuResponse = await fetchClient
        .endpoint(API_ROUTES.GET_MEGA_MENU)
        .get();
      if (response?.status === "success") {
        setMegaMenuData(response);
      }
    })();
  }, []);

  useEffect(() => {
    if (!Cookies.get("CURRENT_CURRENCY")) {
      Cookies.set(
        "CURRENT_CURRENCY",
        currencyData.default ?? currencyConfig.default,
        { path: "/", expires: 365 }
      );
    }
  }, [currencyData.default]);

  return (
    <>
      <header>
        <SwiperContentSlider
          slides={headerSlides}
          config={swiperConfig}
          className="mySwiper static"
        />
        <div
          className={`top-header bg-white ${
            scrolled
              ? "z-[999] fixed top-0 left-0 right-0 animate-[fadeInDown_0.48s_both] shadow-[0_0_17px_-1px_rgba(133,_133,_133,_0.30)]"
              : ""
          }`}
        >
          <div className="container mx-auto">
            <div className="top-header-content flex flex-wrap justify-between py-4 md:py-[22px]">
              <div className="w-full flex flex-wrap justify-between items-center">
                <Logo
                  ImageComponent={Image}
                  LinkComponent={Link}
                  type="desktop"
                  src={headerData?.data?.logo?.image ?? ""}
                  setNavbarOpen={() => setIsNavbarOpen((prev) => !prev)}
                  homeLink={`${storeURL}${ROUTES.HOME}`}
                  imageAlt={headerData?.data?.logo?.imageAlt ?? ""}
                />
                <SearchBar />
                <Help
                  ImageComponent={Image}
                  type="desktop"
                  contactInfo={
                    headerData?.data?.contactInfo ?? { number: "", email: "" }
                  }
                />
                <div className="flex items-center">
                  <div className="hidden xl:flex items-center gap-x-4 *:pe-4 *:border-r">
                    <LanguageSelection
                      ImageComponent={Image}
                      LinkComponent={Link}
                      type="desktop"
                      language={languageData}
                      currentLocale={currentLocale}
                      onLanguageSelect={handleLanguageSelection}
                    />
                    <CurrencySelection
                      currency={currencyData}
                      LinkComponent={Link}
                      type="desktop"
                      onCurrencySelect={handleCurrencySelection}
                      selectedCurrency={selectedCurrency}
                      homeLink={`${storeURL}${ROUTES.HOME}`}
                    />
                  </div>
                  <AccountInfo setIsDrawerOpen={setIsDrawerOpen} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <NavBar
          isNavbarOpen={isNavbarOpen}
          setIsNavbarOpen={setIsNavbarOpen}
          megaMenuData={megaMenuData}
          headerData={headerData}
          currentLocale={currentLocale}
          onLanguageSelect={handleLanguageSelection}
          onCurrencySelect={handleCurrencySelection}
        />
        {isNavbarOpen && (
          <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
        )}
      </header>
      <MiniCart isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
};

export default Header;
