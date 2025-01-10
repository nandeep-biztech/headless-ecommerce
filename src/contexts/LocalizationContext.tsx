import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

import { Dictionary } from "@/app/dictionaries/types";

interface LocalizationContextType {
  localization: Dictionary;
  locale: string;
  storeURL: string;
}

const contextData: LocalizationContextType = {
  localization: {} as Dictionary,
  locale: "",
  storeURL: "",
};

export const LocalizationContext =
  createContext<LocalizationContextType>(contextData);

export const useLocalization = () => useContext(LocalizationContext);

export const LocalizationProvider = ({
  children,
  localization,
  locale,
  storeURL,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
  storeURL: string;
}) => {
  const [translation, setTranslation] = useState<Dictionary>(localization);

  useEffect(() => {
    setTranslation(localization);
  }, [localization]);

  return (
    <LocalizationContext.Provider
      value={useMemo(
        () => ({ localization: translation, locale, storeURL }),
        [translation, locale, storeURL]
      )}
    >
      {children}
    </LocalizationContext.Provider>
  );
};
