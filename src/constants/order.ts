export const ORDER_DETAIL_TABS = {
  ITEMS_ORDERED: "items-ordered",
  INVOICES: "invoices",
  SHIPMENTS: "shipments",
  REFUNDS: "refunds",
};

export const STATUS_COLORS = {
  pending: "bg-yellow-200 text-yellow-600",
  processing: "bg-blue-300 text-blue-800",
  complete: "bg-green-300 text-green-700",
  canceled: "bg-red-100 text-red-500",
  closed: "bg-gray-300 text-gray-700",
  holded: "bg-yellow-200 text-yellow-700",
  pending_payment: "bg-yellow-200 text-yellow-600",
  payment_review: "bg-yellow-300 text-yellow-700",
  fraud: "bg-red-100 text-red-500",
  paypal_canceled_reversal: "bg-red-100 text-red-500",
  paypal_reversed: "bg-yellow-200 text-yellow-700",
  pending_paypal: "bg-blue-200 text-blue-600",
};

/**
 * Get status color classes for order status
 * @param statusCode - The status code from the order
 * @param status - The fallback status if statusCode is not available
 * @returns CSS classes for the status color
 */
export const getStatusColor = (statusCode?: string, status?: string): string => {
  const statusKey = (statusCode ?? status)?.toLowerCase() as keyof typeof STATUS_COLORS;
  return STATUS_COLORS[statusKey] ?? "bg-gray-300 text-gray-700";
};

export const TaxOptions = {
  EXCLUDING_TAX: 1,
  INCLUDING_TAX: 2,
  BOTH: 3,
};

export const DisplayOrderTotalWithoutTax = {
  YES: 1,
  NO: 0,
};

export const DisplayFullTaxSummary = {
  YES: 1,
  NO: 0,
};
