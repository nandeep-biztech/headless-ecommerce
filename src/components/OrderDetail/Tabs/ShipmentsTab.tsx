import { useLocalization } from "@/contexts/LocalizationContext";
import { OrderAPI } from "headless-api-wrapper-types";
import SimpleTable from "../SimpleTable";
import { Button } from "headless-ui-components/Utilities/Button";

const ShipmentsTab = ({ items }: { items: OrderAPI.OrderDetails["items"] }) => {
  const { localization } = useLocalization();

  return (
    <>
      <div className="border-b pb-3 lg:pb-5 flex items-center justify-between flex-wrap gap-y-1.5 md:gap-y-0">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-auto">
          {localization.orderDetails.shipment} #000000001
        </h3>
        <div className="flex items-center gap-x-5">
          <Button
            className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
            title={localization.orderDetails.printAllShipments}
          >
            {localization.orderDetails.printAllShipments}
          </Button>
          <Button
            className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
            title={localization.orderDetails.printShipment}
          >
            {localization.orderDetails.printShipment}
          </Button>
          <Button
            className="text-sm md:text-base text-primary font-bold underline underline-offset-2 hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0"
            title={localization.orderDetails.trackThisShipment}
          >
            {localization.orderDetails.trackThisShipment}
          </Button>
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <SimpleTable
          columns={[
            { title: localization.orderDetails.productName, key: "name" },
            { title: localization.orderDetails.sku, key: "sku" },
            {
              title: localization.orderDetails.qtyShipped,
              key: "qtyShipped",
            },
          ]}
        >
          {items.map(
            ({ itemId, name, attributes, customOptions, sku, qtyShipped }) => (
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
                  <p className="lg:text-lg text-lightgray font-medium">
                    {qtyShipped}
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

export default ShipmentsTab;
