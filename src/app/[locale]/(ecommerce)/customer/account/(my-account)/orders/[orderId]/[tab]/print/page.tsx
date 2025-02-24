import { getOrderInvoices } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { generateRoute } from "@/utils/helpers";
import { ORDER_DETAIL_TABS } from "@/constants";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import PrintAllInvoices from "@/components/OrderDetail/PrintAllInvoices";

const PrintPage = async ({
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
  }

  if (!response?.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(response?.data.orderDetails).length > 0 && <PrintTrigger />}
      {/* This will trigger print on page load */}
      {tab === ORDER_DETAIL_TABS.INVOICES && (
        <PrintAllInvoices response={response} />
      )}
    </div>
  );
};

export default PrintPage;
