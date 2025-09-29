import { BreadcrumbItem } from "@/types/productList.types";

/**
 * Builds hierarchical URLs for breadcrumbs by progressively concatenating each level
 * @param breadcrumbs - Array of breadcrumb items with labels
 * @param baseUrl - Base URL to start from (e.g., "http://local.headless.com:3000/en")
 * @returns Breadcrumbs with hierarchical URLs built progressively
 */
export const buildHierarchicalBreadcrumbUrls = (
  breadcrumbs: BreadcrumbItem[],
  baseUrl: string
): BreadcrumbItem[] => {
  if (!breadcrumbs.length) return [];

  const result: BreadcrumbItem[] = [];
  let currentUrl = baseUrl;

  breadcrumbs.forEach((breadcrumb, index) => {
    if (index === 0) {
      // First item (Home) gets the base URL
      result.push({
        ...breadcrumb,
        href: currentUrl,
      });
    } else if (index === breadcrumbs.length - 1) {
      // Last item should not have href
      result.push({
        ...breadcrumb,
      });
    } else {
      // Subsequent items build on the previous URL
      const urlKey = breadcrumb.label.toLowerCase().replace(/\s+/g, "-");
      currentUrl = `${currentUrl}/${urlKey}`;

      result.push({
        ...breadcrumb,
        href: currentUrl,
      });
    }
  });

  return result;
};
