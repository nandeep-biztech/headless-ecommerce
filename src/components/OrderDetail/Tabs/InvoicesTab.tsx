"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { OrderAPI } from "headless-api-wrapper-types";
import SimpleTable from "../SimpleTable";
import OrderInformation from "../OrderInformation";
import OrderSummary from "../OrderSummary";
import Link from "next/link";
import { generateRoute } from "@/utils/helpers";
import { PROTECTED_ROUTES } from "@/constants/route";
import { ORDER_DETAIL_TABS } from "@/constants";

const InvoicesTab = ({
  response,
  isDisplayActions = true,
}: {
  response: OrderAPI.OrderInvoiceResponse;
  isDisplayActions?: boolean;
}) => {
  const { localization } = useLocalization();
  const orderInvoiceResponse =
    response.data ?? ({} as OrderAPI.OrderInvoiceResponse["data"]);

  return (
    <>
      {isDisplayActions && orderInvoiceResponse?.orderDetails.entityId && (
        <Link
          className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0 mb-6"
          title={localization.orderDetails.printAllInvoices}
          href={generateRoute(PROTECTED_ROUTES.PRINT_ALL_INVOICES, {
            orderId: orderInvoiceResponse?.orderDetails.entityId,
            tab: ORDER_DETAIL_TABS.INVOICES,
          })}
          target="_blank"
        >
          {localization.orderDetails.printAllInvoices}
        </Link>
      )}
      {orderInvoiceResponse?.invoices.map((invoice) => (
        <div
          className="mb-7 md:mb-10 xl:mb-12 last:mb-0"
          key={invoice.invoiceId}
        >
          <div className="border-b pb-3 lg:pb-5 flex items-center justify-between flex-wrap gap-y-1.5 md:gap-y-0">
            <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-auto">
              {localization.orderDetails.invoice} #{invoice.invoiceId}
            </h3>
            {isDisplayActions && (
              <div className="flex items-center gap-x-5">
                <Link
                  className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
                  title={localization.orderDetails.printInvoice}
                  href={generateRoute(PROTECTED_ROUTES.PRINT_INVOICE, {
                    orderId: orderInvoiceResponse?.orderDetails.entityId,
                    invoiceId: invoice.entityId,
                  })}
                  target="_blank"
                >
                  {localization.orderDetails.printInvoice}
                </Link>
              </div>
            )}
          </div>
          <div className="w-full overflow-x-auto">
            <SimpleTable
              columns={[
                { title: localization.orderDetails.productName, key: "name" },
                { title: localization.orderDetails.sku, key: "sku" },
                { title: localization.orderDetails.price, key: "priceInclTax" },
                {
                  title: localization.orderDetails.qtyInvoiced,
                  key: "qtyInvoiced",
                },
                {
                  title: localization.orderDetails.subtotal,
                  key: "rowTotalInclTax",
                },
              ]}
            >
              {invoice.items.map(
                ({
                  itemId,
                  name,
                  attributes,
                  customOptions,
                  sku,
                  priceInclTax,
                  price,
                  qtyInvoiced,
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
                      <p className="lg:text-lg text-lightgray font-medium">
                        {qtyInvoiced}
                      </p>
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
          <OrderSummary orderSummary={invoice.invoiceSummary} />
        </div>
      ))}
      {orderInvoiceResponse && (
        <OrderInformation
          shippingAddress={orderInvoiceResponse.shippingAddress}
          billingAddress={orderInvoiceResponse.billingAddress}
          paymentMethod={orderInvoiceResponse.paymentMethod}
          shippingMethod={orderInvoiceResponse.shippingMethod}
        />
      )}
    </>
  );
};

export default InvoicesTab;
