import { CategoryAPI } from "headless-api-wrapper-types";
import { generateRoute } from "./helpers";
import { ROUTES } from "@/constants/route";

type CategoryType = CategoryAPI.TrendingCategory | CategoryAPI.CategoryDetail;

export const findCategoryById = (
  categories: CategoryType[],
  targetId: string
): CategoryType | undefined => {
  for (const category of categories) {
    if (String(category.id) === targetId) {
      return category;
    }

    // Check for children in either childrenData or children property
    const childCategories =
      (category as CategoryAPI.TrendingCategory).childrenData ||
      (category as CategoryAPI.CategoryDetail).children;

    if (childCategories && childCategories.length > 0) {
      const found = findCategoryById(childCategories, targetId);
      if (found) return found;
    }
  }
  return undefined;
};

export const getProductDetailUrl = (
  storeURL: string,
  urlKey?: string,
  categoryId?: number
) => {
  const categoryParam = categoryId ? `?category_id=${categoryId}` : "";
  const productPath = urlKey
    ? `${generateRoute(ROUTES.PRODUCT_PAGE, { urlKey })}`
    : ROUTES.PRODUCT_PAGE;
  return `${storeURL}${productPath}${categoryParam}`;
};
