export type PaymentMethod = {
  name: string;
  isOnline: boolean;
  isRedirect: boolean;
};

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
