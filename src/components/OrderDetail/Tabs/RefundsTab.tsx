import { useLocalization } from "@/contexts/LocalizationContext";
import { OrderAPI } from "headless-api-wrapper-types";
import SimpleTable from "../SimpleTable";
import { Button } from "headless-ui-components/Utilities/Button";

const RefundsTab = ({ items }: { items: OrderAPI.OrderDetails["items"] }) => {
  const { localization } = useLocalization();

  return (
    <>
      <div className="border-b pb-3 lg:pb-5 flex items-center justify-between flex-wrap gap-y-1.5 md:gap-y-0">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-auto">
          {localization.orderDetails.refund} #000000001
        </h3>
        <div className="flex items-center gap-x-5">
          <Button
            className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
            title={localization.orderDetails.printAllRefunds}
          >
            {localization.orderDetails.printAllRefunds}
          </Button>
          <Button
            className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
            title={localization.orderDetails.printRefund}
          >
            {localization.orderDetails.printRefund}
          </Button>
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <SimpleTable
          columns={[
            { title: localization.orderDetails.productName, key: "name" },
            { title: localization.orderDetails.sku, key: "sku" },
            { title: localization.orderDetails.price, key: "priceInclTax" },
            {
              title: localization.orderDetails.qty,
              key: "qtyRefunded",
            },
            {
              title: localization.orderDetails.subtotal,
              key: "rowTotalInclTax",
            },
            {
              title: localization.orderDetails.discountAmount,
              key: "discountAmount",
            },
            {
              title: localization.orderDetails.rowTotal,
              key: "rowTotal",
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
              qtyRefunded,
              rowTotalInclTax,
              rowTotal,
              discountAmount,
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
                    {qtyRefunded}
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
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  <p className="lg:text-lg text-lightgray text-nowrap">
                    {discountAmount}
                  </p>
                </td>
                <td className="py-4 px-2 border-b first:ps-0 last:pe-0">
                  <p className="lg:text-lg text-lightgray text-nowrap">
                    {rowTotal}
                  </p>
                </td>
              </tr>
            )
          )}
        </SimpleTable>
      </div>
    </>
  );
};

export default RefundsTab;
