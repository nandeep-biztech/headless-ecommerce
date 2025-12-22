import { SearchParams } from "@/types/productList.types";

// Utility to sanitize values
function sanitizeValue(value: number | string | undefined): string {
  if (value === undefined) return "";
  // Convert to string, trim whitespace, and remove potentially harmful characters
  return String(value)
    .trim()
    .replace(/[^a-zA-Z0-9,=-]/g, "");
}

// Utility to generate cache key with alphabetical ordering
export function generateCacheKey(
  tag: string,
  {
    urlKey,
    storeId,
    customerGroupId,
    currencyName,
    pageNumber,
    pageSize,
    sortableAttribute,
    sortOrder,
    filters = {},
    searchText,
  }: SearchParams & {
    storeId: string;
    customerGroupId: string;
    currencyName: string;
    urlKey?: string;
    searchText?: string;
  }
) {
  // Sanitize inputs
  const sanitizedPageNumber = sanitizeValue(pageNumber);
  const sanitizedUrlKey = sanitizeValue(urlKey);
  const sanitizedPageSize = sanitizeValue(pageSize);
  const sanitizedSortableAttribute = sanitizeValue(sortableAttribute);
  const sanitizedSortOrder = sanitizeValue(sortOrder);
  const sanitizedSearchText = sanitizeValue(searchText);
  // Normalize and sort filters
  const normalizedFilters: Record<string, string> = {};
  Object.keys(filters).forEach((key) => {
    const sanitizedKey = sanitizeValue(key);
    const value = Array.isArray(filters[key])
      ? filters[key].map(sanitizeValue).sort().join(",") // Sort multi-value filters
      : sanitizeValue(filters[key]);
    normalizedFilters[sanitizedKey] = value;
  });

  // Sort top-level query parameters alphabetically (only include non-empty values)
  const params: Record<string, string> = {};
  if (sanitizedPageNumber) params.pageNumber = sanitizedPageNumber;
  if (sanitizedPageSize) params.pageSize = sanitizedPageSize;
  if (sanitizedSortableAttribute)
    params.sortableAttribute = sanitizedSortableAttribute;
  if (sanitizedSortOrder) params.sortOrder = sanitizedSortOrder;

  const sortedParams = Object.keys(params)
    .sort() // Alphabetical order
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  // Sort filter keys and create filter string (only include non-empty filters)
  const filterString = Object.keys(normalizedFilters)
    .filter((key) => normalizedFilters[key]) // Only include non-empty filter values
    .sort() // Alphabetical order
    .map((key) => `${key}=${normalizedFilters[key]}`)
    .join("&");

  // Generate cache key
  const baseKey = `${tag}:${
    sanitizedUrlKey && sanitizedUrlKey !== "undefined"
      ? `urlKey=${sanitizedUrlKey}&`
      : ""
  }storeId=${storeId}&customerGroupId=${customerGroupId}&currencyName=${currencyName}${
    sortedParams ? `&${sortedParams}` : ""
  }${sanitizedSearchText ? `&searchText=${sanitizedSearchText}` : ""}`;

  // Only add filters section if there are actual filters
  return filterString ? `${baseKey}:filters=${filterString}` : baseKey;
}
