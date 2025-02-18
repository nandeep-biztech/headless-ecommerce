"use client";

import { ORDER_DETAIL_TABS } from "@/constants";
import { useLocalization } from "@/contexts/LocalizationContext";
import * as Tabs from "@radix-ui/react-tabs";

const OrderTabList = () => {
  const { localization } = useLocalization();

  const tabs = [
    {
      name: localization.orderDetails.itemsOrdered,
      value: ORDER_DETAIL_TABS.ITEMS_ORDERED,
    },
    {
      name: localization.orderDetails.invoices,
      value: ORDER_DETAIL_TABS.INVOICES,
    },
    {
      name: localization.orderDetails.shipments,
      value: ORDER_DETAIL_TABS.SHIPMENTS,
    },
    {
      name: localization.orderDetails.refunds,
      value: ORDER_DETAIL_TABS.REFUNDS,
    },
  ];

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
