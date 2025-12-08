import React, { createContext, useContext, useMemo } from "react";

import { Store } from "@/types/common.types";
import { Dictionary } from "headless-api-wrapper-types";

interface LocalizationContextType {
  localization: Dictionary;
  locale: string;
  storeURL: string;
  storeDetails: Store | null;
}

const contextData: LocalizationContextType = {
  localization: {} as Dictionary,
  locale: "",
  storeURL: "",
  storeDetails: null,
};

export const LocalizationContext =
  createContext<LocalizationContextType>(contextData);

export const useLocalization = () => useContext(LocalizationContext);

export const LocalizationProvider = ({
  children,
  localization,
  locale,
  storeURL,
  storeDetails,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
  storeDetails: Store | null;
}) => {
  const value = useMemo(
    () => ({ localization, locale, storeURL, storeDetails }),
    [localization, locale, storeURL, storeDetails]
  );

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
};
