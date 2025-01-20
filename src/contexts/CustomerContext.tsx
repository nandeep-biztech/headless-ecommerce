import { useCustomer } from "@/hooks/useCustomer";
import { AccountAPI } from "headless-api-wrapper-types";
import React, { createContext, useContext } from "react";

interface CustomerContext {
  customerInfo: AccountAPI.CustomerInfoResult | null;
  isLoggedIn: boolean;
}

const contextData: CustomerContext = {
  customerInfo: null,
  isLoggedIn: false,
};

const CustomerContext = createContext(contextData);

export const useCustomerInfo = () => useContext(CustomerContext);

export const CustomerProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { isLoggedIn, customerInfo } = useCustomer();

  return (
    <CustomerContext.Provider value={{ customerInfo, isLoggedIn }}>
      {children}
    </CustomerContext.Provider>
  );
};
