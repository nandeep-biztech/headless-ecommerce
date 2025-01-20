import { getAccountInfo } from "@/actions/customer";
import { AccountAPI } from "headless-api-wrapper-types";
import { useEffect, useState } from "react";

export const useCustomer = () => {
  const [customerInfo, setCustomerInfo] =
    useState<AccountAPI.CustomerInfoResult | null>(null);
  const isLoggedIn = !!customerInfo;

  const fetchCustomerInfo = async () => {
    try {
      const response = await getAccountInfo();
      if (response?.status === "success") {
        setCustomerInfo(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch customer info:", error);
    }
  };

  useEffect(() => {
    fetchCustomerInfo();
  }, []);

  return {
    isLoggedIn,
    customerInfo,
    fetchCustomerInfo,
  };
};
