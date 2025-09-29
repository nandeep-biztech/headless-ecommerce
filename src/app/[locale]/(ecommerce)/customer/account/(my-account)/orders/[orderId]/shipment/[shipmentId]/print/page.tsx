import { getOrderShipment } from "@/actions/order";
import PrintAllItems from "@/components/OrderDetail/PrintAllItems";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { ORDER_DETAIL_TABS } from "@/constants";
import { ROUTES } from "@/constants/route";
import { getLocaleDictionary } from "@/modules/translation";
import { OrderAPI } from "headless-api-wrapper-types";
import { redirect } from "next/navigation";

const PrintShipmentPage = async (
  props: {
    params: Promise<{ shipmentId: number }>;
  }
) => {
  const params = await props.params;

  const {
    shipmentId
  } = params;

  const response: OrderAPI.ShipmentDetailsResponse = await getOrderShipment({
    shipmentId,
  });

  const orderDetails = response.data?.orderDetails;

  if (!orderDetails) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const localization = await getLocaleDictionary();
  const shipmentResponse: OrderAPI.OrderShipmentResponse = {
    ...response,
    data: {
      orderDetails: response.data?.orderDetails as OrderAPI.OrderDetails,
      billingAddress: response.data
        ?.billingAddress as OrderAPI.OrderAddressDetails,
      shippingAddress: response.data
        ?.shippingAddress as OrderAPI.OrderAddressDetails,
      shipments: response.data?.shipmentDetails
        ? [response.data.shipmentDetails]
        : [],
      shippingMethod: response.data?.shippingMethod ?? "",
      paymentMethod: response.data?.paymentMethod ?? "",
    },
  };

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(orderDetails).length > 0 && <PrintTrigger />}
      <PrintAllItems
        response={shipmentResponse}
        tab={ORDER_DETAIL_TABS.SHIPMENTS}
        printPDFTitle={`${localization.orderDetails.shipment} #${response.data?.shipmentDetails.shipmentId}`}
      />
    </div>
  );
};

export default PrintShipmentPage;
