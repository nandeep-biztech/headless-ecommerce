"use client";

import React from "react";
import Link from "next/link";
import { Button } from "headless-ui-components/Utilities/Button";
import { ROUTES } from "@/constants/route";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { OrderAPI } from "headless-api-wrapper-types";
import RecentlyOrderItemsSkeleton from "./RecentlyOrderItemsSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";

interface RecentlyOrderItemsProps {
  className?: string;
  recentlyOrderedItems: OrderAPI.RecentlyOrderedItem[];
  isLoading: boolean;
  isAddToCartExecuting: boolean;
  selectedItems: Set<string>;
  onItemSelection: (index: number, checked: boolean) => void;
  onAddSelectedToCart: () => Promise<void>;
}

const RecentlyOrderItems = ({
  className,
  recentlyOrderedItems,
  isLoading,
  isAddToCartExecuting,
  selectedItems,
  onItemSelection,
  onAddSelectedToCart,
}: RecentlyOrderItemsProps) => {
  const { localization } = useLocalization();

  // Show skeleton while loading
  if (isLoading) {
    return <RecentlyOrderItemsSkeleton className={className} />;
  }

  // Hide component if no data
  if (!recentlyOrderedItems || recentlyOrderedItems.length === 0) {
    return null;
  }

  const someItemsSelected = selectedItems.size > 0;

  return (
    <div
      className={`!pb-10 border-b border-gray-200 last:border-b-0 ${className}`}
    >
      <div className="flex items-center justify-between w-full md:text-xl font-medium mb-4 text-gray-800">
        <div className="flex items-center gap-2">
          <h3>{localization.products.recentlyOrderedItems}</h3>
        </div>
      </div>
      <div className="w-full">
        {recentlyOrderedItems.map(
          (item: OrderAPI.RecentlyOrderedItem, index: number) => {
            const isSelected = selectedItems.has(index.toString());

            return (
              <div key={index} className="overflow-hidden mb-3 last:mb-0">
                <div className="flex items-center">
                  <Checkbox.Root
                    className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                    id={`item-${index}`}
                    checked={isSelected}
                    onCheckedChange={() => {
                      onItemSelection(index, !isSelected);
                    }}
                    aria-label={item.name}
                  >
                    <Checkbox.Indicator>
                      <CheckIcon />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  <label
                    htmlFor={`item-${index}`}
                    className="flex-1 cursor-pointer ms-1.5 md:text-lg hover:text-gray-700 transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onItemSelection(index, !isSelected);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onItemSelection(index, !isSelected);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                  >
                    {item.name}
                  </label>
                </div>
              </div>
            );
          }
        )}
      </div>
      <div className="mt-4 pt-3 flex items-center justify-between">
        <Button
          title={localization.products.cart}
          className="btn-common btn-primary transition-all duration-300 ease-in w-fit block leading-8 lg:leading-loose lg:inline-block px-6 py-2 min-h-[auto]"
          onClick={onAddSelectedToCart}
          disabled={isAddToCartExecuting || !someItemsSelected}
          loading={isAddToCartExecuting}
        >
          <i className="fa-solid fa-cart-shopping me-1 text-sm" />
          <span>{localization.products.cart}</span>
        </Button>
        <Link
          href={ROUTES.MYACCOUNT_ORDERS}
          title={localization.general.viewAll}
          className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
        >
          {localization.general.viewAll}
        </Link>
      </div>
    </div>
  );
};

export default RecentlyOrderItems;
