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
}

const contextData: LocalizationContextType = {
  localization: {} as Dictionary,
};

export const LocalizationContext =
  createContext<LocalizationContextType>(contextData);

export const useLocalization = () => useContext(LocalizationContext);

export const LocalizationProvider = ({
  children,
  localization,
}: {
  children: React.ReactNode;
  localization: Dictionary;
}) => {
  const [translation, setTranslation] = useState<Dictionary>(localization);

  useEffect(() => {
    setTranslation(localization);
  }, [localization]);

  return (
    <LocalizationContext.Provider
      value={useMemo(() => ({ localization: translation }), [translation])}
    >
      {children}
    </LocalizationContext.Provider>
  );
};
