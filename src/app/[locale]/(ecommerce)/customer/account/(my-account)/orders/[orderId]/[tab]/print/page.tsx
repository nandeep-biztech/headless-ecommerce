import { getOrderInvoices } from "@/actions/order";
import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { formatDate, generateRoute } from "@/utils/helpers";
import { ORDER_DETAIL_TABS } from "@/constants";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import {
  InvoicesTab,
  OrderDetailHeader,
} from "headless-ui-components/OrderDetail";
import Image from "next/image";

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

  const localization = await getLocaleDictionary();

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
        ImageComponent={Image}
        isDisplayLogo={true}
        logoConfigurations={{
          url: "https://dev-headless-magento.printxpand.net/media/logo/default/Headless_logo.png",
          width: 200,
          height: 200,
          title: "Print Order Details",
          className: "Print Order Details",
        }}
      />

      {tab === ORDER_DETAIL_TABS.INVOICES && (
        <InvoicesTab
          response={response}
          localization={{
            orderDetails: {
              productName: localization.orderDetails.productName,
              sku: localization.orderDetails.sku,
              price: localization.orderDetails.price,
              qty: localization.orderDetails.qty,
              ordered: localization.orderDetails.ordered,
              shipped: localization.orderDetails.shipped,
              refunded: localization.orderDetails.refunded,
              subtotal: localization.orderDetails.subtotal,
              exclTax: localization.orderDetails.exclTax,
              inclTax: localization.orderDetails.inclTax,
              shippingHandling: localization.orderDetails.shippingHandling,
              grandTotal: localization.orderDetails.grandTotal,
              tax: localization.orderDetails.tax,
              orderInformation: localization.orderDetails.orderInformation,
              shipping: localization.orderDetails.shipping,
              billing: localization.orderDetails.billing,
              address: localization.orderDetails.address,
              methodInformation: localization.orderDetails.methodInformation,
              payment: localization.orderDetails.payment,
              printAllInvoices: localization.orderDetails.printAllInvoices,
              printInvoice: localization.orderDetails.printInvoice,
              invoice: localization.orderDetails.invoice,
              qtyInvoiced: localization.orderDetails.qtyInvoiced,
            },
            cart: {
              discount: localization.cart.discount,
            },
          }}
          isDisplayActions={false}
        />
      )}
    </div>
  );
};

export default PrintPage;
