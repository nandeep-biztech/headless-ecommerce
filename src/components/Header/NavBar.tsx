import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import { Logo } from "headless-ui-components/Header";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";
import MegaMenuSkeleton from "../MegaMenu/MegaMenuSkeleton";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { isMobile } from "@/utils/helpers";
import { Store } from "@/types/common.types";
import { ArtistMarketplaceSellYourArt } from "headless-artist-marketplace/HomePage";

const MegaMenu = dynamic(() => import("../MegaMenu/MegaMenu"), {
  ssr: false,
  loading: () => <MegaMenuSkeleton />,
});
const Help = dynamic(
  () => import("headless-ui-components/Header").then((mod) => mod.Help),
  {
    ssr: false,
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
  }
);

interface Props {
  isNavbarOpen: boolean;
  setIsNavbarOpen: (isNavbarOpen: boolean) => void;
  megaMenuData: WidgetAPI.MegaMenuResponse | null;
  isLoadingMegaMenu: boolean;
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeDetails: Store | null;
  onCurrencySelect: (languageCode: string) => void;
  getLanguageHref: (item: WidgetAPI.LanguageAvailable) => string;
  settings: SettingsAPI.SettingsResponse;
}

const NavBar = ({
  isNavbarOpen,
  setIsNavbarOpen,
  megaMenuData,
  isLoadingMegaMenu,
  headerData,
  storeDetails,
  onCurrencySelect,
  getLanguageHref,
  settings,
}: Props) => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const { storeURL } = useContext(LocalizationContext);
  const languageData = headerData?.data?.language ?? {
    available: [],
    defaultStoreCode: "",
  };
  const currencyData = headerData?.data?.currency ?? {
    available: [],
    default: "",
  };
  return (
    <nav
      className={`navbar fixed transform ${
        isNavbarOpen ? "translate-x-0" : "-translate-x-full"
      } w-80 top-0 bottom-0 bg-white z-[999] xl:z-[99] transition-all duration-300 ease-in overflow-y-auto xl:overflow-y-visible xl:relative xl:top-auto xl:bottom-auto xl:transform-none xl:w-full`}
    >
      {((isMobile() && isNavbarOpen) || !isMobile()) && (
        <div className="container">
          {isMobile() && (
            <Logo
              ImageComponent={Image}
              type="mobile"
              LinkComponent={Link}
              src={headerData?.data?.logo?.image || ""}
              setNavbarOpen={() => setIsNavbarOpen(false)}
              homeLink={`${storeURL}${ROUTES.HOME}`}
              imageAlt={headerData?.data?.logo?.imageAlt || ""}
            />
          )}
          {isMobile() && settings.data?.artistMarketplace?.isArtistMarketplaceEnable && (
            <ArtistMarketplaceSellYourArt
              type="mobile"
              href={settings.data?.artistMarketplace?.registrationUrl ?? ""}
              containerClassName="pb-4"
              linkClassName="inline-flex items-center justify-center bg-white border border-red-500 text-red-500 rounded-full font-medium text-base transition-all duration-300 ease-in hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 px-2 py-1"
            />
          )}
          {/* Mega Menu STARTS */}
          {!isMobile() && isLoadingMegaMenu ? (
            <MegaMenuSkeleton />
          ) : (
            <MegaMenu
              megaMenuData={megaMenuData?.data ?? []}
              isLoadingMegaMenu={isMobile() ? false : isLoadingMegaMenu}
              setNavbarOpen={() => setIsNavbarOpen(false)}
            />
          )}
          {/* Mega Menu ENDS */}
          {isMobile() && (
            <Help
              ImageComponent={Image}
              type="mobile"
              contactInfo={
                headerData?.data?.contactInfo ?? { number: "", email: "" }
              }
            />
          )}
          {isMobile() && (
            <div className="xl:hidden *:py-4 *:border-b">
              {languageData.available.length > 1 && (
                <LanguageSelection
                  ImageComponent={Image}
                  LinkComponent={Link}
                  language={languageData}
                  type="mobile"
                  currentStoreDetails={storeDetails}
                  isOpen={isLanguageOpen}
                  toggleDropdown={() => setIsLanguageOpen((prev) => !prev)}
                  getLanguageHref={getLanguageHref}
                />
              )}
              {currencyData.available.length > 1 && (
                <CurrencySelection
                  currency={currencyData}
                  LinkComponent={Link}
                  type="mobile"
                  onCurrencySelect={onCurrencySelect}
                  isOpen={isCurrencyOpen}
                  homeLink={`${storeURL}${ROUTES.HOME}`}
                  toggleDropdown={() => setIsCurrencyOpen((prev) => !prev)}
                />
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
