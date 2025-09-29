import { GTMItem } from "headless-analytics-scripts";

export interface GTMItemData {
  sku?: string;
  name?: string;
  price: number;
  discount?: number;
  categories?: string[];
  qty: number;
}

/**
 * Common utility for creating GTM item objects from product data
 */
export const createGTMItem = (product: GTMItemData, index: number) => {
  const item: GTMItem = {
    ...(product.sku && { item_id: product.sku }),
    ...(product.name && { item_name: product.name }),
    ...(index && { index }),
    ...(product.price && { price: product.price }),
    ...(product.qty && { quantity: product.qty }),
  };

  // Only add discount if it exists and is greater than 0
  if (product.discount && product.discount > 0) {
    item.discount = product.discount;
  }

  // Only add categories if they exist and are not empty
  if (product.categories && product.categories.length > 0) {
    if (product.categories[0]) item.item_category = product.categories[0];
    if (product.categories[1]) item.item_category2 = product.categories[1];
    if (product.categories[2]) item.item_category3 = product.categories[2];
    if (product.categories[3]) item.item_category4 = product.categories[3];
    if (product.categories[4]) item.item_category5 = product.categories[4];
  }

  return item;
};

/**
 * Create GTM items array from products array
 */
export const createGTMItems = (products: GTMItemData[]) => {
  return products.map((product, index) => createGTMItem(product, index));
};

/**
 * Get item list name based on page type
 */
export const getItemListName = (
  isSearchPage: boolean,
  searchText: string,
  title?: string
) => {
  if (isSearchPage) {
    return searchText ? `Search Results: ${searchText}` : "Search Results";
  }
  return title || "Product List";
};

/**
 * Get item list ID based on page type
 */
export const getItemListId = (
  isSearchPage: boolean,
  title?: string,
  searchText?: string
) => {
  // Helper function to sanitize text by removing special characters
  const sanitizeText = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "") // Remove all special characters except letters, numbers, and spaces
      .replace(/\s+/g, "_") // Replace spaces with underscores
      .replace(/_+/g, "_") // Replace multiple underscores with single underscore
      .replace(/^_|_$/g, ""); // Remove leading/trailing underscores
  };

  if (isSearchPage) {
    return searchText ? `search_${sanitizeText(searchText)}` : "search_results";
  }
  return title ? sanitizeText(title) : "product_list";
};

/**
 * Calculate total value for cart/checkout events
 */
export const calculateTotalValue = (items: GTMItem[]): number => {
  return items.reduce((total, item) => {
    return total + (item.price || 0) * (item.quantity || 0);
  }, 0);
};

/**
 * Create GTM item for single product (view_item, add_to_cart, etc.)
 */
export const createSingleGTMItem = (product: GTMItemData) => {
  return createGTMItem(product, 0);
};

/**
 * Common GTM event data structure
 */
export interface CommonGTMEventData {
  items: GTMItem[];
  value: number;
  currency: string;
  item_list_name?: string;
  item_list_id?: string;
}

/**
 * Create common GTM event data
 */
export const createCommonGTMEventData = (
  items: GTMItem[],
  currency: string,
  itemListName?: string,
  itemListId?: string
): CommonGTMEventData => {
  return {
    items,
    value: calculateTotalValue(items),
    currency,
    item_list_name: itemListName,
    item_list_id: itemListId,
  };
};

// Helper function to extract numeric value from price string
export const extractPrice = (
  priceString: string | number | undefined
): number => {
  if (typeof priceString === "number") return priceString;
  if (!priceString) return 0;
  const numericValue = priceString.toString().replace(/[^0-9.-]/g, "");
  return parseFloat(numericValue) || 0;
};

/**
 * Extract price and discount amount for GTM items
 * @param basePrice - The original/base price of the product
 * @param finalPrice - The final/discounted price of the product
 * @returns Object containing price and discount amount for GTM tracking
 */
export const getGTMPriceData = (
  basePrice: string | number | undefined,
  finalPrice?: string | number | undefined
) => {
  const extractedBasePrice = extractPrice(basePrice);
  const extractedFinalPrice = extractPrice(finalPrice || basePrice);

  const price = extractedFinalPrice || extractedBasePrice;
  const discount =
    extractedBasePrice &&
    extractedFinalPrice &&
    extractedFinalPrice < extractedBasePrice
      ? extractedBasePrice - extractedFinalPrice
      : 0;

  return {
    price,
    discount: discount > 0 ? discount : undefined, // Round to 2 decimal places
  };
};
