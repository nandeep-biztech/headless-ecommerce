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
}

const contextData: LocalizationContextType = {
  localization: {} as Dictionary,
  locale: "",
};

export const LocalizationContext =
  createContext<LocalizationContextType>(contextData);

export const useLocalization = () => useContext(LocalizationContext);

export const LocalizationProvider = ({
  children,
  localization,
  locale,
}: {
  children: React.ReactNode;
  localization: Dictionary;
  locale: string;
}) => {
  const [translation, setTranslation] = useState<Dictionary>(localization);

  useEffect(() => {
    setTranslation(localization);
  }, [localization]);

  return (
    <LocalizationContext.Provider
      value={useMemo(
        () => ({ localization: translation, locale }),
        [translation, locale]
      )}
    >
      {children}
    </LocalizationContext.Provider>
  );
};
