import { WidgetAPI } from "headless-api-wrapper-types";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface LogoContext {
  logo: WidgetAPI.Logo | null;
  isNavbarOpen: boolean;
  isDrawerOpen: boolean;
  setNavbarOpen: () => void;
  setIsDrawerOpen: (isDrawerOpen: boolean) => void;
}

const contextData: LogoContext = {
  logo: null,
  isNavbarOpen: false,
  isDrawerOpen: false,
  setNavbarOpen: () => {},
  setIsDrawerOpen: () => {},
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
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const setNavbarOpen = useCallback(() => {
    setIsNavbarOpen((prev) => !prev);
  }, []);
  const value = useMemo(() => {
    return {
      logo,
      isNavbarOpen,
      isDrawerOpen,
      setNavbarOpen,
      setIsDrawerOpen,
    };
  }, [logo, isNavbarOpen, setNavbarOpen, setIsDrawerOpen, isDrawerOpen]);

  return <LogoContext.Provider value={value}>{children}</LogoContext.Provider>;
};
