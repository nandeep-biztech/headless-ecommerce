import { API_ROUTES } from "@/constants/apiRoutes";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { fetchClient } from "@/lib/fetchClient";
import { AccountAPI } from "headless-api-wrapper-types";
import { useState } from "react";

export const useCheckout = () => {
  const [isFetchingPaymentMethods, setIsFetchingPaymentMethods] =
    useState(false);
  const [paymentMethods, setPaymentMethods] = useState<
    AccountAPI.PaymentMethod[]
  >([]);
  const fetchPaymentMethods = async () => {
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      if (cartId === null) return;
      setIsFetchingPaymentMethods(true);
      const response: AccountAPI.PaymentMethodsResponse = await fetchClient
        .endpoint(API_ROUTES.GET_AVAILABLE_PAYMENT_METHODS)
        .get({ cartId });

      if (response?.status === "success") {
        setPaymentMethods(response.data?.paymentMethods || []);
      }
    } catch (error) {
      console.error("Error fetching payment methods:", error);
    } finally {
      setIsFetchingPaymentMethods(false);
    }
  };
  return { isFetchingPaymentMethods, paymentMethods, fetchPaymentMethods };
};
