"use client";

import { useRouter } from "next/navigation";
import { OrderAPI } from "headless-api-wrapper-types";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { ORDER_DETAIL_TABS } from "@/constants";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  TabView,
  ItemsOrderedTab,
  InvoicesTab,
} from "headless-ui-components/OrderDetail";
import Link from "next/link";

const OrderTabs = ({
  response,
  orderId,
  activeTab,
}: {
  response: OrderAPI.OrderedItemResponse | OrderAPI.OrderInvoiceResponse;
  orderId: number;
  activeTab: string;
}) => {
  const router = useRouter();
  const { localization } = useLocalization();

  const handleTabChange = (value: string) => {
    if (value === ORDER_DETAIL_TABS.ITEMS_ORDERED) {
      router.push(
        generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, {
          orderId: orderId,
        })
      );

      return;
    }

    router.push(
      generateRoute(ROUTES.MYACCOUNT_ORDER_INVOICES_SHIPMENTS_REFUNDS, {
        orderId: orderId,
        tab: value,
      })
    );
  };

  return (
    <TabView
      response={response}
      activeTab={activeTab}
      localization={{
        orderDetails: {
          itemsOrdered: localization.orderDetails.itemsOrdered,
          invoices: localization.orderDetails.invoices,
          shipments: localization.orderDetails.shipments,
          refunds: localization.orderDetails.refunds,
        },
      }}
      handleTabChange={handleTabChange}
      ORDER_DETAIL_TABS={ORDER_DETAIL_TABS}
    >
      {activeTab === ORDER_DETAIL_TABS.ITEMS_ORDERED && (
        <ItemsOrderedTab
          response={response as OrderAPI.OrderedItemResponse}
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
            },
            cart: {
              discount: localization.cart.discount,
            },
          }}
        />
      )}

      {activeTab === ORDER_DETAIL_TABS.INVOICES && (
        <InvoicesTab
          response={response as OrderAPI.OrderInvoiceResponse}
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
          isDisplayActions={true}
          LinkComponent={Link}
        />
      )}
    </TabView>
  );
};

export default OrderTabs;
