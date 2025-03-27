"use client";

import { DEFAULT_IMAGE_PATH } from "@/constants/imagePaths";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { View } from "@/types/productList.types";
import { getProductDetailUrl } from "@/utils/category";
import { ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import { ProductListView } from "headless-ui-components/ProductList";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useContext, useEffect, useState } from "react";
import ProductListSectionSkeleton from "@/components/ProductList/Skeleton/ProductListSectionSkeleton";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { Breadcrumb } from "headless-ui-components/Utilities";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import { useWishlist } from "@/hooks/useWishlist";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { ROUTES } from "@/constants/route";
import { useSEODetails } from "@/hooks/useSEODetails";

const SharedWishlistPage = ({
  params: { code },
}: {
  params: { code: string };
}) => {
  const router = useRouter();
  const { localization, storeURL } = useContext(LocalizationContext);
  const { addItemToWishlist, removeItemFromWishlist, alert, clearAlert } =
    useWishlist();
  const { wishlistItems } = useWishlistContext();
  const { customerInfo } = useCustomerInfo();
  const { setSEODetails } = useSEODetails();
  const currentView = "list";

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
  }, [wishlistState.customerName, localization.products.wishlist, setSEODetails]);

  const breadcrumbItems = [
    { label: localization.general.home, href: `${storeURL}` },
    {
      label: `${wishlistState.customerName} ${localization.products.wishlist}`,
    },
  ];

  const handleCardClick = useCallback(
    (product: ProductAPI.Product) => {
      router.push(
        getProductDetailUrl(storeURL, product.customAttributes.urlKey)
      );
    },
    [router, storeURL]
  );

  const handleShopNowClick = useCallback(
    (product: ProductAPI.Product) => {
      handleCardClick(product);
    },
    [handleCardClick]
  );

  const handleWishlistClick = useCallback(
    async (product: ProductAPI.Product) => {
      const action = product.isWishlist
        ? removeItemFromWishlist({ sku: product.sku })
        : addItemToWishlist({ sku: product.sku, qty: 1 });

      const response = await action;
      if (response) product.isWishlist = !product.isWishlist;
      return !!response;
    },
    [addItemToWishlist, removeItemFromWishlist]
  );

  if (!wishlistState.isLoading && (wishlistState.items ?? []).length === 0) {
    router.push("/not-found");
    return null;
  }

  const productsWithWishlist = wishlistState.items?.map((item) => ({
    ...item,
    isWishlist: wishlistItems?.includes(item.sku) || false,
  }));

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
              </div>
            )}
          {alert && (
            <Alert
              message={alert.message}
              type={alert.type}
              onClose={clearAlert}
              LinkComponent={Link}
              link={alert.link}
              linkText={alert.linkText}
              afterLinkMessage={alert.afterLinkMessage}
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
              products={productsWithWishlist ?? []}
              productCardConfig={{
                defaultImagePath: DEFAULT_IMAGE_PATH,
                ImageComponent: Image,
                LinkComponent: Link,
                imageWidth: 200,
                imageHeight: 200,
                localization: {
                  isNew: localization.products.isNew,
                  isOnSale: localization.products.isOnSale,
                  addToWishlist: localization.products.addToWishlist,
                  removeFromWishlist: localization.products.removeFromWishlist,
                },
                ratingConfig: {
                  emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
                  fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
                  fractions: 0.1,
                  readonly: true,
                },
                productDetailURL: getProductDetailUrl(storeURL),
                shopNowButtonConfig: {
                  title: localization.products.shopNow,
                },
                product: {} as ProductAPI.Product,
                onCardClick: handleCardClick,
                onShopNowClick: handleShopNowClick,
                onWishlistClick: handleWishlistClick,
                cardTheme: "wishlist",
              }}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default SharedWishlistPage;
