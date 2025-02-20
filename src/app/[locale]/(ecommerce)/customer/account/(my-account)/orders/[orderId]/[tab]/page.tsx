import { getOrderInvoices } from "@/actions/order";
import { PRINTING_ROUTES, ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import OrderTabs from "@/components/OrderDetail/OrderTabs";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { formatDate, generateRoute } from "@/utils/helpers";
import { ORDER_DETAIL_TABS } from "@/constants";
import Link from "next/link";
import { OrderDetailHeader } from "headless-ui-components/OrderDetail";

const OrderDetailPage = async ({
  params: { orderId, tab },
}: {
  params: { orderId: number; tab: string };
}) => {
  if (
    !Object.values(ORDER_DETAIL_TABS).includes(tab) ||
    tab === ORDER_DETAIL_TABS.ITEMS_ORDERED
  ) {
    redirect(generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, { orderId }));
  }

  const localization = await getLocaleDictionary();

  let response = null;
  if (tab === ORDER_DETAIL_TABS.INVOICES) {
    response = await getOrderInvoices({ orderId });
  }

  if (!response?.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  return (
    <>
      <OrderDetailHeader
        orderDetails={{
          status: response?.data.orderDetails.status,
          orderId: response?.data.orderDetails.orderId,
          entityId: response?.data.orderDetails.entityId,
          createdAt: formatDate(response?.data.orderDetails.createdAt),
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
            orderId: response?.data.orderDetails.entityId,
          }
        )}
      />

      {/* Pass order details to client component */}
      <OrderTabs response={response} activeTab={tab} orderId={orderId} />
    </>
  );
};

export default OrderDetailPage;
