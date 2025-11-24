"use client";

import { SettingsAPI, WidgetAPI, WishlistAPI } from "headless-api-wrapper-types";
import { HeaderBanner, Logo } from "headless-ui-components/Header";
import { SwiperContentSlider } from "headless-ui-components/Utilities";
import Cookies from "js-cookie";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState, useTransition } from "react";
import AccountInfo from "./Header/AccountInfo";
import SearchBar from "./SearchBar";
import dynamic from "next/dynamic";
import CurrencyLanguageSkeleton from "./Header/CurrencyLanguageSkeleton";
import HelpSkeleton from "./Header/HelpSkeleton";
import ImagePreloader from "./Header/ImagePreloader";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { useCartDetails } from "@/contexts/CartContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { currencyConfig } from "@/utils/validation";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { generateLanguageHref } from "@/utils/helpers";
import { usePathname } from "next/navigation";
import NavBar from "./Header/NavBar";
import { Store } from "@/types/common.types";
import { headerOfferBarSwiperConfig } from "@/config/swiperConfig";
import ArtistMarketplaceSellYourArt from "./ArtistMarketplace/ArtistMarketplaceSellYourArt";
import { isMobile } from "@/utils/helpers";

const MiniCart = dynamic(() => import("@/components/Cart/Minicart"), {
  ssr: false,
});

const Help = dynamic(
  () => import("headless-ui-components/Header").then((mod) => mod.Help),
  {
    ssr: false,
    loading: () => <HelpSkeleton />,
  }
);

const CurrencySelection = dynamic(
  () =>
    import("headless-ui-components/Header").then(
      (mod) => mod.CurrencySelection
    ),
  {
    ssr: false,
  }
);

const LanguageSelection = dynamic(
  () =>
    import("headless-ui-components/Header").then(
      (mod) => mod.LanguageSelection
    ),
  {
    ssr: false,
    loading: () => <CurrencyLanguageSkeleton />,
  }
);

interface Props {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeConfigurations: Store[];
  settings: SettingsAPI.SettingsResponse;
}

const Header = ({ headerData, storeConfigurations, settings }: Props) => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [visibleSlides, setVisibleSlides] = useState<WidgetAPI.SellItem[]>([]);
  const { storeURL, storeDetails } = useContext(LocalizationContext);
  const { setWishlistCount, setWishlistItems } = useWishlistItems();
  const { isLoggedIn, isLoading } = useCustomerInfo();
  const { refetchCartDetails } = useCartDetails();
  const [megaMenuData, setMegaMenuData] =
    useState<WidgetAPI.MegaMenuResponse | null>(null);
  const [isLoadingMegaMenu, setIsLoadingMegaMenu] = useState(true);
  const [, startTransition] = useTransition();
  const [selectedCurrency, setSelectedCurrency] = useState<string>(
    Cookies.get("CURRENT_CURRENCY") || ""
  );
  const pathname = usePathname();

  // Generate href for language selection
  const getLanguageHref = (item: WidgetAPI.LanguageAvailable) => {
    return generateLanguageHref(
      item,
      pathname,
      storeDetails,
      storeConfigurations
    );
  };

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
    const storageLoggedIn = localStorage.getItem(
      LOCAL_STORAGE_KEY.IS_LOGGED_IN
    );
    if (storageLoggedIn === "true" && !isLoggedIn && !isLoading) {
      refetchCartDetails();
      localStorage.removeItem(LOCAL_STORAGE_KEY.IS_LOGGED_IN);
    }
  }, [isLoggedIn, isLoading]);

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

  const handleCurrencySelection = (
    currencyCode: string,
    reloadPage: boolean = true,
    refetchCart: boolean = false
  ) => {
    startTransition(() => {
      Cookies.set("CURRENT_CURRENCY", currencyCode, {
        path: "/",
        expires: 365,
      });
      setSelectedCurrency(currencyCode);
    });

    (async () => {
      try {
        await fetchClient
          .endpoint(API_ROUTES.CHANGE_CURRENCY)
          .post({ currencyCode });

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

  const languageData = headerData?.data?.language ?? {
    available: [],
    defaultStoreCode: "",
  };
  const currencyData = headerData?.data?.currency ?? {
    available: [],
    default: "",
  };

  useEffect(() => {
    if (isDrawerOpen || isNavbarOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isDrawerOpen, isNavbarOpen]);

  useEffect(() => {
    (async () => {
      try {
        const response: WidgetAPI.MegaMenuResponse = await fetchClient
          .endpoint(API_ROUTES.GET_MEGA_MENU)
          .get();
        if (response?.status === "success") {
          setMegaMenuData(response);
        }
      } catch (error) {
        console.error("Failed to fetch mega menu:", error);
      } finally {
        setIsLoadingMegaMenu(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!Cookies.get("CURRENT_CURRENCY")) {
      Cookies.set(
        "CURRENT_CURRENCY",
        currencyData.default || currencyConfig.default,
        { path: "/", expires: 365 }
      );
    }
  }, [currencyData.default]);

  return (
    <>
      <header id="headerTop">
        <SwiperContentSlider
          slides={headerSlides}
          config={headerOfferBarSwiperConfig}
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
                {!isMobile() && settings.data?.artistMarketplace?.isArtistMarketplaceEnable && (
                  <ArtistMarketplaceSellYourArt
                    type="desktop"
                    href={settings.data?.artistMarketplace?.registrationUrl ?? ""}
                    LinkComponent={Link}
                  />
                )}
                <div className="flex items-center">
                  <div className="hidden xl:flex items-center gap-x-4 *:pe-4 *:border-r">
                    {languageData.available.length > 1 && (
                      <LanguageSelection
                        ImageComponent={Image}
                        LinkComponent={Link}
                        type="desktop"
                        language={languageData}
                        currentStoreDetails={storeDetails}
                        getLanguageHref={getLanguageHref}
                      />
                    )}
                    {currencyData.available.length > 1 && (
                      <CurrencySelection
                        currency={currencyData}
                        LinkComponent={Link}
                        type="desktop"
                        onCurrencySelect={handleCurrencySelection}
                        selectedCurrency={selectedCurrency}
                        homeLink={`${storeURL}${ROUTES.HOME}`}
                      />
                    )}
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
          isLoadingMegaMenu={isLoadingMegaMenu}
          headerData={headerData}
          storeDetails={storeDetails}
          onCurrencySelect={handleCurrencySelection}
          getLanguageHref={getLanguageHref}
          settings={settings}
        />
        {isNavbarOpen && (
          <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
        )}
      </header>
      <MiniCart isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      <ImagePreloader />
    </>
  );
};

export default Header;
