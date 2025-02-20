"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { OrderAPI } from "headless-api-wrapper-types";
import SimpleTable from "@/components/OrderDetail/SimpleTable";
import OrderSummary from "@/components/OrderDetail/OrderSummary";
import OrderInformation from "../OrderInformation";

const ItemsOrderedTab = ({
  response,
}: {
  response: OrderAPI.OrderedItemResponse;
}) => {
  const { localization } = useLocalization();
  const {
    items,
    orderSummary,
    shippingAddress,
    billingAddress,
    paymentMethod,
  } = response.data?.orderDetails ?? {
    items: [] as OrderAPI.OrderedItems[],
    orderSummary: {} as OrderAPI.OrderSummary,
    shippingAddress: {} as OrderAPI.OrderAddressDetails,
    billingAddress: {} as OrderAPI.OrderAddressDetails,
  };

  return (
    <>
      <div className="w-full overflow-x-auto">
        <SimpleTable
          columns={[
            { title: localization.orderDetails.productName, key: "name" },
            { title: localization.orderDetails.sku, key: "sku" },
            { title: localization.orderDetails.price, key: "priceInclTax" },
            { title: localization.orderDetails.qty, key: "qtyOrdered" },
            {
              title: localization.orderDetails.subtotal,
              key: "rowTotalInclTax",
            },
          ]}
        >
          {items.map(
            ({
              itemId,
              name,
              attributes,
              customOptions,
              sku,
              priceInclTax,
              price,
              qtyOrdered,
              qtyShipped,
              qtyRefunded,
              rowTotalInclTax,
              rowTotal,
            }) => (
              <tr key={itemId}>
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  <p className="lg:text-lg text-lightgray max-[767px]:min-w-48">
                    {name}
                  </p>
                  {[...attributes, ...customOptions].map(
                    ({ id, label, value }) => (
                      <p
                        className="text-sm"
                        key={id}
                        dangerouslySetInnerHTML={{
                          __html: `<span class="font-bold">${label}:</span> ${value}`,
                        }}
                      ></p>
                    )
                  )}
                </td>
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  {sku}
                </td>
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  <p className="lg:text-lg text-lightgray text-nowrap">
                    {priceInclTax}
                  </p>
                  <p className="text-sm">
                    <span className="font-bold">
                      {localization.orderDetails.exclTax}:
                    </span>{" "}
                    {price}
                  </p>
                </td>
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  {[
                    ["ordered", qtyOrdered],
                    ["shipped", qtyShipped],
                    ["refunded", qtyRefunded],
                  ].map(([label, qty]) => (
                    <p
                      key={label}
                      className="lg:text-lg text-lightgray font-medium"
                    >
                      {localization.orderDetails[label ?? ""]}: {qty}
                    </p>
                  ))}
                </td>
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  <p className="lg:text-lg text-lightgray text-nowrap">
                    {rowTotalInclTax}
                  </p>
                  <p className="text-sm">
                    <span className="font-bold">
                      {localization.orderDetails.exclTax}:
                    </span>{" "}
                    {rowTotal}
                  </p>
                </td>
              </tr>
            )
          )}
        </SimpleTable>
      </div>
      <OrderSummary orderSummary={orderSummary} />
      <OrderInformation
        shippingAddress={shippingAddress}
        billingAddress={billingAddress}
        paymentMethod={paymentMethod ?? ""}
        shippingMethod={orderSummary.shippingMethod}
      />
    </>
  );
};

export default ItemsOrderedTab;
