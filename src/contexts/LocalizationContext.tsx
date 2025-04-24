import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

import { Dictionary } from "@/app/dictionaries/types";
import { StoreDetails } from "@/utils/cookies";

interface LocalizationContextType {
  localization: Dictionary;
  locale: string;
  storeURL: string;
  storeDetails: StoreDetails | null;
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
  storeDetails: StoreDetails | null;
}) => {
  const [translation, setTranslation] = useState<Dictionary>(localization);

  useEffect(() => {
    setTranslation(localization);
  }, [localization]);

  return (
    <LocalizationContext.Provider
      value={useMemo(
        () => ({ localization: translation, locale, storeURL, storeDetails }),
        [translation, locale, storeURL]
      )}
    >
      {children}
    </LocalizationContext.Provider>
  );
};
