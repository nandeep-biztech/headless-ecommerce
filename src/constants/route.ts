export const PRINTING_ROUTES = {
  PRINT_ORDER_DETAILS: "/customer/account/orders/{orderId}/print",
  PRINT_ALL_INVOICES_SHIPMENTS_REFUNDS:
    "/customer/account/orders/{orderId}/{tab}/print",
  PRINT_INVOICE: "/customer/account/orders/{orderId}/invoice/{invoiceId}/print",
  PRINT_SHIPMENT:
    "/customer/account/orders/{orderId}/shipment/{shipmentId}/print",
  PRINT_REFUND: "/customer/account/orders/{orderId}/refund/{refundId}/print",
  PRINT_QUOTE: "/customer/account/quotes/{quoteId}/print",
};

export const ROUTES = {
  HOME: "/",
  REGISTER: "/customer/account/create",
  LOGIN: "/customer/account/login",
  MYACCOUNT_DASHBOARD: "/customer/account/dashboard",
  MYACCOUNT_INFORMATION: "/customer/account/information",
  MYACCOUNT_ADDRESS: "/customer/account/address",
  MYACCOUNT_ORDERS: "/customer/account/orders",
  MYACCOUNT_ORDER_DETAILS: "/customer/account/orders/{orderId}",
  MYACCOUNT_ORDER_INVOICES_SHIPMENTS_REFUNDS:
    "/customer/account/orders/{orderId}/{tab}",
  MYACCOUNT_WISHLIST: "/customer/account/wishlist",
  MYACCOUNT_REVIEWS: "/customer/account/reviews",
  MYACCOUNT_SUBSCRIPTION: "/customer/account/subscription",
  MYACCOUNT_MYDESIGN: "/customer/account/my-designs",
  MYACCOUNT_MYDESIGNORDERS: "/customer/account/my-designed-order",
  MYACCOUNT_QUOTES: "/customer/account/quotes",
  MYACCOUNT_QUOTES_DETAILS: "/customer/account/quotes/{quoteId}",
  FORGOT_PASSWORD: "/customer/account/forgot-password",
  RESET_PASSWORD: "/customer/account/reset-password",
  GOOGLE_AUTH_REDIRECT: "/api/callback/google",
  FACEBOOK_AUTH_REDIRECT: "/api/callback/facebook",
  CART: "/cart",
  CATEGORY_PRODUCT_CMS_PAGE: "/{urlKey}",
  CHECKOUT: "/checkout",
  ALL_BLOGS: "/{blogUrl}",
  CATEGORY_BLOGS: "/{blogUrl}/category/{urlKey}",
  MONTH_BLOGS: "/{blogUrl}/month/{urlKey}",
  TAG_BLOGS: "/{blogUrl}/tag/{urlKey}",
  SEARCH_BLOGS: "/{blogUrl}/search/{searchQuery}",
  POST_BLOGS: "/{blogUrl}/post/{urlKey}",
  ORDER_SUCCESS: "/checkout/success",
  ORDER_CANCEL: "/checkout/cancel",
  CONTACT_US: "/contact",
  CATEGORY_SEARCH: "/search",
  QUOTE: "/quote",
  QUOTE_SUCCESS: "/quote/success",
  ARTIST_MARKETPLACE: "/artist/{urlKey}",
  ...PRINTING_ROUTES,
};

export const PROTECTED_ROUTES = {
  DASHBOARD: ROUTES.MYACCOUNT_DASHBOARD,
  INFORMATION: ROUTES.MYACCOUNT_INFORMATION,
  ADDRESS: ROUTES.MYACCOUNT_ADDRESS,
  ORDERS: ROUTES.MYACCOUNT_ORDERS,
  ORDER_DETAILS: ROUTES.MYACCOUNT_ORDER_DETAILS,
  ORDER_INVOICES_SHIPMENTS_REFUNDS:
    ROUTES.MYACCOUNT_ORDER_INVOICES_SHIPMENTS_REFUNDS,
  WISHLIST: ROUTES.MYACCOUNT_WISHLIST,
  REVIEWS: ROUTES.MYACCOUNT_REVIEWS,
  MYDESIGN: ROUTES.MYACCOUNT_MYDESIGN,
  MYDESIGNORDERS: ROUTES.MYACCOUNT_MYDESIGNORDERS,
  SUBSCRIPTION: ROUTES.MYACCOUNT_SUBSCRIPTION,
  QUOTES: ROUTES.MYACCOUNT_QUOTES,
  ...PRINTING_ROUTES,
};

export const AUTH_ROUTES = {
  LOGIN: ROUTES.LOGIN,
  REGISTER: ROUTES.REGISTER,
  FORGOT_PASSWORD: ROUTES.FORGOT_PASSWORD,
  RESET_PASSWORD: ROUTES.RESET_PASSWORD,
};
