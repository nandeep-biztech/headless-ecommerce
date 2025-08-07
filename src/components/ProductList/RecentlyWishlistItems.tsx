"use client";

import { ROUTES } from "@/constants/route";
import Link from "next/link";
import React from "react";
import { Button } from "headless-ui-components/Utilities/Button";
import RecentlyWishlistItemsSkeleton from "./RecentlyWishlistItemsSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";
import { generateRoute } from "@/utils/helpers";
import { WishlistAPI } from "headless-api-wrapper-types";

interface RecentlyWishlistItemsProps {
  className?: string;
  wishlistItems: WishlistAPI.WishlistItem[];
  isLoading: boolean;
  addingCartItems: (wishlistItemId: number) => boolean;
  isRemovingWishlistItem: (wishlistItemId: number) => boolean;
  onAddWishlistItemToCart: (item: WishlistAPI.WishlistItem) => Promise<void>;
  onRemoveWishlistItem: (wishlistItem: WishlistAPI.WishlistItem) => void;
}

const RecentlyWishlistItems = ({
  className,
  wishlistItems,
  isLoading,
  addingCartItems,
  isRemovingWishlistItem,
  onAddWishlistItemToCart,
  onRemoveWishlistItem,
}: RecentlyWishlistItemsProps) => {
  const { localization } = useLocalization();

  // Show skeleton while loading
  if (isLoading) {
    return <RecentlyWishlistItemsSkeleton className={className} />;
  }

  // Hide component if no data
  if (!wishlistItems || wishlistItems.length === 0) {
    return null;
  }

  return (
    <div
      className={`pb-6 border-b border-gray-200 last:border-b-0 ${className}`}
    >
      <div className="flex items-center justify-between w-full md:text-xl font-medium mb-4 text-gray-800">
        <div className="flex items-center gap-2">
          <h3>{localization.products.recentlyWishlistItems}</h3>
        </div>
      </div>
      <div className="w-full space-y-6">
        {wishlistItems.map((item) => (
          <div key={item.wishlistItemId} className="flex">
            <div className="h-[75px] w-[75px] overflow-hidden rounded-lg bg-graybg cursor-pointer group transition-all duration-100 ease-in hover:bg-zinc-200 p-2">
              <a
                title={item.name}
                href={generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
                  urlKey: item.customAttributes.urlKey ?? "",
                })}
              >
                <img
                  title={item.name}
                  alt={item.name}
                  loading="lazy"
                  width="60"
                  height="60"
                  decoding="async"
                  className="object-cover rounded-lg text-center w-full h-full"
                  src={item.mediaGalleryEntries?.[0]?.url}
                  style={{ color: "transparent" }}
                />
              </a>
            </div>
            <div className="flex-1 ps-3 relative">
              <Button
                className="absolute top-0 right-0 bg-transparent rounded-md w-8 h-8 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
                title={localization.cart.delete}
                onClick={() => onRemoveWishlistItem(item)}
                aria-label={localization.cart.delete}
                loading={isRemovingWishlistItem(item.wishlistItemId)}
                spinnerTextColorClassName="*:!text-slate-900"
              >
                <i className="fa-regular fa-trash-can text-lightgray"></i>
              </Button>
              <a
                className="font-medium mb-2 line-clamp-2 block pe-8"
                title={item.name}
                href={generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
                  urlKey: item.customAttributes.urlKey ?? "",
                })}
              >
                {item.name}
              </a>
              <p className="text-sm text-gray-600 mb-2">{item.finalPrice}</p>
              <Button
                title={localization.products.cart}
                className="flex items-center justify-center btn-primary transition-all duration-300 ease-in text-sm px-4 py-2 min-h-[auto] min-w-[130px]"
                onClick={() => onAddWishlistItemToCart(item)}
                disabled={addingCartItems(item.wishlistItemId)}
                loading={addingCartItems(item.wishlistItemId)}
              >
                <i className="fa-solid fa-cart-shopping me-1 text-xs" />
                <span>{localization.products.cart}</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-start">
        <Link
          href={ROUTES.MYACCOUNT_WISHLIST}
          title={localization.products.goToWishlist}
          className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
        >
          {localization.products.goToWishlist}
        </Link>
      </div>
    </div>
  );
};

export default RecentlyWishlistItems;
