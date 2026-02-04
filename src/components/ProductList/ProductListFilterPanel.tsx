import {
  DEFAULT_IMAGE_PATH,
  PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN,
} from "@/constants";

import {
  AppliedFilterSection,
  CheckboxFilterSection,
  FilterSectionHeader,
  SwatchFilterSection,
  RangeSlider,
} from "headless-ui-components/FilterPanel";
import { NestedCategoryList } from "headless-ui-components/Category";
import { CategoryAPI, OrderAPI, WishlistAPI } from "headless-api-wrapper-types";
import Image from "next/image";
import { useState, useMemo, useCallback, memo, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  AppliedFilterItem,
  Filters,
  SearchParams,
} from "@/types/productList.types";
import ProductListService from "@/services/ProductListService";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import Cookies from "js-cookie";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import {
  RecentlyOrderItems,
  RecentlyWishlistItems,
} from "headless-ui-components/ProductList";
import Link from "next/link";
import RecentlyOrderItemsSkeleton from "./RecentlyOrderItemsSkeleton";
import { ROUTES } from "@/constants/route";
import RecentlyWishlistItemsSkeleton from "./RecentlyWishlistItemsSkeleton";
import { generateProductLink as generateProductLinkHelper } from "@/utils/helpers";
import { useWishlistItems } from "@/contexts/WishlistContext";

