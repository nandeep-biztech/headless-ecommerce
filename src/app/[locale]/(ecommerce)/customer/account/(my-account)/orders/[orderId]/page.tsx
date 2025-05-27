import { getOrderDetails } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { OrderAPI } from "headless-api-wrapper-types";
import OrderDetailLayout from "@/components/OrderDetail/OrderDetailLayout";
import { ORDER_DETAIL_TABS } from "@/constants";

const OrderDetailPage = async (
  props: {
    params: Promise<{ orderId: number }>;
  }
) => {
  const params = await props.params;

  const {
    orderId
  } = params;

  const response: OrderAPI.OrderedItemResponse = await getOrderDetails({
    orderId,
  });

  if (!response.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  return (
    <OrderDetailLayout
      response={response}
      tab={ORDER_DETAIL_TABS.ITEMS_ORDERED}
    />
  );
};

export default OrderDetailPage;
