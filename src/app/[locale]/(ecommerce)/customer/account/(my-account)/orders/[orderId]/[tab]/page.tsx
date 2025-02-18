import { getOrderDetails, getOrderInvoices } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import OrderTabs from "@/components/OrderDetail/OrderTabs";
import { getLocaleDictionary } from "@/utils/dictionaries";
import OrderDetailHeader from "@/components/OrderDetail/OrderDetailHeader";
import { generateRoute } from "@/utils/helpers";
import { ORDER_DETAIL_TABS } from "@/constants";

const OrderDetailPage = async ({
  params: { orderId, tab },
}: {
  params: { orderId: number; tab: string };
}) => {
  // Redirect if the tab is invalid or is the default 'ITEMS_ORDERED' tab
  if (
    !Object.values(ORDER_DETAIL_TABS).includes(tab) ||
    tab === ORDER_DETAIL_TABS.ITEMS_ORDERED
  ) {
    redirect(generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, { orderId }));
  }

  const localization = await getLocaleDictionary();

  // Fetch data based on tab selection using conditional destructuring
  const response =
    tab === ORDER_DETAIL_TABS.INVOICES
      ? await getOrderInvoices({ orderId })
      : await getOrderDetails({ orderId });

  if (!response?.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }
  
  const orderDetails =
    "orderDetails" in response.data ? response.data.orderDetails : null;

  return (
    <>
      <OrderDetailHeader
        orderDetails={orderDetails}
        localization={localization}
      />

      {/* Pass order details to client component */}
      <OrderTabs orderDetails={orderDetails} activeTab={tab} />
    </>
  );
};

export default OrderDetailPage;
