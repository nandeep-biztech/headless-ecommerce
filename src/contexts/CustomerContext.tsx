import { useCustomer } from "@/hooks/useCustomer";
import { AccountAPI } from "headless-api-wrapper-types";
import React, { createContext, useCallback, useContext, useMemo } from "react";

interface CustomerContext {
  customerInfo: AccountAPI.CustomerInfoResult | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  updateCustomerInfo?: () => Promise<void>;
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
}: {
  children: React.ReactNode;
}) => {
  const { isLoggedIn, customerInfo, isLoading, fetchCustomerInfo } =
    useCustomer();

  const updateCustomerInfo = useCallback(async () => {
    await fetchCustomerInfo();
  }, [fetchCustomerInfo]);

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
