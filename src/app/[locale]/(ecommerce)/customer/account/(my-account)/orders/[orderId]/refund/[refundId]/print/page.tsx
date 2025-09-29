import { getOrderRefund } from "@/actions/order";
import PrintAllItems from "@/components/OrderDetail/PrintAllItems";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { ORDER_DETAIL_TABS } from "@/constants";
import { ROUTES } from "@/constants/route";
import { getLocaleDictionary } from "@/modules/translation";
import { OrderAPI } from "headless-api-wrapper-types";
import { redirect } from "next/navigation";

const PrintRefundPage = async (
  props: {
    params: Promise<{ refundId: number }>;
  }
) => {
  const params = await props.params;

  const {
    refundId
  } = params;

  const response: OrderAPI.RefundPrintResponse = await getOrderRefund({
    refundId,
  });

  const orderDetails = response.data?.orderDetails;

  if (!orderDetails) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const localization = await getLocaleDictionary();
  const refundResponse: OrderAPI.OrderRefundsResponse = {
    ...response,
    data: {
      orderDetails: response.data?.orderDetails as OrderAPI.OrderDetails,
      billingAddress: response.data
        ?.billingAddress as OrderAPI.OrderAddressDetails,
      shippingAddress: response.data
        ?.shippingAddress as OrderAPI.OrderAddressDetails,
      refunds: response.data?.refundDetails
        ? [response.data.refundDetails]
        : [],
      shippingMethod: response.data?.shippingMethod ?? "",
      paymentMethod: response.data?.paymentMethod ?? "",
    },
  };

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(orderDetails).length > 0 && <PrintTrigger />}
      <PrintAllItems
        response={refundResponse}
        tab={ORDER_DETAIL_TABS.REFUNDS}
        printPDFTitle={`${localization.orderDetails.refund} #${response.data?.refundDetails.refundId}`}
      />
    </div>
  );
};

export default PrintRefundPage;
