export const ORDER_DETAIL_TABS = {
  ITEMS_ORDERED: "items-ordered",
  INVOICES: "invoices",
  SHIPMENTS: "shipments",
  REFUNDS: "refunds",
};

export const DEFAULT_PAGINATION = [5, 10, 20];

export const FILTER_OPTIONS = [
  "Last 7 Days",
  "Last 30 Days",
  "Last 1 Month",
  "Last 3 Months",
  "Last 6 Months",
  "Last 1 Year",
];

export const STATUS_COLORS = {
  pending: "bg-yellow-200 text-yellow-600",
  processing: "bg-blue-300 text-blue-800",
  complete: "bg-green-300 text-green-700",
  canceled: "bg-red-100 text-red-600",
  closed: "bg-gray-300 text-gray-700",
  on_hold: "bg-orange-200 text-orange-600",
  pending_payment: "bg-yellow-200 text-yellow-600",
  payment_review: "bg-yellow-300 text-yellow-700",
  suspected_fraud: "bg-red-300 text-red-700",
  pending_paypal: "bg-yellow-200 text-yellow-600",
  rejected: "bg-red-300 text-red-700",
};
