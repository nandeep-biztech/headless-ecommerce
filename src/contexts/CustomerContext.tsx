import { AccountAPI } from "headless-api-wrapper-types";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";

interface CustomerContext {
  customerInfo: AccountAPI.CustomerInfoResult | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  updateCustomerInfo?: () => Promise<void>;
}

interface CustomerContextProviderProps {
  children: React.ReactNode;
  customerInfo: AccountAPI.CustomerInfoResult | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  fetchCustomerInfo: () => Promise<void>;
  setCustomerInfo: (customerInfo: AccountAPI.CustomerInfoResult | null) => void;
}

const contextData: CustomerContext = {
  customerInfo: null,
  isLoggedIn: false,
  isLoading: true,
  updateCustomerInfo: async () => {},
};

const CustomerContext = createContext(contextData);

export const useCustomerInfo = () => useContext(CustomerContext);

export const CustomerProvider = ({
  children,
  customerInfo,
  isLoggedIn,
  isLoading,
  fetchCustomerInfo,
  setCustomerInfo,
}: CustomerContextProviderProps) => {
  const updateCustomerInfo = useCallback(async () => {
    await fetchCustomerInfo();
  }, [fetchCustomerInfo]);

  useEffect(() => {
    setCustomerInfo(customerInfo);
  }, [customerInfo, setCustomerInfo]);

  const value = useMemo(() => {
    return {
      customerInfo,
      isLoggedIn,
      isLoading,
      updateCustomerInfo,
    };
  }, [customerInfo, isLoggedIn, isLoading, updateCustomerInfo]);

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
};
