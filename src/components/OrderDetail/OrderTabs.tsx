"use client";

import React, { useMemo } from "react";
import { useRouter } from 'nextjs-toploader/app';
import { OrderAPI, SettingsAPI } from "headless-api-wrapper-types";
import { generateRoute } from "@/utils/helpers";
import { PROTECTED_ROUTES, ROUTES } from "@/constants/route";
import { ORDER_DETAIL_TABS } from "@/constants";
import { useLocalization } from "@/contexts/LocalizationContext";
import {
  TabView,
  ItemsOrderedTab,
  InvoicesTab,
  ShipmentsTab,
  RefundsTab,
} from "headless-ui-components/OrderDetail";
import Link from "next/link";

interface OrderTabsProps {
  response:
    | OrderAPI.OrderedItemResponse
    | OrderAPI.OrderInvoiceResponse
    | OrderAPI.OrderShipmentResponse
    | OrderAPI.OrderRefundsResponse;
  orderId: string;
  activeTab: string;
  taxSettings: SettingsAPI.OrderTaxDisplaySettings;
}

const OrderTabs: React.FC<OrderTabsProps> = ({
  response,
  orderId,
  activeTab,
  taxSettings,
}) => {
  const router = useRouter();
  const { localization } = useLocalization();

  const handleTabChange = (value: string) => {
    const route =
      value === ORDER_DETAIL_TABS.ITEMS_ORDERED
        ? generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, { orderId })
        : generateRoute(ROUTES.MYACCOUNT_ORDER_INVOICES_SHIPMENTS_REFUNDS, {
            orderId,
            tab: value,
          });

    router.push(route);
  };

  const getPrintInvoiceRoute = (invoiceId: number) => {
    return generateRoute(PROTECTED_ROUTES.PRINT_INVOICE, {
      orderId,
      invoiceId,
    });
  };

  const getPrintShipmentRoute = (shipmentId: number) => {
    return generateRoute(PROTECTED_ROUTES.PRINT_SHIPMENT, {
      orderId,
      shipmentId,
    });
  };

  const getPrintRefundRoute = (refundId: number) => {
    return generateRoute(PROTECTED_ROUTES.PRINT_REFUND, {
      orderId,
      refundId,
    });
  };

  const localizationProps = useMemo(
    () => ({
      itemsOrdered: localization.orderDetails.itemsOrdered,
      invoices: localization.orderDetails.invoices,
      shipments: localization.orderDetails.shipments,
      refunds: localization.orderDetails.refunds,
    }),
    [localization]
  );

  const itemsOrderedLocalization = useMemo(
    () => ({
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
      phone: localization.customer.label.phoneNumber,
      address: localization.orderDetails.address,
      methodInformation: localization.orderDetails.methodInformation,
      payment: localization.orderDetails.payment,
      discount: localization.cart.discount,
    }),
    [localization]
  );

  const invoicesLocalization = useMemo(
    () => ({
      ...itemsOrderedLocalization,
      printAllInvoices: localization.orderDetails.printAllInvoices,
      printInvoice: localization.orderDetails.printInvoice,
      invoice: localization.orderDetails.invoice,
      qtyInvoiced: localization.orderDetails.qtyInvoiced,
    }),
    [itemsOrderedLocalization, localization]
  );

  const shipmentLocalization = useMemo(
    () => ({
      ...itemsOrderedLocalization,
      shipment: localization.orderDetails.shipment,
      printAllShipments: localization.orderDetails.printAllShipments,
      printShipment: localization.orderDetails.printShipment,
      trackThisShipment: localization.orderDetails.trackThisShipment,
      qtyShipped: localization.orderDetails.qtyShipped,
    }),
    [itemsOrderedLocalization, localization]
  );

  const refundLocalization = useMemo(
    () => ({
      ...itemsOrderedLocalization,
      refund: localization.orderDetails.refund,
      printRefund: localization.orderDetails.printRefund,
      printAllRefunds: localization.orderDetails.printAllRefunds,
      discountAmount: localization.orderDetails.discountAmount,
      rowTotal: localization.orderDetails.rowTotal,
    }),
    [itemsOrderedLocalization, localization]
  );

  return (
    <TabView
      response={response}
      activeTab={activeTab}
      localization={localizationProps}
      handleTabChange={handleTabChange}
      ORDER_DETAIL_TABS={ORDER_DETAIL_TABS}
    >
      {activeTab === ORDER_DETAIL_TABS.ITEMS_ORDERED && (
        <ItemsOrderedTab
          response={response as OrderAPI.OrderedItemResponse}
          localization={itemsOrderedLocalization}
          taxSettings={taxSettings}
        />
      )}
      {activeTab === ORDER_DETAIL_TABS.INVOICES && (
        <InvoicesTab
          response={response as OrderAPI.OrderInvoiceResponse}
          localization={invoicesLocalization}
          isPrintAllInvoiceVisible={true}
          isPrintInvoiceVisible={true}
          LinkComponent={Link}
          printAllInvoicesRoute={generateRoute(
            PROTECTED_ROUTES.PRINT_ALL_INVOICES_SHIPMENTS_REFUNDS,
            { orderId, tab: ORDER_DETAIL_TABS.INVOICES }
          )}
          getPrintInvoiceRoute={getPrintInvoiceRoute}
          taxSettings={taxSettings}
        />
      )}
      {activeTab === ORDER_DETAIL_TABS.SHIPMENTS && (
        <ShipmentsTab
          response={response as OrderAPI.OrderShipmentResponse}
          localization={shipmentLocalization}
          isPrintAllShipmentsVisible={true}
          isPrintShipmentVisible={true}
          isTrackShipmentVisible={false}
          LinkComponent={Link}
          printAllShipmentRoute={generateRoute(
            PROTECTED_ROUTES.PRINT_ALL_INVOICES_SHIPMENTS_REFUNDS,
            { orderId, tab: ORDER_DETAIL_TABS.SHIPMENTS }
          )}
          getPrintShipmentRoute={getPrintShipmentRoute}
        />
      )}
      {activeTab === ORDER_DETAIL_TABS.REFUNDS && (
        <RefundsTab
          response={response as OrderAPI.OrderRefundsResponse}
          localization={refundLocalization}
          isPrintAllRefundsVisible={true}
          isPrintRefundVisible={true}
          LinkComponent={Link}
          printAllRefundsRoute={generateRoute(
            PROTECTED_ROUTES.PRINT_ALL_INVOICES_SHIPMENTS_REFUNDS,
            { orderId, tab: ORDER_DETAIL_TABS.REFUNDS }
          )}
          getPrintRefundRoute={getPrintRefundRoute}
          taxSettings={taxSettings}
        />
      )}
    </TabView>
  );
};

export default OrderTabs;