const ProductListFilterPanel = ({
  filterPanel,
  isFilterSidebarOpen,
  setIsFilterSidebarOpen,
  parsedSearchParams,
  recentlyOrderedItems,
  isRecentlyOrderedItemsLoading,
  isRecentlyOrderedItemsAddToCartExecuting,
  selectedItems,
  onItemSelection,
  onAddSelectedToCart,
  wishlistItems,
  isWishlistItemsLoading,
  addingCartItems,
  isRemovingWishlistItem,
  onAddWishlistItemToCart,
  onRemoveWishlistItem,
}: {
  filterPanel: CategoryAPI.ListingFilterSectionResponse;
  isFilterSidebarOpen: boolean;
  setIsFilterSidebarOpen: (isFilterSidebarOpen: boolean) => void;
  parsedSearchParams: SearchParams;
  recentlyOrderedItems: OrderAPI.RecentlyOrderedItem[];
  isRecentlyOrderedItemsLoading: boolean;
  isRecentlyOrderedItemsAddToCartExecuting: boolean;
  selectedItems: Set<string>;
  onItemSelection: (index: number, checked: boolean) => void;
  onAddSelectedToCart: () => Promise<void>;
  wishlistItems: WishlistAPI.WishlistItem[];
  isWishlistItemsLoading: boolean;
  addingCartItems: (wishlistItemId: number) => boolean;
  isRemovingWishlistItem: (wishlistItemId: number) => boolean;
  onAddWishlistItemToCart: (item: WishlistAPI.WishlistItem) => Promise<void>;
  onRemoveWishlistItem: (wishlistItem: WishlistAPI.WishlistItem) => void;
}) => {
  const { customerInfo } = useCustomerInfo();
  const { currencySettings } = useSetting();
  const { locale, localization, storeURL } = useLocalization();
  const pathname = usePathname();
  const isSearchPage = pathname.includes("search");
  const { filterSection, trendingCategories } = filterPanel?.data ?? {};
  const [selectedValues, setSelectedValues] = useState<Filters>({});
  const defaultCurrency = Cookies.get("CURRENT_CURRENCY");
  const { wishlistCount } = useWishlistItems();

  useEffect(() => {
    setSelectedValues(parsedSearchParams.filters ?? {});
  }, [parsedSearchParams]);

  const appliedFilters = useMemo(
    () =>
      ProductListService.getAppliedFilters(
        currencySettings.available,
        locale,
        defaultCurrency ?? currencySettings.default,
        parsedSearchParams.filters,
        filterSection,
        trendingCategories
      ),
    [
      parsedSearchParams.filters,
      filterSection,
      trendingCategories,
      currencySettings.available,
      currencySettings.default,
      locale,
      defaultCurrency,
    ]
  );

  const handleFilterChange = useCallback(
    (sectionCode: string, value: string | string[] | null) => {
      const newValues = ProductListService.handleFilterChange(
        selectedValues,
        sectionCode,
        value
      );
      setSelectedValues(newValues);
      ProductListService.updateUrlParams(
        parsedSearchParams,
        newValues,
        isSearchPage
      );
    },
    [parsedSearchParams, isSearchPage, selectedValues]
  );

  const handleRemoveFilter = (item: AppliedFilterItem) => {
    const newValues = ProductListService.handleRemoveFilter(
      selectedValues,
      item
    );
    setSelectedValues(newValues);
    ProductListService.updateUrlParams(
      parsedSearchParams,
      newValues,
      isSearchPage
    );
  };

  const handleClearAll = () => {
    setSelectedValues({});
    ProductListService.updateUrlParams(parsedSearchParams, {}, isSearchPage);
  };

  const renderFilterSection = useCallback(
    (section: CategoryAPI.FilterSection) => {
      const renderRangeSlider = (section: CategoryAPI.FilterSection) => {
        const selectedRange = selectedValues[section.code];
        const [val1, val2] = selectedRange
          ? [parseInt(selectedRange[0]), parseInt(selectedRange[1])]
          : [section.min ?? 0, section.max ?? 1000];
        const currentMin = Math.min(val1, val2);
        const currentMax = Math.max(val1, val2);
        const formattedPrices = ProductListService.formatPricesForCurrencies(
          currencySettings.available,
          [currentMin, currentMax],
          locale,
          defaultCurrency ?? currencySettings.default
        );

        return (
          <div key={`${section.label}-range`}>
            <FilterSectionHeader
              label={section.label}
              labelClassName="text-base font-bold mb-1"
            />
            <RangeSlider
              label={section.label}
              minValue={section.min ?? 0}
              maxValue={section.max ?? 1000}
              initialValue={[currentMin, currentMax]}
              onChange={(values) =>
                handleFilterChange(section.code, values.map(String))
              }
              minLabel={formattedPrices[0] ?? section.minLabel}
              maxLabel={formattedPrices[1] ?? section.maxLabel}
            />
          </div>
        );
      };

      const commonProps = {
        label: section.label,
        options: section.options ?? [],
        selectedValues: selectedValues[section.code] || [],
        onFilterChange: (value: string | string[]) =>
          handleFilterChange(section.code, value),
      };

      switch (section.type) {
        case "swatch_visual":
          return (
            <SwatchFilterSection
              key={`${section.label}-swatch-visual`}
              {...commonProps}
              ImageComponent={Image}
              type="visual"
            />
          );
        case "text_swatch":
          return (
            <SwatchFilterSection
              key={`${section.label}-text-swatch`}
              {...commonProps}
              ImageComponent={Image}
              type="text"
            />
          );
        case "select":
        case "boolean":
        case "multiselect":
        case "price":
          return (
            <CheckboxFilterSection
              key={`${section.label}-checkbox`}
              {...commonProps}
            />
          );
        case "range-slider":
          return renderRangeSlider(section);
        default:
          return null;
      }
    },
    [
      selectedValues,
      handleFilterChange,
      currencySettings.available,
      currencySettings.default,
      defaultCurrency,
      locale,
    ]
  );

  const generateProductLink = (urlKey: string) => {
    return generateProductLinkHelper(urlKey, storeURL);
  };

  return (
    <div
      className={`w-full lg:w-[220px] xl:w-[330px] *:border-b *:mb-7 *:pb-5 lg:mr-10 max-[1023px]:mr-0 max-[1023px]:*:px-5 max-[1023px]:overflow-x-auto max-[1023px]:fixed max-[1023px]:transform max-[1023px]:right-0 max-[1023px]:left-0 max-[1023px]:bottom-0 max-[1023px]:bg-white max-[1023px]:z-[999] max-[1023px]:transition-all max-[1023px]:duration-1000 max-[1023px]:h-[calc(100vh-130px)] max-[1023px]:ease-in-out ${isFilterSidebarOpen
        ? "max-[1023px]:bottom-[0%]"
        : "max-[1023px]:bottom-[-100%]"
        }`}
    >
      <div className="flex justify-between items-center lg:hidden !mb-4 !py-3 sticky top-0 left-0 bg-white z-10">
        <p className="text-lg font-semibold">{localization.products.filter}</p>
        <button onClick={() => setIsFilterSidebarOpen(false)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      {appliedFilters.length > 0 && (
        <div>
          <h3 className="hidden md:block md:text-lg lg:text-2xl font-medium mb-3">
            {localization.products.nowShoppingBy}
          </h3>
          <AppliedFilterSection
            items={appliedFilters}
            onRemove={handleRemoveFilter}
            clearAllLabel={localization.general.clearAll}
            removeLabel={localization.general.remove}
            onClearAll={handleClearAll}
          />
        </div>
      )}

      {trendingCategories && trendingCategories.length > 0 && (
        <div>
          <h3 className="md:text-xl font-medium mb-4">
            {localization.products.trendingCategories}
          </h3>
          <NestedCategoryList
            categories={trendingCategories}
            initialShownCount={PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN}
            onCategorySelect={(categoryId) =>
              handleFilterChange("category_id", String(categoryId))
            }
            selectedCategories={
              parsedSearchParams.filters?.category_id
                ? parsedSearchParams.filters.category_id.map(Number)
                : []
            }
          />
        </div>
      )}

      {filterSection && filterSection.length > 0 && (
        <div className="space-y-4">
          {filterSection.map((section) => {
            // Check if the section should render
            const shouldRender =
              section.type === "range-slider" || section.id !== null;

            return (
              shouldRender && (
                <div
                  key={`${section.id ?? "range-slider"}-${section.label}-${section.type
                    }`}
                  className="pb-4 border-b border-gray-200 last:border-b-0 last:pb-0"
                >
                  {renderFilterSection(section)}
                </div>
              )
            );
          })}
        </div>
      )}
      {customerInfo && (
        <>
          <RecentlyOrderItems
            className="hidden md:block"
            recentlyOrderedItems={recentlyOrderedItems}
            isLoading={isRecentlyOrderedItemsLoading}
            isAddToCartExecuting={isRecentlyOrderedItemsAddToCartExecuting}
            selectedItems={selectedItems}
            onItemSelection={onItemSelection}
            onAddSelectedToCart={onAddSelectedToCart}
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
            className="hidden md:block"
            wishlistItems={wishlistItems}
            isLoading={isWishlistItemsLoading}
            addingCartItems={addingCartItems}
            onAddWishlistItemToCart={onAddWishlistItemToCart}
            onRemoveWishlistItem={onRemoveWishlistItem}
            isRemovingWishlistItem={isRemovingWishlistItem}
            localization={{
              recentlyWishlistItems:
                localization.products.recentlyWishlistItems,
              cart: localization.products.cart,
              goToWishlist: localization.general.goToWishlist,
              delete: localization.products.removeFromWishlist,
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
        </>
      )}
    </div>
  );
};

export default memo(ProductListFilterPanel);
