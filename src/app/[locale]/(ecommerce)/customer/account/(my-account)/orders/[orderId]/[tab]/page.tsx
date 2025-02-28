import {
  getOrderInvoices,
  getOrderRefunds,
  getOrderShipments,
} from "@/actions/order";
import { redirect } from "next/navigation";
import { generateRoute } from "@/utils/helpers";
import { ORDER_DETAIL_TABS } from "@/constants";
import OrderDetailLayout from "@/components/OrderDetail/OrderDetailLayout";
import { ROUTES } from "@/constants/route";
import { getOrderDetailTaxSettings } from "@/actions/settings";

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

  let response = null;
  if (tab === ORDER_DETAIL_TABS.INVOICES) {
    response = await getOrderInvoices({ orderId });
  } else if (tab === ORDER_DETAIL_TABS.SHIPMENTS) {
    response = await getOrderShipments({ orderId });
  } else if (tab === ORDER_DETAIL_TABS.REFUNDS) {
    response = await getOrderRefunds({ orderId });
  }

  if (!response?.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const taxSettings = await getOrderDetailTaxSettings();

  return (
    <OrderDetailLayout
      response={response}
      tab={tab}
      taxSettings={taxSettings}
    />
  );
};

export default OrderDetailPage;
