import { getCartTotal } from "@/actions/cart";
import { saveOrder } from "@/actions/checkout";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import { useCartDetails } from "@/contexts/CartContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import { getFilteredAddress, isCartExpired } from "@/utils/helpers";
import {
  isPaymentMethodAvailable,
  isPaymentMethodRedirect,
} from "@/utils/paymentMethods";
import { AccountAPI, CartAPI, OrderAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useState } from "react";
import { useGTMEvents } from "@/hooks/useGTMEvents";

export const useCheckout = () => {
  const { trackPurchaseEvent } = useGTMEvents();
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
      setIsFetchingPaymentMethods(true);
      const response: AccountAPI.PaymentMethodsResponse = await fetchClient
        .endpoint(API_ROUTES.GET_AVAILABLE_PAYMENT_METHODS)
        .get();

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
      ...(!isLoggedIn && {
        resetPasswordUrl: `${storeURL}${ROUTES.RESET_PASSWORD}`,
      }),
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
    };
  };

  const createOrder = async (
    email: string,
    sameAsShipping: boolean,
    items: CartAPI.Item[]
  ) => {
    try {
      setIsProceedToCheckout(true);

      const totalPayload = prepareTotalPayload(email, sameAsShipping);

      const response = await getCartTotal(totalPayload);
      if (response?.status === "success") {
        const saveOrderPayload: Omit<
          OrderAPI.SaveOrderRequest,
          "storeId" | "currencyCode" | "cartId"
        > = prepareCheckoutData(email, sameAsShipping);
        const saveOrderResponse: OrderAPI.SaveOrderResponse = await saveOrder(
          saveOrderPayload
        );

        if (saveOrderResponse?.status === "success") {
          // Track purchase event with order data
          trackPurchaseEvent(items, {
            transactionId: saveOrderResponse.data?.orderId?.toString() || "",
            coupon: response.data?.orderSummary?.couponCode,
            shipping:
              response.data?.orderSummary?.shippingAmountWithoutCurrencyCode ||
              0,
            shippingWithTax:
              response.data?.orderSummary?.shippingInclTaxWithoutCurrencyCode ||
              0,
            tax:
              response.data?.orderSummary?.taxDetails
                ?.valueWithoutCurrencyCode || 0,
          });
          return saveOrderResponse.data;
        } else if (isCartExpired(saveOrderResponse)) {
          showAlert(localization.general.error, "error");
          window.location.reload();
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
