"use client";

import * as Tabs from "@radix-ui/react-tabs";
import OrderTabList from "./OrderTabList";
import ItemsOrderedTab from "@/components/OrderDetail/Tabs/ItemsOrderedTab";
import InvoicesTab from "@/components/OrderDetail/Tabs/InvoicesTab";
import ShipmentsTab from "@/components/OrderDetail/Tabs/ShipmentsTab";
import RefundsTab from "@/components/OrderDetail/Tabs/RefundsTab";
import { useRouter } from "next/navigation";
import { OrderAPI } from "headless-api-wrapper-types";
import OrderInformation from "./OrderInformation";
import OrderSummary from "./OrderSummary";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { ORDER_DETAIL_TABS } from "@/constants";

const OrderTabs = ({
  orderDetails,
  activeTab,
}: {
  orderDetails: OrderAPI.OrderDetails;
  activeTab: string;
}) => {
  const router = useRouter();

  const { orderSummary, items } = orderDetails;

  const changeTab = (value: string) => {
    if (value === ORDER_DETAIL_TABS.ITEMS_ORDERED) {
      router.push(
        generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, {
          orderId: orderDetails.entityId,
        })
      );

      return;
    }

    router.push(
      generateRoute(ROUTES.MYACCOUNT_ORDER_INVOICES_SHIPMENTS_REFUNDS, {
        orderId: orderDetails.entityId,
        tab: value,
      })
    );
  };

  return (
    <Tabs.Root
      className="w-full"
      value={activeTab}
      onValueChange={changeTab}
      defaultValue={ORDER_DETAIL_TABS.ITEMS_ORDERED}
    >
      <OrderTabList />
      <div className="border rounded-lg p-4 lg:p-7">
        <div className="w-full overflow-x-auto">
          <Tabs.Content value={ORDER_DETAIL_TABS.ITEMS_ORDERED}>
            <ItemsOrderedTab items={items} />
          </Tabs.Content>
          <Tabs.Content value={ORDER_DETAIL_TABS.INVOICES}>
            <InvoicesTab items={items} />
          </Tabs.Content>
          <Tabs.Content value={ORDER_DETAIL_TABS.SHIPMENTS}>
            <ShipmentsTab items={items} />
          </Tabs.Content>
          <Tabs.Content value={ORDER_DETAIL_TABS.REFUNDS}>
            <RefundsTab items={items} />
          </Tabs.Content>
          {activeTab !== ORDER_DETAIL_TABS.SHIPMENTS && (
            <OrderSummary orderSummary={orderSummary} />
          )}
          <OrderInformation
            shippingAddress={orderDetails.shippingAddress}
            billingAddress={orderDetails.billingAddress}
            paymentMethod={orderDetails.paymentMethod}
            shippingMethod={orderDetails.orderSummary.shippingMethod}
          />
        </div>
      </div>
    </Tabs.Root>
  );
};

export default OrderTabs;
