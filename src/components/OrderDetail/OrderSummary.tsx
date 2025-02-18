import { useLocalization } from "@/contexts/LocalizationContext";
import { OrderAPI } from "headless-api-wrapper-types";

export interface SummaryRow {
  label: string;
  value: string | number;
  isBold?: boolean;
}

const OrderSummary = ({
  orderSummary,
}: {
  orderSummary: OrderAPI.OrderDetails["orderSummary"];
}) => {
  const { localization } = useLocalization();

  const formatLabel = (label: string, taxType?: string) => {
    return taxType ? label + " (" + taxType + ")" : label;
  };  

  const summaryRows: SummaryRow[] = [
    {
      label: formatLabel(
        localization.orderDetails.subtotal,
        localization.orderDetails.exclTax
      ),
      value: orderSummary.subtotal,
    },
    orderSummary.discount && {
      label: `${localization.cart.discount} ${
        orderSummary.discount.title || ""
      }`,
      value: orderSummary.discount.amount,
    },
    {
      label: formatLabel(
        localization.orderDetails.subtotal,
        localization.orderDetails.inclTax
      ),
      value: orderSummary.subtotalInclTax,
    },
    {
      label: formatLabel(
        localization.orderDetails.shippingHandling,
        localization.orderDetails.exclTax
      ),
      value: orderSummary.shippingAmount,
    },
    {
      label: formatLabel(
        localization.orderDetails.shippingHandling,
        localization.orderDetails.inclTax
      ),
      value: orderSummary.shippingInclTaxAmount,
    },
    {
      label: formatLabel(
        localization.orderDetails.grandTotal,
        localization.orderDetails.exclTax
      ),
      value: orderSummary.grandTotal,
      isBold: true,
    },
    {
      label: `${localization.orderDetails.tax} (${orderSummary.taxDetails.title})`,
      value: orderSummary.taxDetails.value,
    },
    {
      label: formatLabel(
        localization.orderDetails.grandTotal,
        localization.orderDetails.inclTax
      ),
      value: orderSummary.grandTotalInclTax,
      isBold: true,
    },
  ].filter(Boolean);

  return (
    <div className="bg-zinc-200 p-4 md:p-7 rounded-lg mt-5">
      {summaryRows.map((row) => (
        <div
          key={row.label}
          className={`flex items-center text-lightgray lg:text-lg lg:leading-8 p-2.5 w-full md:w-[460px] ml-auto text-right ${
            row.isBold ? "font-bold" : ""
          }`}
        >
          <p className="w-3/4">{row.label}</p>
          <p className="w-1/4">{row.value}</p>
        </div>
      ))}
    </div>
  );
};

export default OrderSummary;
