import { WidgetAPI } from "headless-api-wrapper-types";
import { Logo } from "headless-ui-components/Header";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";
import MegaMenuSkeleton from "../MegaMenu/MegaMenuSkeleton";
import { ROUTES } from "@/constants/route";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { isMobile, isTablet } from "@/utils/helpers";
import { Store } from "@/types/common.types";
import { useSetting } from "@/contexts/SettingContext";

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

const ArtistMarketplaceSellYourArt = dynamic(
  () =>
    import("headless-artist-marketplace/Header").then(
      (mod) => mod.ArtistMarketplaceSellYourArt
    ),
  {
    ssr: false,
  }
);

interface Props {
  setIsNavbarOpen: (isNavbarOpen: boolean) => void;
  megaMenuData: WidgetAPI.MegaMenuResponse | null;
  isLoadingMegaMenu: boolean;
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeDetails: Store | null;
  onCurrencySelect: (languageCode: string) => void;
  getLanguageHref: (item: WidgetAPI.LanguageAvailable) => string;
}

const NavBar = ({
  setIsNavbarOpen,
  megaMenuData,
  isLoadingMegaMenu,
  headerData,
  storeDetails,
  onCurrencySelect,
  getLanguageHref,
}: Props) => {
  const { artistMarketPlaceSettings } = useSetting();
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
    <div className="container">
      {(isMobile() || isTablet()) && (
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
      {isMobile() && artistMarketPlaceSettings.isArtistMarketplaceEnable && (
        <ArtistMarketplaceSellYourArt
          type="mobile"
          href={artistMarketPlaceSettings.registrationUrl ?? ""}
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
  );
};

export default NavBar;
