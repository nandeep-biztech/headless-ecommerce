import { OrderAPI } from "headless-api-wrapper-types";

export type PaymentMethod = {
  name: string;
  isOnline: boolean;
  isRedirect: boolean;
};

export const PURCHASEORDER = "purchaseorder" as const;

export const paymentMethods: Record<string, PaymentMethod> = {
  checkmo: { name: "Check / Money Order", isOnline: false, isRedirect: false },
  banktransfer: {
    name: "Bank Transfer Payment",
    isOnline: false,
    isRedirect: false,
  },
  cashondelivery: {
    name: "Cash On Delivery",
    isOnline: false,
    isRedirect: false,
  },
  purchaseorder: { name: "Purchase Order", isOnline: false, isRedirect: false },
  paypal_express: { name: "PayPal Express", isOnline: true, isRedirect: true },
  stripe_payments_checkout: {
    name: "Pay online Stripe",
    isOnline: true,
    isRedirect: true,
  },
};

export const isPaymentMethodOnline = (method: string): boolean => {
  return paymentMethods[method]?.isOnline ?? false;
};

export const isPaymentMethodRedirect = (method: string): boolean => {
  return paymentMethods[method]?.isRedirect ?? false;
};

export const isPaymentMethodAvailable = (method: string): boolean => {
  return paymentMethods[method] !== undefined;
};

export const generateRedirectUrl = (
  method: string,
  data: OrderAPI.SaveOrderResult
) => {
  if (method === "paypal_express" && data.paypalEdit && data.paypalStart) {
    return data.paypalEdit;
  }

  if (method === "stripe_payments_checkout" && data.stripeUrl) {
    return data.stripeUrl;
  }

  return "";
};