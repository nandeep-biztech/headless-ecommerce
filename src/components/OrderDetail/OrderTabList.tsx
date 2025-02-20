"use client";

import { ORDER_DETAIL_TABS } from "@/constants";
import { useLocalization } from "@/contexts/LocalizationContext";
import * as Tabs from "@radix-ui/react-tabs";
import { OrderAPI } from "headless-api-wrapper-types";
import { useMemo } from "react";

const OrderTabList = ({
  response,
}: {
  response: OrderAPI.OrderedItemResponse | OrderAPI.OrderInvoiceResponse;
}) => {
  const { localization } = useLocalization();

  const orderDetails =
    response.data && "orderDetails" in response.data
      ? response.data.orderDetails
      : null;

  const tabs = useMemo(() => {
    const baseTabs: { name: string; value: string }[] = [
      {
        name: localization.orderDetails.itemsOrdered,
        value: ORDER_DETAIL_TABS.ITEMS_ORDERED,
      },
    ];

    const dynamicTabs = [
      orderDetails?.hasInvoices
        ? {
            name: localization.orderDetails.invoices,
            value: ORDER_DETAIL_TABS.INVOICES,
          }
        : null,
      orderDetails?.hasShipments
        ? {
            name: localization.orderDetails.shipments,
            value: ORDER_DETAIL_TABS.SHIPMENTS,
          }
        : null,
      orderDetails?.hasRefunds
        ? {
            name: localization.orderDetails.refunds,
            value: ORDER_DETAIL_TABS.REFUNDS,
          }
        : null,
    ].filter((tab): tab is { name: string; value: string } => Boolean(tab));

    return [...baseTabs, ...dynamicTabs];
  }, [localization, orderDetails]);

  return (
    <Tabs.List className="flex border-b mb-5 overflow-x-auto">
      {tabs.map((tab) => (
        <Tabs.Trigger
          key={tab.value}
          className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-primary data-[state=active]:text-primary md:py-2 mx-6 text-center"
          value={tab.value}
          title={tab.name}
        >
          <h2 className="text-inherit">{tab.name}</h2>
        </Tabs.Trigger>
      ))}
    </Tabs.List>
  );
};

export default OrderTabList;
