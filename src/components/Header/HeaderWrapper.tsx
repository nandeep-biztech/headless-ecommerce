"use client";
import { WidgetAPI, WishlistAPI } from "headless-api-wrapper-types";
import React, { startTransition, useEffect, useState } from "react";
import { useLogoContext } from "@/contexts/LogoContext";
import { Store } from "@/types/common.types";
import ImagePreloader from "@/components/Header/ImagePreloader";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useCartDetails } from "@/contexts/CartContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import dynamic from "next/dynamic";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";
import { useLocalization } from "@/contexts/LocalizationContext";
import { generateLanguageHref, isMobile } from "@/utils/helpers";
import { currencyConfig } from "@/utils/validation";
import HeaderSliderSkeleton from "./HeaderSliderSkeleton";
import Header from "./Header";

const MiniCartWrapper = dynamic(
  () => import("@/components/Cart/MiniCartWrapper"),
  {
    ssr: false,
  }
);

const NavBar = dynamic(() => import("@/components/Header/NavBar"), {
  ssr: false,
});

const HeaderSlider = dynamic(() => import("./HeaderSlider"), {
  ssr: false,
  loading: () => <HeaderSliderSkeleton />,
});

interface HeaderWrapperProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeURL: string;
  storeConfigurations: Store[];
}

const HeaderWrapper = ({
  headerData,
  storeURL,
  storeConfigurations,
}: HeaderWrapperProps) => {
  const [isMobileState, setIsMobileState] = useState(false);
  const { isNavbarOpen, isDrawerOpen, setNavbarOpen } = useLogoContext();
  const [scrolled, setScrolled] = useState(false);
  const { setWishlistCount, setWishlistItems } = useWishlistItems();
  const { isLoggedIn, isLoading } = useCustomerInfo();
  const { refetchCartDetails } = useCartDetails();
  const [megaMenuData, setMegaMenuData] =
    useState<WidgetAPI.MegaMenuResponse | null>(null);
  const [isLoadingMegaMenu, setIsLoadingMegaMenu] = useState(true);
  const pathname = usePathname();
  const { storeDetails } = useLocalization();

  const [selectedCurrency, setSelectedCurrency] = useState<string>(
    Cookies.get("CURRENT_CURRENCY") || ""
  );

  // Generate href for language selection
  const getLanguageHref = (item: WidgetAPI.LanguageAvailable) => {
    return generateLanguageHref(
      item,
      pathname,
      storeDetails,
      storeConfigurations
    );
  };
  const languageData = headerData?.data?.language ?? {
    available: [],
    defaultStoreCode: "",
  };
  const currencyData = headerData?.data?.currency ?? {
    available: [],
    default: "",
  };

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
    setIsMobileState(isMobile());
  }, []);

  return (
    <>
      <header id="headerTop">
        <HeaderSlider headerData={headerData} />
        <div
          className={`top-header bg-white ${
            scrolled
              ? "z-[999] fixed top-0 left-0 right-0 animate-[fadeInDown_0.48s_both] shadow-[0_0_17px_-1px_rgba(133,_133,_133,_0.30)]"
              : ""
          }`}
        >
          <Header
            headerData={headerData}
            storeURL={storeURL}
            languageData={languageData}
            currencyData={currencyData}
            getLanguageHref={getLanguageHref}
            handleCurrencySelection={handleCurrencySelection}
            selectedCurrency={selectedCurrency}
          />
        </div>
        <nav
          className={`navbar fixed transform ${
            isNavbarOpen ? "translate-x-0" : "-translate-x-full"
          } w-80 top-0 bottom-0 bg-white z-[999] xl:z-[99] transition-all duration-300 ease-in overflow-y-auto xl:overflow-y-visible xl:relative xl:top-auto xl:bottom-auto xl:transform-none xl:w-full`}
        >
          {((isMobileState && isNavbarOpen) || !isMobileState) && (
            <NavBar
              setIsNavbarOpen={setNavbarOpen}
              megaMenuData={megaMenuData}
              isLoadingMegaMenu={isLoadingMegaMenu}
              headerData={headerData}
              storeDetails={storeDetails}
              onCurrencySelect={handleCurrencySelection}
              getLanguageHref={getLanguageHref}
            />
          )}
        </nav>

        {isNavbarOpen && (
          <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
        )}
      </header>
      <MiniCartWrapper />
      <ImagePreloader />
    </>
  );
};

export default HeaderWrapper;
