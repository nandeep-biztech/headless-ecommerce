"use client";

import { PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN } from "@/constants";
import * as Accordion from "@radix-ui/react-accordion";
import * as Checkbox from "@radix-ui/react-checkbox";
import { ChevronDownIcon, CheckIcon } from "@radix-ui/react-icons";
import { CategoryAPI } from "headless-api-wrapper-types";
import React from "react";

interface ProductListTrendingCategoriesProps {
  categories: CategoryAPI.TrendingCategory[];
  selectedCategory: CategoryAPI.CategoryDetail | null;
  onCategorySelect?: (categoryId: number, checked: boolean) => void;
}

const ProductListTrendingCategories = ({
  categories,
  selectedCategory,
  onCategorySelect,
}: ProductListTrendingCategoriesProps) => {
  const [showAll, setShowAll] = React.useState(false);

  // Find all parent category IDs for the selected category
  const findCategoryPath = (
    categoryId: number,
    categoriesList: CategoryAPI.TrendingCategory[],
    path: string[] = []
  ): string[] => {
    for (const category of categoriesList) {
      const currentPath = [...path, `category-${category.id}`];

      if (category.id === categoryId) {
        return currentPath;
      }

      if (category.childrenData?.length) {
        const foundPath = findCategoryPath(
          categoryId,
          category.childrenData,
          currentPath
        );
        if (foundPath.length) {
          return foundPath;
        }
      }
    }
    return [];
  };

  // Get default open values based on selected category or first category
  const getDefaultOpenValues = () => {
    if (selectedCategory) {
      return findCategoryPath(selectedCategory.id, categories);
    }
    return categories.length > 0 ? [`category-${categories[0].id}`] : [];
  };

  const visibleCategories = showAll
    ? categories
    : categories.slice(0, PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN);

  const hiddenCategoriesCount =
    categories.length - PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN;

  const renderCategoryItem = (
    category: CategoryAPI.TrendingCategory,
    level: number = 0
  ) => {
    const hasChildren = category.childrenData?.length > 0;

    const handleCheckboxClick = (checked: boolean) => {
      onCategorySelect?.(category.id, checked);
    };

    return (
      <Accordion.Item
        value={`category-${category.id}`}
        className="overflow-hidden"
        key={`level-${level}-category-${category.id}`}
      >
        <Accordion.Header className="flex items-center mb-3">
          <div className="flex items-center flex-1">
            <Checkbox.Root
              className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
              id={`category-${category.id}`}
              title={category.name}
              onCheckedChange={handleCheckboxClick}
            >
              <Checkbox.Indicator>
                <CheckIcon />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <label
              htmlFor={`category-${category.id}`}
              className="flex-1 cursor-pointer ms-1.5 md:text-lg"
            >
              {category.name} ({category.productCount})
            </label>
          </div>
          {hasChildren && (
            <Accordion.Trigger className="group flex items-center justify-end">
              <ChevronDownIcon
                className="w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                aria-hidden
              />
            </Accordion.Trigger>
          )}
        </Accordion.Header>

        {hasChildren && (
          <Accordion.Content className="ps-6 overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
            <Accordion.Root
              className="w-full"
              type="multiple"
              defaultValue={[`category-${category.childrenData[0]?.id}`]}
            >
              {category.childrenData.map((childCategory) =>
                renderCategoryItem(childCategory, level + 1)
              )}
            </Accordion.Root>
          </Accordion.Content>
        )}
      </Accordion.Item>
    );
  };

  return (
    <Accordion.Root
      className="w-full"
      type="multiple"
      defaultValue={getDefaultOpenValues()}
    >
      {visibleCategories.map((category) => renderCategoryItem(category))}

      {hiddenCategoriesCount > 0 && (
        <Accordion.Item value="show-more" className="overflow-hidden">
          <Accordion.Header>
            <Accordion.Trigger
              className="w-full text-left ps-4 md:text-lg ms-1.5 text-primary font-bold underline underline-offset-2 uppercase transition-all duration-300 hover:opacity-80 data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : `+ ${hiddenCategoriesCount} More`}
            </Accordion.Trigger>
          </Accordion.Header>
        </Accordion.Item>
      )}
    </Accordion.Root>
  );
};

export default ProductListTrendingCategories;
