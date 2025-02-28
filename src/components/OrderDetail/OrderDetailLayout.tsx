"use client";

import React, { useMemo } from "react";
import { OrderAPI, SettingsAPI } from "headless-api-wrapper-types";
import {
  OrderDetailHeader,
  OrderDetailStatusHistory,
} from "headless-ui-components/OrderDetail";
import OrderTabs from "./OrderTabs";
import { formatDate, generateRoute } from "@/utils/helpers";
import { useLocalization } from "@/contexts/LocalizationContext";
import Link, { LinkProps } from "next/link";
import { PRINTING_ROUTES, ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { ORDER_DETAIL_TABS, STATUS_COLORS } from "@/constants";

interface OrderDetailLayoutProps {
  response:
    | OrderAPI.OrderedItemResponse
    | OrderAPI.OrderInvoiceResponse
    | OrderAPI.OrderShipmentResponse
    | OrderAPI.OrderRefundsResponse;
  tab: string;
  taxSettings: SettingsAPI.OrderTaxDisplaySettings;
}

const LinkComponent = (props: LinkProps) => <Link {...props} />;

const OrderDetailLayout: React.FC<OrderDetailLayoutProps> = ({
  response,
  tab,
  taxSettings,
}) => {
  const { localization } = useLocalization();
  const orderDetails = response.data?.orderDetails;

  if (!orderDetails) {
    redirect(ROUTES.MYACCOUNT_ORDERS);
  }

  const orderHistories: OrderAPI.StatusHistory[] = useMemo(() => {
    if (
      tab === ORDER_DETAIL_TABS.ITEMS_ORDERED &&
      "statusHistories" in orderDetails
    ) {
      return orderDetails.statusHistories.map((history) => ({
        ...history,
        createdAt: formatDate(history.createdAt, "DD MMM, YYYY hh:mm A"),
      }));
    }
    return [];
  }, [orderDetails, tab]);

  return (
    <>
      <OrderDetailHeader
        orderDetails={{
          status: orderDetails.status,
          orderId: orderDetails.orderId,
          entityId: orderDetails.entityId,
          createdAt: formatDate(orderDetails.createdAt),
        }}
        localization={{
          order: localization.orderDetails.order,
          status: localization.orderDetails.status,
          createdAt: localization.orderDetails.createdAt,
          reorder: localization.orderDetails.reorder,
          printOrder: localization.orderDetails.printOrder,
        }}
        LinkComponent={LinkComponent}
        printOrderDetailsRoute={generateRoute(
          PRINTING_ROUTES.PRINT_ORDER_DETAILS,
          {
            orderId: orderDetails.entityId,
          }
        )}
        statusColor={
          STATUS_COLORS[
            (
              orderDetails.statusCode ?? orderDetails.status
            ).toLowerCase() as keyof typeof STATUS_COLORS
          ]
        }
      />

      {tab === ORDER_DETAIL_TABS.ITEMS_ORDERED && orderHistories.length > 0 && (
        <OrderDetailStatusHistory
          histories={orderHistories}
          heading={localization.orderDetails.aboutYourOrder}
        />
      )}

      <OrderTabs
        response={response}
        activeTab={tab}
        orderId={orderDetails.entityId}
        taxSettings={taxSettings}
      />
    </>
  );
};

export default OrderDetailLayout;
