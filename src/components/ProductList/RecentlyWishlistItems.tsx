"use client";

import { ROUTES } from "@/constants/route";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Button } from "headless-ui-components/Utilities/Button";
import { getWishlist } from "@/actions/wishlist";
import { WishlistAPI } from "headless-api-wrapper-types";
import RecentlyWishlistItemsSkeleton from "./RecentlyWishlistItemsSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";
import { generateRoute } from "@/utils/helpers";

const RecentlyWishlistItems = ({ className }: { className?: string }) => {
  const { localization } = useLocalization();
  const [wishlistItems, setWishlistItems] = useState<
    WishlistAPI.WishlistItem[]
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchWishlistItems = async () => {
      try {
        setIsLoading(true);
        const response = await getWishlist({ limit: 3 });
        setWishlistItems(response.data?.items || []);
      } catch (err) {
        console.error("Error fetching wishlist items:", err);
        setError("Failed to load wishlist items.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlistItems();
  }, []);

  const handleRemoveItem = (wishlistItemId: number) => {
    // TODO: Implement remove from wishlist functionality
    console.log("Remove wishlist item:", wishlistItemId);
  };

  const handleAddToCart = (item: WishlistAPI.WishlistItem) => {
    // TODO: Implement add to cart functionality
    console.log("Adding wishlist item to cart:", item);
  };

  // Show skeleton while loading
  if (isLoading) {
    return <RecentlyWishlistItemsSkeleton className={className} />;
  }

  // Hide component if there's an error or no data
  if (error || !wishlistItems || wishlistItems.length === 0) {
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
              <button
                className="absolute top-0 right-0 bg-transparent rounded-md w-8 h-8 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
                title={localization.cart.delete}
                type="button"
                onClick={() => handleRemoveItem(item.wishlistItemId)}
                aria-label={localization.cart.delete}
              >
                <i className="fa-regular fa-trash-can text-lightgray"></i>
              </button>
              <a
                className="font-medium mb-2 line-clamp-2 block pe-8"
                title={item.name}
                href={generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
                  urlKey: item.customAttributes.urlKey ?? "",
                })}
              >
                {item.name}
              </a>
              <p className="text-sm text-gray-600 mb-2">{item.price}</p>
              <Button
                title={localization.products.cart}
                className="btn-primary transition-all duration-300 ease-in text-sm px-4 py-2 min-h-[auto]"
                onClick={() => handleAddToCart(item)}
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
