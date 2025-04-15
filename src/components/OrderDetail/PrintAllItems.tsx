"use client";

import React, { useEffect, useMemo } from "react";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { formatDate } from "@/utils/helpers";
import { OrderAPI } from "headless-api-wrapper-types";
import {
  InvoicesTab,
  OrderDetailHeader,
  RefundsTab,
  ShipmentsTab,
} from "headless-ui-components/OrderDetail";
import Image from "next/image";
import { redirect } from "next/navigation";
import { ORDER_DETAIL_TABS, STATUS_COLORS } from "@/constants";
import { useLogoContext } from "@/contexts/LogoContext";
import { useSetting } from "@/contexts/SettingContext";
import { useSEODetails } from "@/hooks/useSEODetails";

interface PrintAllItemsProps {
  response:
    | OrderAPI.OrderInvoiceResponse
    | OrderAPI.OrderShipmentResponse
    | OrderAPI.OrderRefundsResponse;
  tab: string;
  printPDFTitle?: string;
}

const PrintAllItems: React.FC<PrintAllItemsProps> = ({
  response,
  tab,
  printPDFTitle,
}) => {
  const { logo } = useLogoContext();
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const { orderDetailTaxSettings } = useSetting();

  const orderDetails = response.data?.orderDetails;
  if (!orderDetails) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  useEffect(() => {
    setSEODetails({
      metaTitle: `${printPDFTitle}`,
      metaDescription: `${printPDFTitle}`,
      metaKeywords: `${printPDFTitle}`,
    });
  });

  const logoConfigurations = useMemo(
    () => ({
      url: logo?.image ?? "",
      width: 200,
      height: 200,
      title: logo?.imageAlt ?? "",
    }),
    [logo]
  );

  const headerLocalization = useMemo(
    () => ({
      order: localization.orderDetails.order,
      status: localization.orderDetails.status,
      createdAt: localization.orderDetails.createdAt,
      reorder: localization.orderDetails.reorder,
      printOrder: localization.orderDetails.printOrder,
    }),
    [localization]
  );

  const invoiceLocalization = useMemo(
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
      printAllInvoices: localization.orderDetails.printAllInvoices,
      printInvoice: localization.orderDetails.printInvoice,
      invoice: localization.orderDetails.invoice,
      qtyInvoiced: localization.orderDetails.qtyInvoiced,
      discount: localization.cart.discount,
    }),
    [localization]
  );

  const shipmentLocalization = useMemo(
    () => ({
      ...invoiceLocalization,
      shipment: localization.orderDetails.shipment,
      printAllShipments: localization.orderDetails.printAllShipments,
      printShipment: localization.orderDetails.printShipment,
      trackThisShipment: localization.orderDetails.trackThisShipment,
      qtyShipped: localization.orderDetails.qtyShipped,
    }),
    [invoiceLocalization, localization]
  );

  const refundLocalization = useMemo(
    () => ({
      ...invoiceLocalization,
      refund: localization.orderDetails.refund,
      printRefund: localization.orderDetails.printRefund,
      printAllRefunds: localization.orderDetails.printAllRefunds,
      discountAmount: localization.orderDetails.discountAmount,
      rowTotal: localization.orderDetails.rowTotal,
    }),
    [invoiceLocalization, localization]
  );

  return (
    <>
      <OrderDetailHeader
        orderDetails={{
          status: orderDetails.status,
          orderId: orderDetails.orderId,
          entityId: orderDetails.entityId,
          createdAt: formatDate(orderDetails.createdAt),
          canReorder: orderDetails.canReorder,
        }}
        localization={headerLocalization}
        isPrintOrderVisible={false}
        isReorderVisible={false}
        isDisplayLogo={true}
        logoConfigurations={logoConfigurations}
        ImageComponent={Image}
        statusColor={
          STATUS_COLORS[
            (
              orderDetails.statusCode ?? orderDetails.status
            ).toLowerCase() as keyof typeof STATUS_COLORS
          ]
        }
      />
      {tab === ORDER_DETAIL_TABS.INVOICES && (
        <InvoicesTab
          response={response as OrderAPI.OrderInvoiceResponse}
          localization={invoiceLocalization}
          isPrintAllInvoiceVisible={false}
          isPrintInvoiceVisible={false}
          taxSettings={orderDetailTaxSettings}
          showTaxSummaryForPrintPage={true}
        />
      )}
      {tab === ORDER_DETAIL_TABS.REFUNDS && (
        <RefundsTab
          response={response as OrderAPI.OrderRefundsResponse}
          localization={refundLocalization}
          isPrintAllRefundsVisible={false}
          isPrintRefundVisible={false}
          taxSettings={orderDetailTaxSettings}
          showTaxSummaryForPrintPage={true}
        />
      )}
      {tab === ORDER_DETAIL_TABS.SHIPMENTS && (
        <ShipmentsTab
          response={response as OrderAPI.OrderShipmentResponse}
          localization={shipmentLocalization}
          isPrintAllShipmentsVisible={false}
          isPrintShipmentVisible={false}
        />
      )}
    </>
  );
};

export default PrintAllItems;
