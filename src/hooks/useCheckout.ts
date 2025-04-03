import { getCartTotal } from "@/actions/cart";
import { saveOrder } from "@/actions/checkout";
import { API_ROUTES } from "@/constants/apiRoutes";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import { getFilteredAddress } from "@/utils/helpers";
import {
  isPaymentMethodAvailable,
  isPaymentMethodRedirect,
} from "@/utils/paymentMethods";
import { AccountAPI, OrderAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useState } from "react";

export const useCheckout = () => {
  const [isFetchingPaymentMethods, setIsFetchingPaymentMethods] =
    useState(false);
  const [paymentMethods, setPaymentMethods] = useState<
    AccountAPI.PaymentMethod[]
  >([]);
  const [orderComment, setOrderComment] = useState("");
  const { alert, showAlert } = useAlert();
  const { isLoggedIn } = useCustomerInfo();
  const { storeURL, localization } = useLocalization();
  const {
    shippingAddress,
    billingAddress,
    shippingMethod,
    paymentMethodCode,
    poNumber,
    setIsProceedToCheckout,
  } = useCartDetails();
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

  const prepareCheckoutData = (email: string, sameAsShipping: boolean) => {
    return {
      email: email,
      billingAddress: {
        ...getFilteredAddress(
          isLoggedIn
            ? billingAddress
            : sameAsShipping
            ? shippingAddress
            : billingAddress
        ),
        email,
      },
      paymentMethod: {
        method: paymentMethodCode,
        poNumber: paymentMethodCode === "purchaseorder" ? poNumber : "",
      },
      cartId: localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID) || "",
      ...(isPaymentMethodAvailable(paymentMethodCode) &&
        isPaymentMethodRedirect(paymentMethodCode) && {
          redirectUrl: `${storeURL}${ROUTES.ORDER_SUCCESS}`,
          cancelUrl: `${storeURL}${ROUTES.ORDER_CANCEL}`,
        }),
      comment: orderComment,
    };
  };

  const prepareTotalPayload = (email: string, sameAsShipping: boolean) => {
    return {
      shippingAddress: {
        ...getFilteredAddress(shippingAddress),
        email,
      },
      billingAddress: {
        ...getFilteredAddress(
          isLoggedIn
            ? billingAddress
            : sameAsShipping
            ? shippingAddress
            : billingAddress
        ),
        email,
      },
      ...shippingMethod,
      cartId: localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID) || "",
    };
  };

  const createOrder = async (email: string, sameAsShipping: boolean) => {
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      if (cartId === null) return null;
      setIsProceedToCheckout(true);

      const totalPayload = prepareTotalPayload(email, sameAsShipping);

      const response = await getCartTotal(totalPayload);
      if (response?.status === "success") {
        const saveOrderPayload: Omit<
          OrderAPI.SaveOrderRequest,
          "storeId" | "currencyCode"
        > = prepareCheckoutData(email, sameAsShipping);
        const saveOrderResponse: OrderAPI.SaveOrderResponse = await saveOrder(
          saveOrderPayload
        );

        if (saveOrderResponse?.status === "success") {
          localStorage.removeItem(LOCAL_STORAGE_KEY.CART_ID);
          return saveOrderResponse.data;
        } else {
          showAlert(
            saveOrderResponse?.message || localization.general.error,
            "error"
          );
        }
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
      return null;
    } catch (error) {
      console.error("Error creating order:", error);
      return null;
    } finally {
      setIsProceedToCheckout(false);
    }
  };

  return {
    isFetchingPaymentMethods,
    paymentMethods,
    fetchPaymentMethods,
    createOrder,
    setOrderComment,
    orderComment,
    alert,
  };
};
