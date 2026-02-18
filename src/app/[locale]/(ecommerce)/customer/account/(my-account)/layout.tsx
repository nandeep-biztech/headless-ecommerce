"use client";
import React, { useEffect, useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";
import { ROUTES } from "@/constants/route";
import { usePathname } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useLocalization } from "@/contexts/LocalizationContext";
import { Breadcrumb } from "headless-ui-components/Utilities/Breadcrumb";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { BreadcrumbItem } from "@/types/productList.types";
import { useSetting } from "@/contexts/SettingContext";
import { useRecentlyOrderedItems } from "@/hooks/useRecentlyOrderedItems";
import { useRecentlyWishlistItems } from "@/hooks/useRecentlyWishlistItems";
import { Alert } from "headless-ui-components/Utilities/Alert";
import {
  RecentlyOrderItems,
  RecentlyWishlistItems,
} from "headless-ui-components/ProductList";
import RecentlyOrderItemsSkeleton from "@/components/ProductList/RecentlyOrderItemsSkeleton";
import RecentlyWishlistItemsSkeleton from "@/components/ProductList/RecentlyWishlistItemsSkeleton";
import { generateProductLink as generateProductLinkHelper } from "@/utils/helpers";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import { useWishlistItems } from "@/contexts/WishlistContext";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const MyAccount = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const isPrintingPage = pathname.includes("/print");
  const [selectedTab, setSelectedTab] = useState("");
  const { handleLogout } = useAuthenticate();
  const { designerSettings } = useSetting();
  const commonTabClassName =
    "data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0";
  const {
    recentlyOrderedItems,
    isLoading: isRecentlyOrderedItemsLoading,
    isAddToCartExecuting: isRecentlyOrderedItemsAddToCartExecuting,
    selectedItems,
    handleItemSelection,
    handleAddSelectedToCart,
    alert: recentlyOrderedAlert,
    clearAlert: recentlyOrderedClearAlert,
  } = useRecentlyOrderedItems();
  const {
    wishlistItems,
    isLoading: isWishlistItemsLoading,
    isAddingCartItem,
    isRemovingWishlistItem,
    handleAddWishlistItemToCart,
    handleRemoveWishlistItem,
    cartAlert: recentlyWishlistCartAlert,
    clearCartAlert: recentlyWishlistCartClearAlert,
  } = useRecentlyWishlistItems();

  const { storeURL, localization } = useLocalization();
  const { wishlistCount } = useWishlistItems();
  const tabList = useMemo(
    () => [
      {
        value: "dashboard",
        href: ROUTES.MYACCOUNT_DASHBOARD,
        label: localization.customer.account.dashboard,
        className: `${commonTabClassName} lg:rounded-t-lg`,
      },
      {
        value: "information",
        href: ROUTES.MYACCOUNT_INFORMATION,
        label: localization.customer.account.accountInformation,
        className: commonTabClassName,
      },
      {
        value: "addressBook",
        href: ROUTES.MYACCOUNT_ADDRESS,
        label: localization.customer.account.addressBook,
        className: commonTabClassName,
      },
      {
        value: "orders",
        href: ROUTES.MYACCOUNT_ORDERS,
        label: localization.customer.account.orders,
        className: commonTabClassName,
      },
      {
        value: "wishlist",
        href: ROUTES.MYACCOUNT_WISHLIST,
        label: localization.customer.account.wishlist,
        className: commonTabClassName,
      },
      {
        value: "reviews",
        href: ROUTES.MYACCOUNT_REVIEWS,
        label: localization.customer.reviews.title,
        className: commonTabClassName,
      },
      ...(designerSettings.isPdEnable
        ? [
            {
              value: "my-designs",
              href: ROUTES.MYACCOUNT_MYDESIGN,
              label: localization.customer.account.myDesigns,
              className: commonTabClassName,
            },
            {
              value: "my-designed-order",
              href: ROUTES.MYACCOUNT_MYDESIGNORDERS,
              label: localization.customer.account.myDesignOrders,
              className: commonTabClassName,
            },
          ]
        : []),
      ...(designerSettings.rfqEnable
        ? [
            {
              value: "my-quotes",
              href: ROUTES.MYACCOUNT_QUOTES,
              label: localization.quote.myQuotes,
              className: commonTabClassName,
            },
          ]
        : []),
      {
        value: "subscription",
        href: ROUTES.MYACCOUNT_SUBSCRIPTION,
        label: localization.customer.account.subscription,
        className: commonTabClassName,
      },
      {
        value: "signout",
        label: localization.customer.account.signout,
        className: commonTabClassName,
      },
    ],
    [localization, commonTabClassName]
  );

  const [breadcrumbItems, setBreadcrumbItems] = useState<BreadcrumbItem[]>([]);

  useEffect(() => {
    const storeURLSegments = storeURL.split("/").filter(Boolean); // Remove empty strings
    const pathSegments = pathname.split("/").filter(Boolean);

    // Check if the last segment of storeURL matches the first segment of pathname
    const isLocaleFromURL =
      storeURLSegments[storeURLSegments.length - 1] === pathSegments[0];

    // Also check the locale format as a backup
    const isLocaleFormat = /^[a-z]{2}(-[A-Z]{2})?$/.test(pathSegments[0]);

    const isLocale = isLocaleFromURL || isLocaleFormat;
    const filteredPath = `/${pathSegments.slice(isLocale ? 1 : 0).join("/")}`;

    const tab =
      tabList.find((tab) => tab.href && filteredPath.startsWith(tab.href)) ||
      null;
    setSelectedTab(tab?.value ?? "dashboard");

    const currentTab = tabList.find((tabItem) => tabItem.value === tab?.value);
    const updatedBreadcrumbItems = [
      { label: localization.general.home, href: `${storeURL}` },
      ...(currentTab?.label ? [{ label: currentTab.label }] : []),
    ];
    setBreadcrumbItems(updatedBreadcrumbItems);
  }, [pathname, storeURL, localization.general.home, tabList]);

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  if (isPrintingPage) return <>{children}</>;

  return (
    <>
      <Breadcrumb LinkComponent={BreadcrumbLink} items={breadcrumbItems} />
      <section className="">
        <div className="container container-small">
          {recentlyOrderedAlert && (
            <Alert
              message={recentlyOrderedAlert.message}
              type={recentlyOrderedAlert.type}
              onClose={recentlyOrderedClearAlert}
            />
          )}

          {recentlyWishlistCartAlert && (
            <Alert
              message={recentlyWishlistCartAlert.message}
              type={recentlyWishlistCartAlert.type}
              onClose={recentlyWishlistCartClearAlert}
            />
          )}
          <Tabs.Root
            className="w-full flex flex-wrap lg:items-start"
            value={selectedTab}
            onValueChange={(value) => {
              if (value === "signout") {
                handleLogout();
              } else {
                setSelectedTab(value);
              }
            }}
            orientation="vertical"
          >
            <div className="max-lg:overflow-x-auto max-lg:bg-lightbg max-lg:rounded-lg">
              <Tabs.List className="flex lg:flex-col w-full lg:w-80 lg:bg-lightbg lg:rounded-lg  *:border-b *:text-left *:text-nowrap *:xl:leading-8 *:p-3 lg:*:p-5 *:md:text-lg *:xl:text-xl *:font-medium *:transition-all *:duration-300 *:ease-in *:bg-transparent">
                {tabList.map((tab) => (
                  <Tabs.Trigger
                    key={tab.value}
                    value={tab.value}
                    className={tab.className}
                    onClick={(e) => {
                      if (tab.value === "signout") {
                        e.preventDefault();
                        // Don't navigate for signout, let onValueChange handle it
                        return;
                      }
                      if (tab.href) {
                        router.push(`${storeURL}${tab.href}`);
                      }
                    }}
                  >
                    {tab.href ? (
                      <Link href={`${storeURL}${tab.href}`}>{tab.label}</Link>
                    ) : (
                      tab.label
                    )}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              <RecentlyOrderItems
                className="w-80 mt-10 hidden lg:block"
                recentlyOrderedItems={recentlyOrderedItems}
                isLoading={isRecentlyOrderedItemsLoading}
                isAddToCartExecuting={isRecentlyOrderedItemsAddToCartExecuting}
                selectedItems={selectedItems}
                onItemSelection={handleItemSelection}
                onAddSelectedToCart={handleAddSelectedToCart}
                localization={{
                  recentlyOrderedItems:
                    localization.products.recentlyOrderedItems,
                  cart: localization.products.cart,
                  viewAll: localization.general.viewAll,
                }}
                LinkComponent={Link}
                RecentlyOrderItemsSkeleton={RecentlyOrderItemsSkeleton}
                myOrdersLink={`${storeURL}${ROUTES.MYACCOUNT_ORDERS}`}
              />
              <RecentlyWishlistItems
                className="w-80 pt-10 hidden lg:block"
                wishlistItems={wishlistItems}
                isLoading={isWishlistItemsLoading}
                addingCartItems={isAddingCartItem}
                onAddWishlistItemToCart={handleAddWishlistItemToCart}
                onRemoveWishlistItem={handleRemoveWishlistItem}
                isRemovingWishlistItem={isRemovingWishlistItem}
                localization={{
                  recentlyWishlistItems:
                    localization.products.recentlyWishlistItems,
                  cart: localization.products.cart,
                  goToWishlist: localization.general.goToWishlist,
                  delete: localization.general.delete,
                  item: localization.cart.item,
                  items: localization.cart.items,
                }}
                LinkComponent={Link}
                RecentlyWishlistItemsSkeleton={RecentlyWishlistItemsSkeleton}
                myWishlistLink={`${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`}
                generateProductLink={generateProductLink}
                wishlistCount={wishlistCount ?? 0}
                defaultImage={DEFAULT_IMAGE_PATH}
              />
            </div>
            <div
              className="w-full lg:w-[calc(100%-320px)] mt-5 lg:mt-0 lg:ps-7"
              id="accountTop"
            >
              {children}
            </div>
          </Tabs.Root>
          <RecentlyOrderItems
            className="w-full mt-10 block lg:hidden"
            recentlyOrderedItems={recentlyOrderedItems}
            isLoading={isRecentlyOrderedItemsLoading}
            isAddToCartExecuting={isRecentlyOrderedItemsAddToCartExecuting}
            selectedItems={selectedItems}
            onItemSelection={handleItemSelection}
            onAddSelectedToCart={handleAddSelectedToCart}
            localization={{
              recentlyOrderedItems: localization.products.recentlyOrderedItems,
              cart: localization.products.cart,
              viewAll: localization.general.viewAll,
            }}
            LinkComponent={Link}
            RecentlyOrderItemsSkeleton={RecentlyOrderItemsSkeleton}
            myOrdersLink={`${storeURL}${ROUTES.MYACCOUNT_ORDERS}`}
          />
          <RecentlyWishlistItems
            className="w-full pt-10 block lg:hidden"
            wishlistItems={wishlistItems}
            isLoading={isWishlistItemsLoading}
            addingCartItems={isAddingCartItem}
            onAddWishlistItemToCart={handleAddWishlistItemToCart}
            onRemoveWishlistItem={handleRemoveWishlistItem}
            isRemovingWishlistItem={isRemovingWishlistItem}
            localization={{
              recentlyWishlistItems:
                localization.products.recentlyWishlistItems,
              cart: localization.products.cart,
              goToWishlist: localization.general.goToWishlist,
              delete: localization.general.delete,
              item: localization.cart.item,
              items: localization.cart.items,
            }}
            LinkComponent={Link}
            RecentlyWishlistItemsSkeleton={RecentlyWishlistItemsSkeleton}
            myWishlistLink={`${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`}
            generateProductLink={generateProductLink}
            wishlistCount={wishlistCount ?? 0}
            defaultImage={DEFAULT_IMAGE_PATH}
          />
        </div>
      </section>
    </>
  );
};

export default MyAccount;
