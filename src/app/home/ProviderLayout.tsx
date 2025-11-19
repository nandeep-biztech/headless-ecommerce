"use client";
import { LocalizationProvider } from "@/contexts/LocalizationContext";
import { SettingProvider } from "@/contexts/SettingContext";
import { Store } from "@/types/common.types";
import { Dictionary, SettingsAPI } from "headless-api-wrapper-types";

const ProviderLayout = ({
  children,
  localization,
  locale,
  storeURL,
  storeDetails,
  settings,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
  storeDetails: Store | null;
  settings: SettingsAPI.SettingsResponse;
}) => {
  return (
    <SettingProvider settings={settings}>
      <LocalizationProvider
        localization={localization}
        locale={locale}
        storeURL={storeURL}
        storeDetails={storeDetails}
      >
        {children}
      </LocalizationProvider>
    </SettingProvider>
  );
};

export default ProviderLayout;
