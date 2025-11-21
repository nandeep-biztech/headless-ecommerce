import { WidgetAPI } from "headless-api-wrapper-types";
import { createContext, useContext, useMemo, useState } from "react";

interface LogoContext {
  logo: WidgetAPI.Logo | null;
  setLogo: (logo: WidgetAPI.Logo | null) => void;
}

const contextData: LogoContext = {
  logo: null,
  setLogo: () => {},
};

const LogoContext = createContext(contextData);

export const useLogoContext = (): LogoContext => useContext(LogoContext);

export const LogoProvider = ({ children }: { children: React.ReactNode }) => {
  const [logo, setLogo] = useState<WidgetAPI.Logo | null>(null);

  const value = useMemo(() => {
    return {
      logo,
      setLogo,
    };
  }, [logo, setLogo]);

  return <LogoContext.Provider value={value}>{children}</LogoContext.Provider>;
};
