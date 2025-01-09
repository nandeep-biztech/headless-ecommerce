import { getAccountInfo } from "@/actions/customer";
import { useEffect, useState } from "react";

export interface CustomerInfoResponse {
  id: number;
  firstname: string;
  lastname: string;
  companyName?: string;
  email: string;
  phoneNumber: number;
}

export const useCustomer = () => {
  const [customerInfo, setCustomerInfo] = useState<CustomerInfoResponse | null>(
    null
  );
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
