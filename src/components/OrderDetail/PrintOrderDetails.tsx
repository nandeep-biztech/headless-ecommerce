"use client";

import React, { useEffect, useMemo } from "react";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { formatDate } from "@/utils/helpers";
import { OrderAPI } from "headless-api-wrapper-types";
import {
  ItemsOrderedTab,
  OrderDetailHeader,
} from "headless-ui-components/OrderDetail";
import Image from "next/image";
import { redirect } from "next/navigation";
import { STATUS_COLORS } from "@/constants";
import { useLogoContext } from "@/contexts/LogoContext";
import { useSetting } from "@/contexts/SettingContext";
import { useSEODetails } from "@/hooks/useSEODetails";

interface PrintOrderDetailProps {
  response: OrderAPI.OrderedItemResponse;
}

const PrintOrderDetails: React.FC<PrintOrderDetailProps> = ({ response }) => {
  const { logo } = useLogoContext();
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const orderDetails = response.data?.orderDetails;
  const { orderDetailTaxSettings } = useSetting();

  if (!orderDetails) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  useEffect(() => {
    if (orderDetails) {
      setSEODetails({
        metaTitle: `${localization.orderDetails.order} #${orderDetails.orderId}`,
        metaDescription: `${localization.orderDetails.order} #${orderDetails.orderId}`,
        metaKeywords: `${localization.orderDetails.order} #${orderDetails.orderId}`,
      });
    }
  }, [orderDetails, localization.orderDetails.order, setSEODetails]);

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
      <ItemsOrderedTab
        response={response}
        localization={itemsOrderedLocalization}
        taxSettings={orderDetailTaxSettings}
        showTaxSummaryForPrintPage={true}
      />
    </>
  );
};

export default PrintOrderDetails;
