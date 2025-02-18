import { getOrderDetails } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import OrderTabs from "@/components/OrderDetail/OrderTabs";
import { OrderAPI } from "headless-api-wrapper-types";
import { getLocaleDictionary } from "@/utils/dictionaries";
import OrderDetailHeader from "@/components/OrderDetail/OrderDetailHeader";
import OrderDetailStatusHistory from "@/components/OrderDetail/OrderDetailStatusHistory";

const OrderDetailPage = async ({
  params: { orderId },
}: {
  params: { orderId: number };
}) => {
  const localization = await getLocaleDictionary();

  const response: OrderAPI.OrderedItemResponse = await getOrderDetails({
    orderId,
  });

  if (!response.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const { orderDetails } = response.data;

  return (
    <>
      <OrderDetailHeader
        orderDetails={orderDetails}
        localization={localization}
      />

      <OrderDetailStatusHistory
        histories={[
          {
            createdAt: "2024-01-10 10:30:00",
            status: "Processing",
            comment: "Order placed successfully.",
          },
          {
            createdAt: "2024-01-10 10:30:00",
            status: "Processing",
            comment: "Order placed successfully.",
          },
        ]}
      />

      {/* Pass order details to client component */}
      <OrderTabs orderDetails={orderDetails} activeTab={"items-ordered"} />
    </>
  );
};

export default OrderDetailPage;
