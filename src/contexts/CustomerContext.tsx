import { CustomerInfoResponse, useCustomer } from "@/hooks/useCustomer";
import React, { createContext, useContext } from "react";

interface CustomerContext {
  customerInfo: CustomerInfoResponse | null;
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
