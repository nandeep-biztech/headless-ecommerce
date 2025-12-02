"use client";

import React, { useEffect, useMemo, useState } from "react";
import { OrderAPI } from "headless-api-wrapper-types";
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
import { useRouter } from "nextjs-toploader/app";
import { getStatusColor, ORDER_DETAIL_TABS } from "@/constants";
import { reOrder } from "@/actions/order";
import { useSetting } from "@/contexts/SettingContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import { useCartDetails } from "@/contexts/CartContext";

interface OrderDetailLayoutProps {
  response:
    | OrderAPI.OrderedItemResponse
    | OrderAPI.OrderInvoiceResponse
    | OrderAPI.OrderShipmentResponse
    | OrderAPI.OrderRefundsResponse;
  tab: string;
}

const LinkComponent = (props: LinkProps) => <Link {...props} />;

const OrderDetailLayout: React.FC<OrderDetailLayoutProps> = ({
  response,
  tab,
}) => {
  const router = useRouter();
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const orderDetails = response.data?.orderDetails;
  const [isReordering, setIsReordering] = useState(false);
  const { orderDetailTaxSettings } = useSetting();
  const { refetchCartDetails } = useCartDetails();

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

  const handleReOrder = async () => {
    setIsReordering(true);
    const response = await reOrder(orderDetails.orderId);
    if (response?.status === "failure") {
      localStorage.setItem("reOrderMessage", JSON.stringify(response.message));
    }

    await refetchCartDetails().then(() => {
      router.push(ROUTES.CART);
    });
  };

  useEffect(() => {
    if (orderDetails) {
      setSEODetails({
        metaTitle: `${localization.orderDetails.order} #${orderDetails.orderId}`,
        metaDescription: `${localization.orderDetails.order} #${orderDetails.orderId}`,
        metaKeywords: `${localization.orderDetails.order} #${orderDetails.orderId}`,
      });
    }
  }, [orderDetails, localization.orderDetails.order, setSEODetails]);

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
        reorderHandler={handleReOrder}
        statusColor={getStatusColor(
          orderDetails.statusCode,
          orderDetails.status
        )}
        isReordering={isReordering}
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
        taxSettings={orderDetailTaxSettings}
      />
    </>
  );
};

export default OrderDetailLayout;
