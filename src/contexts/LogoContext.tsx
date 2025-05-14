import { WidgetAPI } from "headless-api-wrapper-types";
import { createContext, useContext, useMemo } from "react";

interface LogoContext {
  logo: WidgetAPI.Logo | null;
}

const contextData: LogoContext = {
  logo: null,
};

const LogoContext = createContext(contextData);

export const useLogoContext = (): LogoContext => useContext(LogoContext);

export const LogoProvider = ({
  logo,
  children,
}: {
  logo: WidgetAPI.Logo | null;
  children: React.ReactNode;
}) => {
  const value = useMemo(() => {
    return {
      logo,
    };
  }, [logo]);

  return <LogoContext.Provider value={value}>{children}</LogoContext.Provider>;
};
