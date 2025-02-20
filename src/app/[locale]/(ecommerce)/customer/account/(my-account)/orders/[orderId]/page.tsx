import { getOrderDetails } from "@/actions/order";
import { PRINTING_ROUTES, ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { OrderAPI } from "headless-api-wrapper-types";
import { getLocaleDictionary } from "@/utils/dictionaries";
import {
  OrderDetailHeader,
  OrderDetailStatusHistory,
} from "headless-ui-components/OrderDetail";
import Link from "next/link";
import { formatDate, generateRoute } from "@/utils/helpers";
import OrderTabs from "@/components/OrderDetail/OrderTabs";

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
        orderDetails={{
          status: orderDetails.status,
          orderId: orderDetails.orderId,
          entityId: orderDetails.entityId,
          createdAt: formatDate(orderDetails.createdAt),
        }}
        localization={{
          order: localization.orderDetails.order,
          status: localization.orderDetails.status,
          createdAt: localization.orderDetails.createdAt,
          reorder: localization.orderDetails.reorder,
          printOrder: localization.orderDetails.printOrder,
        }}
        LinkComponent={Link}
        printOrderDetailsRoute={generateRoute(
          PRINTING_ROUTES.PRINT_ORDER_DETAILS,
          {
            orderId: orderDetails.entityId,
          }
        )}
      />

      <OrderDetailStatusHistory
        histories={orderDetails.statusHistories}
        heading={localization.orderDetails.aboutYourOrder}
        formatDate={formatDate}
      />

      {/* Pass order details to client component */}
      <OrderTabs
        response={response}
        activeTab={"items-ordered"}
        orderId={orderId}
      />
    </>
  );
};

export default OrderDetailPage;
