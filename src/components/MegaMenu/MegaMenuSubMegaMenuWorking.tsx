import React, { useState, useEffect, useCallback } from "react";
import MegaMenuStaticBlock from "./MegaMenuStaticBlock";
import { positionClassMap } from "./BlockClassMapping";
import { WidgetAPI } from "headless-api-wrapper-types";
import { getActualRoute } from "./helper";

interface Props {
  menuDetail: WidgetAPI.MegaMenuResult;
  isOpen: boolean;
  LinkComponent: React.ComponentType<any>;
  storeCategoryURL: string;
  storeProductURL: string;
  setNavbarOpen: () => void;
  ImageComponent: React.ComponentType<any>;
  storeURL: string;
}

const MegaMenuSubMegaMenu = ({
  isOpen,
  menuDetail,
  LinkComponent,
  storeCategoryURL,
  storeProductURL,
  setNavbarOpen,
  ImageComponent,
  storeURL,
}: Props) => {
  const categoryClass = (
    !menuDetail?.staticBlock?.length
      ? "megaMenuRight"
      : "megaMenu" +
          (menuDetail?.staticBlock?.[0]?.position?.[0]?.toUpperCase() +
            menuDetail?.staticBlock?.[0]?.position?.slice(1)) || "megaMenuRight"
  ) as keyof typeof positionClassMap;

  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [pinnedCategoryId, setPinnedCategoryId] = useState<string | null>(null);

  // Helper: Get first category with subcategories
  const getFirstCategory = useCallback(() => {
    return menuDetail.subCategory.find(
      (cat) => cat?.subCategory && cat.subCategory.length > 0
    );
  }, [menuDetail.subCategory]);

  // Helper: Restore default category (pinned or first)
  const restoreDefaultCategory = useCallback(() => {
    if (pinnedCategoryId) {
      setActiveCategoryId(pinnedCategoryId);
    } else {
      const firstCategory = getFirstCategory();
      if (firstCategory) {
        setActiveCategoryId(firstCategory.categoryLink);
      }
    }
  }, [pinnedCategoryId, getFirstCategory]);

  // Initialize: Set first category on desktop mount
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 1280) {
      const firstCategory = getFirstCategory();
      if (firstCategory && !activeCategoryId && !pinnedCategoryId) {
        setActiveCategoryId(firstCategory.categoryLink);
      }
    }
  }, [menuDetail.subCategory, getFirstCategory]);

  // Auto-restore: When activeCategoryId becomes null, restore default
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 1280) {
      if (!activeCategoryId && !pinnedCategoryId) {
        const firstCategory = getFirstCategory();
        if (firstCategory) {
          setActiveCategoryId(firstCategory.categoryLink);
        }
      }
    }
  }, [activeCategoryId, pinnedCategoryId, getFirstCategory]);

  // Event handlers
  const handleCategoryHover = useCallback((categoryId: string) => {
    setActiveCategoryId(categoryId);
  }, []);

  const handleCategoryLeave = useCallback(
    (e: React.MouseEvent) => {
      const relatedTarget = e.relatedTarget as HTMLElement;
      const megaMenuContainer = document.querySelector(".mega-menu-container");
      const isStillInContainer =
        megaMenuContainer &&
        relatedTarget &&
        megaMenuContainer.contains(relatedTarget);

      if (!isStillInContainer) {
        if (pinnedCategoryId) {
          setActiveCategoryId(pinnedCategoryId);
        } else {
          setActiveCategoryId(null); // Will trigger auto-restore
        }
      }
    },
    [pinnedCategoryId]
  );

  const handleChevronClick = useCallback(
    (categoryId: string, e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (pinnedCategoryId === categoryId) {
        setPinnedCategoryId(null);
        setActiveCategoryId(null); // Will trigger auto-restore
      } else {
        setPinnedCategoryId(categoryId);
        setActiveCategoryId(categoryId);
      }
    },
    [pinnedCategoryId]
  );

  const handleMegaMenuEnter = useCallback(() => {
    restoreDefaultCategory();
  }, [restoreDefaultCategory]);

  const handleMegaMenuLeave = useCallback(() => {
    if (!pinnedCategoryId) {
      setActiveCategoryId(null); // Will trigger auto-restore
    }
  }, [pinnedCategoryId]);

  return (
    <div
      className={`w-full ${
        isOpen ? "block" : "hidden"
      } relative xl:block xl:w-auto xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none bg-white z-10 xl:pr-10 3xl:pr-20 xl:shadow-2xl xl:left-0 xl:right-0 xl:top-14 transition-all duration-300 ease-in xl:group-hover/megamenu:visible xl:group-hover/megamenu:opacity-100 xl:group-hover/megamenu:pointer-events-auto overflow-visible`}
      onMouseEnter={handleMegaMenuEnter}
      onMouseLeave={handleMegaMenuLeave}
    >
      <div
        className={`${
          positionClassMap[`${categoryClass}`]
        } ${categoryClass} flex items-start flex-wrap xl:overflow-visible mega-menu-container ${
          !menuDetail?.staticBlock?.length ? "no-blocks" : ""
        }`}
      >
        <ul className="categories w-full xl:h-[500px] xl:w-[250px] 3xl:w-[300px] 4xl:w-[400px] xl:bg-lightbg relative scrollbar overflow-y-auto p-0 m-0 list-none">
          {menuDetail.subCategory.map((categoryDetails) => {
            return (
              <DisplayFirstLevelCategory
                key={categoryDetails.categoryLink}
                categoryDetails={categoryDetails}
                allCategories={menuDetail.subCategory}
                LinkComponent={LinkComponent}
                storeCategoryURL={storeCategoryURL}
                storeProductURL={storeProductURL}
                setNavbarOpen={setNavbarOpen}
                isActive={activeCategoryId === categoryDetails.categoryLink}
                isPinned={pinnedCategoryId === categoryDetails.categoryLink}
                onHover={handleCategoryHover}
                onLeave={handleCategoryLeave}
                onChevronClick={handleChevronClick}
              />
            );
          })}
        </ul>

        {/* Right side container for subcategories - only rendered when category is active */}
        {/* IMPORTANT: Container has width 0 and doesn't intercept hover when menu is closed */}
        {/* It only expands when menu is visible via CSS group-hover on parent */}
        {activeCategoryId && (
          <div className="hidden xl:block xl:relative xl:h-[500px] xl:w-0 xl:flex-none xl:overflow-hidden xl:group-hover/megamenu:w-auto xl:group-hover/megamenu:flex-1">
            {menuDetail.subCategory.map((categoryDetails) => {
              if (
                !categoryDetails?.subCategory ||
                categoryDetails.subCategory.length === 0
              ) {
                return null;
              }
              const isActive =
                activeCategoryId === categoryDetails.categoryLink;
              return (
                <div
                  key={`subcat-${categoryDetails.categoryLink}`}
                  data-category-id={categoryDetails.categoryLink}
                  className={`subcategory-panel w-full mb-4 xl:mb-0 xl:absolute xl:top-0 xl:left-0 xl:w-full xl:h-full transition-all duration-300 ease-in ${
                    isActive
                      ? "xl:opacity-100 xl:visible xl:pointer-events-auto xl:z-10"
                      : "xl:opacity-0 xl:invisible xl:pointer-events-none xl:z-0"
                  }`}
                  onMouseEnter={() => {
                    // Only handle hover if this panel is active
                    if (isActive) {
                      handleCategoryHover(categoryDetails.categoryLink);
                    }
                  }}
                >
                  <ul className="w-full h-full p-0 m-0 list-none">
                    <li className="bg-white h-full ps-4 xl:ps-7 3xl:ps-14 gap-y-2 xl:gap-y-0 flex-shrink-0 xl:w-[calc(1200px-(250px+40px+300px+80px))] 1400:w-[calc(1320px-(250px+40px+300px+80px))] 3xl:w-[calc(1500px-(300px+40px+350px+160px))] 4xl:w-[calc(1800px-(440px+40px+400px+160px))] xl:py-10">
                      <div className="scrollbar xl:h-full xl:max-h-full overflow-y-auto xl:me-2">
                        <div className="columns-1 xl:columns-2 break-inside-avoid-column *:break-inside-avoid-column *:mb-5 xl:*:mb-8">
                          {categoryDetails.subCategory.map(
                            (subCategoryDetails: WidgetAPI.SubCategory) => {
                              return DisplaySecondLevelCategory(
                                subCategoryDetails,
                                LinkComponent,
                                storeCategoryURL,
                                storeProductURL,
                                setNavbarOpen,
                                subCategoryDetails.categoryLink
                              );
                            }
                          )}
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {/* Banner/Static Block - positioned to not interfere with parent menu hover */}
        <MegaMenuStaticBlock
          staticBlock={menuDetail?.staticBlock ?? []}
          LinkComponent={LinkComponent}
          ImageComponent={ImageComponent}
          storeURL={storeURL}
        />
      </div>
    </div>
  );
};

interface DisplayFirstLevelCategoryProps {
  categoryDetails: WidgetAPI.SubCategory;
  allCategories: WidgetAPI.SubCategory[];
  LinkComponent: React.ElementType;
  storeCategoryURL: string;
  storeProductURL: string;
  setNavbarOpen: () => void;
  key?: string;
  isActive?: boolean;
  isPinned?: boolean;
  onHover?: (categoryId: string) => void;
  onLeave?: (e: React.MouseEvent) => void;
  onChevronClick?: (categoryId: string, e: React.MouseEvent) => void;
}

const DisplayFirstLevelCategory = ({
  categoryDetails,
  LinkComponent,
  storeCategoryURL,
  storeProductURL,
  setNavbarOpen,
  key,
  isActive,
  isPinned,
  onHover,
  onLeave,
  onChevronClick,
}: DisplayFirstLevelCategoryProps) => {
  const [isMegaMenuSubCategory, setMegaMenuSubCategory] =
    useState<boolean>(false);

  const handleMouseEnter = () => {
    if (onHover && categoryDetails.categoryLink) {
      onHover(categoryDetails.categoryLink);
    }
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    if (onLeave) {
      onLeave(e);
    }
  };

  const handleChevronClick = (e: React.MouseEvent) => {
    if (onChevronClick && categoryDetails.categoryLink) {
      // On mobile, only toggle local state, don't use pinning/active logic
      if (typeof window !== "undefined" && window.innerWidth < 1280) {
        e.preventDefault();
        e.stopPropagation();
        // Just toggle the mobile state - don't call onChevronClick which manages pinning
        setMegaMenuSubCategory((prev) => !prev);
      } else {
        // Desktop: use normal pinning logic
        onChevronClick(categoryDetails.categoryLink, e);
      }
    }
  };

  const hasSubcategories = (categoryDetails?.subCategory ?? []).length > 0;
  // On mobile, highlighting should only be based on isMegaMenuSubCategory (local state)
  // On desktop, use isActive or isPinned
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1280;
  const isHighlighted = isMobile
    ? isMegaMenuSubCategory
    : isActive || isPinned || isMegaMenuSubCategory;

  return (
    <li
      key={key}
      className="group/item ps-4 mb-1 xl:mb-0 xl:ps-0 xl:first:mt-0 sub-categories"
      data-category-id={categoryDetails.categoryLink}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative xl:mt-0">
        <LinkComponent
          href={getActualRoute(storeCategoryURL, {
            urlKey: categoryDetails.categoryLink,
          })}
          title={categoryDetails.categoryName}
          className={`flex ${
            categoryDetails.categoryName
          } justify-between items-center peer py-2 xl:p-3 xl:border-b transition-all duration-300 ease-in ${
            isHighlighted ? "text-primary" : "xl:group-hover/item:text-primary"
          }`}
          onClick={setNavbarOpen}
        >
          {categoryDetails.categoryName}
        </LinkComponent>
        {hasSubcategories && (
          <i
            className={`fa fa-chevron-down text-[12px] ${
              isPinned || isMegaMenuSubCategory
                ? "rotate-0 text-primary"
                : "-rotate-90"
            } absolute p-2 xl:p-0 -right-1.5 xl:right-3 top-1.5 xl:top-5 transition-all duration-300 ease-in cursor-pointer ${
              isHighlighted
                ? "text-primary"
                : "xl:group-hover/item:text-primary"
            }`}
            onClick={handleChevronClick}
          ></i>
        )}
      </div>
      {/* Mobile subcategories - always hidden on desktop */}
      {hasSubcategories && (
        <ul
          className={`w-full mb-4 ps-4 mt-2 list-none ${
            isMegaMenuSubCategory ? "block" : "hidden"
          } xl:!hidden`}
        >
          {(categoryDetails?.subCategory ?? []).map(
            (subCategoryDetails: WidgetAPI.SubCategory) => {
              return DisplaySecondLevelCategory(
                subCategoryDetails,
                LinkComponent,
                storeCategoryURL,
                storeProductURL,
                setNavbarOpen,
                subCategoryDetails.categoryLink
              );
            }
          )}
        </ul>
      )}
    </li>
  );
};

const DisplaySecondLevelCategory = (
  subCategoryDetails: WidgetAPI.SubCategory,
  LinkComponent: React.ElementType,
  storeCategoryURL: string,
  storeProductURL: string,
  setNavbarOpen: () => void,
  key?: string
) => {
  return (
    <div key={key}>
      <LinkComponent
        href={getActualRoute(storeCategoryURL, {
          urlKey: subCategoryDetails.categoryLink,
        })}
        title={subCategoryDetails.categoryName}
        className="xl:text-xl mb-2 xl:mb-5 block xl:w-fit"
        data-ridham-category-name={subCategoryDetails.categoryName}
        onClick={setNavbarOpen}
      >
        {subCategoryDetails?.categoryName}
      </LinkComponent>
      <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
        {subCategoryDetails?.products?.map((product) => {
          return (
            <LinkComponent
              className="xl:w-fit"
              href={getActualRoute(storeProductURL, {
                urlKey: product.productLink,
              })}
              title={product?.productName}
              key={product?.productLink}
              onClick={setNavbarOpen}
            >
              {product?.productName}
            </LinkComponent>
          );
        })}
      </div>
    </div>
  );
};

export default MegaMenuSubMegaMenu;
