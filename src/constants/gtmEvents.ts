/**
 * GTM Event Names Constants
 * Centralized mapping of GTM e-commerce event names
 */
export const GTM_EVENTS = {
  VIEW_ITEM_LIST: "view_item_list",
  SELECT_ITEM: "select_item",
  VIEW_ITEM: "view_item",
  ADD_TO_CART: "add_to_cart",
  REMOVE_FROM_CART: "remove_from_cart",
  VIEW_CART: "view_cart",
  BEGIN_CHECKOUT: "begin_checkout",
  ADD_SHIPPING_INFO: "add_shipping_info",
  ADD_PAYMENT_INFO: "add_payment_info",
  PURCHASE: "purchase",
} as const;

/**
 * GTM Event Names Array
 * Useful for validation and iteration
 */
export const GTM_EVENT_NAMES = Object.values(GTM_EVENTS);

export type GTMEventName = (typeof GTM_EVENTS)[keyof typeof GTM_EVENTS];
