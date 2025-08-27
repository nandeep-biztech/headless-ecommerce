"use client";

import { LocalizationContext } from "@/contexts/LocalizationContext";
import { View } from "@/types/productList.types";
import { ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import { ProductListView } from "headless-ui-components/ProductList";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "nextjs-toploader/app";
import { useCallback, useContext, useEffect, useState, use } from "react";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { Breadcrumb } from "headless-ui-components/Utilities";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import { Alert, AlertContainer } from "headless-ui-components/Utilities/Alert";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { ROUTES } from "@/constants/route";
import { useSEODetails } from "@/hooks/useSEODetails";
import { useProductCard } from "@/hooks/useProductCard";
import { Button } from "headless-ui-components/Utilities/Button";
import { useCart } from "@/hooks/useCart";
import { generateProductLink as generateProductLinkHelper } from "@/utils/helpers";

const SharedWishlistPage = (props: { params: Promise<{ code: string }> }) => {
  const params = use(props.params);

  const { code } = params;

  const router = useRouter();
  const { localization, storeURL } = useContext(LocalizationContext);
  const { customerInfo } = useCustomerInfo();
  const { setSEODetails } = useSEODetails();
  const currentView = "list";

  const {
    cartAlert,
    clearCartAlert,
    wishlistAlert,
    clearWishlistAlert,
    checkProductInWishlist,
    getDefaultConfig,
  } = useProductCard("shared-wishlist");

  const {
    addAllToCartSharedWishlist,
    addAllToCartErrors,
    clearAllAddAllToCartErrors,
    clearAddAllToCartError,
    isAddingAllItemsToCart,
  } = useCart();

  const [wishlistState, setWishlistState] = useState<{
    items: WishlistAPI.WishlistItem[] | undefined;
    customerName: string;
    customerId: string;
    isLoading: boolean;
  }>({
    items: [],
    customerName: "",
    customerId: "",
    isLoading: true,
  });

  const fetchWishlist = useCallback(async () => {
    setWishlistState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response: WishlistAPI.ShareWishlistPageResponse = await fetchClient
        .endpoint(API_ROUTES.GET_SHARED_WISHLIST_ITEMS)
        .get({ code });

      setWishlistState({
        items: response.data?.items,
        customerName: response.data?.customerName ?? "",
        customerId: response.data?.customerId ?? "",
        isLoading: false,
      });
    } catch (error) {
      console.error("Failed to fetch shared wishlist items:", error);
      setWishlistState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [code]);

  useEffect(() => {
    const fetchData = async () => {
      await fetchWishlist();
    };

    fetchData();
  }, [fetchWishlist]);

  useEffect(() => {
    if (wishlistState.customerId && customerInfo?.id) {
      if (wishlistState.customerId === customerInfo.id.toString()) {
        router.push(ROUTES.MYACCOUNT_WISHLIST);
        return;
      }
    }
  }, [wishlistState.customerId, customerInfo?.id, router]);

  useEffect(() => {
    if (wishlistState.customerName) {
      setSEODetails({
        metaTitle: `${wishlistState.customerName} ${localization.products.wishlist}`,
        metaDescription: `${wishlistState.customerName} ${localization.products.wishlist}`,
        metaKeywords: `${wishlistState.customerName} ${localization.products.wishlist}`,
      });
    }
  }, [
    wishlistState.customerName,
    localization.products.wishlist,
    setSEODetails,
  ]);

  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: `${wishlistState.customerName} ${localization.products.wishlist}`,
    },
  ];

  if (!wishlistState.isLoading && (wishlistState.items ?? []).length === 0) {
    router.push("/not-found");
    return null;
  }

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  const handleSharedAddAllToCart = () => {
    addAllToCartSharedWishlist(code);
  };

  return (
    <>
      {wishlistState.isLoading ? (
        <ProductListBreadcrumbsSkeleton length={breadcrumbItems.length} />
      ) : (
        <Breadcrumb LinkComponent={Link} items={breadcrumbItems} />
      )}
      <div className="container container-small">
        <div className="border rounded-lg p-4 lg:p-7">
          {!wishlistState.isLoading &&
            wishlistState?.items &&
            wishlistState?.items.length > 0 && (
              <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap md:flex-nowrap max-[767px]:relative">
                <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-2/5 md:truncate md:pe-4">
                  {wishlistState.customerName} {localization.products.wishlist}
                </h3>
                <Button
                  title={localization.customer.label.addAllToCart}
                  className="btn btn-primary uppercase bg-transparent min-w-52 !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08] md:overflow-hidden md:whitespace-nowrap md:text-ellipsis md:flex md:items-center"
                  onClick={handleSharedAddAllToCart}
                  loading={isAddingAllItemsToCart}
                  disabled={isAddingAllItemsToCart}
                  spinnerTextColorClassName="*:!text-primary mx-auto"
                >
                  <i
                    className={`fa-solid fa-plus me-2 ${
                      isAddingAllItemsToCart ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`md:overflow-hidden md:text-ellipsis ${
                      isAddingAllItemsToCart ? "opacity-0" : ""
                    }`}
                  >
                    {localization.customer.label.addAllToCart}
                  </span>
                </Button>
              </div>
            )}
          <AlertContainer
            alerts={addAllToCartErrors}
            clearAllAlerts={clearAllAddAllToCartErrors}
            onCloseAlert={clearAddAllToCartError}
          />
          {wishlistAlert && (
            <Alert
              message={wishlistAlert.message}
              type={wishlistAlert.type}
              onClose={clearWishlistAlert}
              LinkComponent={Link}
              link={wishlistAlert.link}
              linkText={wishlistAlert.linkText}
              afterLinkMessage={wishlistAlert.afterLinkMessage}
            />
          )}
          {cartAlert && (
            <Alert
              message={cartAlert.message}
              type={cartAlert.type}
              onClose={clearCartAlert}
            />
          )}
          {wishlistState.isLoading ? (
            <ProductListSectionSkeleton
              view={currentView as View}
              displayPaginationSkeleton={false}
              displayListHeaderSkeleton={false}
            />
          ) : (
            <ProductListView
              view={currentView}
              products={checkProductInWishlist(wishlistState.items ?? [])}
              productCardConfig={{
                ImageComponent: Image,
                LinkComponent: Link,
                cardTheme: "wishlist",
                ...getDefaultConfig({} as ProductAPI.Product),
              }}
              generateProductLink={generateProductLink}
              isMobile={false}
              localization={{
                socialMediaShare: localization.socialMediaShare,
              }}
              storeURL={storeURL}
              ImageComponent={Image}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default SharedWishlistPage;
