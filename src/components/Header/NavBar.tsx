import { WidgetAPI } from "headless-api-wrapper-types";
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
