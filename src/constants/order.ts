export const ORDER_DETAIL_TABS = {
  ITEMS_ORDERED: "items-ordered",
  INVOICES: "invoices",
  SHIPMENTS: "shipments",
  REFUNDS: "refunds",
};

export const DEFAULT_PAGINATION = [10, 25, 50, 100];

export const STATUS_COLORS = {
  pending: "bg-yellow-200 text-yellow-600",
  processing: "bg-blue-300 text-blue-800",
  complete: "bg-green-300 text-green-700",
  canceled: "bg-red-100 text-red-500",
  closed: "bg-gray-300 text-gray-700",
  holded: "bg-yellow-200 text-yellow-700",
  pending_payment: "bg-yellow-200 text-yellow-600",
  payment_review: "bg-yellow-300 text-yellow-700",
  fraud: "bg-red-300 text-red-700",
  paypal_canceled_reversal: "bg-red-200 text-red-600",
  paypal_reversed: "bg-yellow-200 text-yellow-700",
  pending_paypal: "bg-blue-200 text-blue-600",
};
