import {
  getOrderInvoices,
  getOrderRefunds,
  getOrderShipments,
} from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { generateRoute } from "@/utils/helpers";
import { ORDER_DETAIL_TABS } from "@/constants";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import PrintAllItems from "@/components/OrderDetail/PrintAllItems";
import { getOrderDetailTaxSettings } from "@/actions/settings";
import { getLocaleDictionary } from "@/utils/dictionaries";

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
  } else if (tab === ORDER_DETAIL_TABS.SHIPMENTS) {
    response = await getOrderShipments({ orderId });
  } else if (tab === ORDER_DETAIL_TABS.REFUNDS) {
    response = await getOrderRefunds({ orderId });
  }

  if (!response?.data) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const localization = await getLocaleDictionary();
  const taxSettings = await getOrderDetailTaxSettings();

  const getPrintTitle = (tab: string) => {
    switch (tab) {
      case ORDER_DETAIL_TABS.INVOICES:
        return localization.orderDetails.allInvoices;
      case ORDER_DETAIL_TABS.SHIPMENTS:
        return localization.orderDetails.allShipments;
      case ORDER_DETAIL_TABS.REFUNDS:
        return localization.orderDetails.allRefunds;
      default:
        return '';
    }
  };

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(response?.data.orderDetails).length > 0 && <PrintTrigger />}
      {/* This will trigger print on page load */}
      <PrintAllItems
        response={response}
        tab={tab}
        taxSettings={taxSettings}
        printPDFTitle={`${localization.orderDetails.order} #${response.data?.orderDetails.orderId}-${getPrintTitle(tab)}`}
      />
    </div>
  );
};

export default PrintPage;
