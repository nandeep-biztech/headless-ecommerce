"use client";
import React, { useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";
import { ROUTES } from "@/constants/route";
import { usePathname } from "next/navigation";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Breadcrumb } from "headless-ui-components";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const MyAccount = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [selectedTab, setSelectedTab] = useState("");
  const commonTabClassName =
    "data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0";

  useEffect(() => {
    // Match the tab value with the current route
    const tabValue = pathname.split("/").pop() || "dashboard";
    setSelectedTab(tabValue);
  }, [pathname]);
  const { storeURL, localization } = useLocalization();
  const tabList = [
    {
      value: "dashboard",
      href: ROUTES.MYACCOUNT_DASHBOARD,
      label: "Dashboard",
      className: `${commonTabClassName} lg:rounded-t-lg`,
    },
    {
      value: "edit",
      href: ROUTES.MYACCOUNT_EDIT,
      label: "Account Information",
      className: commonTabClassName,
    },
    {
      value: "address",
      href: ROUTES.MYACCOUNT_ADDRESS,
      label: "Address Book",
      className: commonTabClassName,
    },
    {
      value: "orders",
      href: ROUTES.MYACCOUNT_ORDERS,
      label: "My Orders",
      className: commonTabClassName,
    },
    {
      value: "wishlist",
      href: ROUTES.MYACCOUNT_WISHLIST,
      label: "My Wishlist",
      className: commonTabClassName,
    },
    {
      value: "reviews",
      href: ROUTES.MYACCOUNT_REVIEWS,
      label: "Reviews",
      className: commonTabClassName,
    },
    {
      value: "subscription",
      href: ROUTES.MYACCOUNT_SUBSCRIPTION,
      label: "Subscription",
      className: commonTabClassName,
    },
    { value: "tab9", label: "Signout", className: commonTabClassName },
  ];

  const currentTab = tabList.find((tab) => tab.value === selectedTab);

  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    ...(currentTab?.label
      ? [{ label: currentTab.label, href: `${storeURL}${currentTab.href}` }]
      : []),
  ];

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="">
        <div className="container container-small">
          <Tabs.Root
            className="w-full flex flex-wrap lg:items-start"
            value={selectedTab}
            onValueChange={(value) => setSelectedTab(value)}
            orientation="vertical"
          >
            <Tabs.List className="flex lg:flex-col overflow-x-auto w-full lg:w-80 bg-lightbg rounded-lg overflow-hidde *:border-b *:text-left *:text-nowrap *:xl:leading-8 *:p-3 lg:*:p-5 *:md:text-lg *:xl:text-xl *:font-medium *:transition-all *:duration-300 *:ease-in *:bg-transparent">
              {tabList.map((tab) => (
                <Tabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className={tab.className}
                >
                  {tab.href ? (
                    <Link href={`${storeURL}${tab.href}`}>{tab.label}</Link>
                  ) : (
                    tab.label
                  )}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <div className="flex-1 mt-5 lg:mt-0 lg:ps-7">{children}</div>
          </Tabs.Root>
        </div>
      </section>
    </>
  );
};

export default MyAccount;
