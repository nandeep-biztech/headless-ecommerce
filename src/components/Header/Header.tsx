import { Logo } from "headless-ui-components/Header";
import { ROUTES } from "@/constants/route";
import SearchBar from "@/components/SearchBar";
import { WidgetAPI } from "headless-api-wrapper-types";
import dynamic from "next/dynamic";
import CurrencyLanguageSkeleton from "@/components/Header/CurrencyLanguageSkeleton";
import Image from "next/image";
import Link from "next/link";
import AccountInfo from "@/components/Header/AccountInfo";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useLogoContext } from "@/contexts/LogoContext";
import { useSetting } from "@/contexts/SettingContext";

interface HeaderProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeURL: string;
  languageData: WidgetAPI.Language;
  currencyData: WidgetAPI.Currency;
  getLanguageHref: (item: WidgetAPI.LanguageAvailable) => string;
  handleCurrencySelection: (
    currencyCode: string,
    reloadPage?: boolean,
    refetchCart?: boolean
  ) => void;
  selectedCurrency: string;
}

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

const ArtistMarketplaceSellYourArt = dynamic(
  () =>
    import("headless-artist-marketplace/Header").then(
      (mod) => mod.ArtistMarketplaceSellYourArt
    ),
  {
    ssr: false,
  }
);

const Header = ({
  headerData,
  storeURL,
  languageData,
  currencyData,
  getLanguageHref,
  handleCurrencySelection,
  selectedCurrency,
}: HeaderProps) => {
  const { storeDetails } = useLocalization();
  const { setNavbarOpen } = useLogoContext();
  const { artistMarketPlaceSettings } = useSetting();

  return (
    <div className="container mx-auto">
      <div className="top-header-content flex flex-wrap justify-between py-4 md:py-[22px]">
        <div className="w-full flex flex-wrap justify-between items-center">
          <Logo
            type="desktop"
            src={headerData?.data?.logo?.image ?? ""}
            homeLink={`${storeURL}${ROUTES.HOME}`}
            imageAlt={headerData?.data?.logo?.imageAlt ?? ""}
            ImageComponent={Image}
            LinkComponent={Link}
            setNavbarOpen={setNavbarOpen}
          />
          <SearchBar
            isArtistMarketplaceEnable={
              artistMarketPlaceSettings.isArtistMarketplaceEnable
            }
          />
          {artistMarketPlaceSettings.isArtistMarketplaceEnable && (
            <div className="hidden md:block">
              <ArtistMarketplaceSellYourArt
                href={artistMarketPlaceSettings.registrationUrl ?? ""}
              />
            </div>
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
            <AccountInfo />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
