import { getOrderRefund } from "@/actions/order";
import { getOrderDetailTaxSettings } from "@/actions/settings";
import PrintAllItems from "@/components/OrderDetail/PrintAllItems";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { ORDER_DETAIL_TABS } from "@/constants";
import { ROUTES } from "@/constants/route";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { OrderAPI } from "headless-api-wrapper-types";
import { redirect } from "next/navigation";

const PrintRefundPage = async ({
  params: { refundId },
}: {
  params: { refundId: number };
}) => {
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

  const taxSettings = await getOrderDetailTaxSettings();

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(orderDetails).length > 0 && <PrintTrigger />}
      <PrintAllItems
        response={refundResponse}
        tab={ORDER_DETAIL_TABS.REFUNDS}
        taxSettings={taxSettings}
        printPDFTitle={`${localization.orderDetails.refund} #${response.data?.refundDetails.refundId}`}
      />
    </div>
  );
};

export default PrintRefundPage;
