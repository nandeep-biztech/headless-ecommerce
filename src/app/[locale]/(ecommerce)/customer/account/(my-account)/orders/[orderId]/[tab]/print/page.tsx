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
import { getLocaleDictionary } from "@/modules/translation";

const PrintPage = async (
  props: {
    params: Promise<{ orderId: number; tab: string }>;
  }
) => {
  const params = await props.params;

  const {
    orderId,
    tab
  } = params;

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
        printPDFTitle={`${localization.orderDetails.order} #${response.data?.orderDetails.orderId}-${getPrintTitle(tab)}`}
      />
    </div>
  );
};

export default PrintPage;
