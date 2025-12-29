import React, { useState } from "react";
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

  const [rightSideCategories, setRightSideCategories] = useState<
    WidgetAPI.SubCategory[]
  >([]);
  const handleOnHover = (allCategories: WidgetAPI.SubCategory[]) => {
    console.log("allCategoriesHover", allCategories);
    setRightSideCategories(allCategories ?? []);
  };
  console.log("rightSideCategories", rightSideCategories);

  return (
    <div
      className={`w-full ${
        isOpen ? "block" : "hidden"
      } relative xl:block xl:w-auto xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none bg-white z-10 xl:pr-10 3xl:pr-20 xl:shadow-2xl xl:left-0 xl:right-0 xl:top-14 transition-all duration-300 ease-in xl:group-hover/megamenu:visible xl:group-hover/megamenu:opacity-100 xl:group-hover/megamenu:pointer-events-auto overflow-visible`}
    >
      <div
        className={`${
          positionClassMap[`${categoryClass}`]
        } ${categoryClass} flex items-center flex-wrap ${
          !menuDetail?.staticBlock?.length ? "no-blocks" : ""
        }`}
      >
        <ul className="categories w-full xl:h-[500px] xl:w-[250px] 3xl:w-[300px] 4xl:w-[400px] xl:bg-lightbg relative scrollbar overflow-y-auto">
          {/* Sub Categories Item Loop */}
          {/* {menuDetail.subCategory.map((categoryDetails) => {
            return <div>Ridham {categoryDetails.categoryName}</div>;
          })} */}
          {menuDetail.subCategory.map((categoryDetails) => {
            return DisplayFirstLevelCategory(
              categoryDetails,
              menuDetail.subCategory,
              LinkComponent,
              storeCategoryURL,
              storeProductURL,
              setNavbarOpen,
              handleOnHover,
              categoryDetails.categoryLink
            );
          })}
        </ul>
        <div>
          {rightSideCategories.map((categoryDetails) => {
            return DisplayDesktopFirstLevelCategory(
              rightSideCategories,
              LinkComponent,
              storeCategoryURL,
              storeProductURL,
              setNavbarOpen,
              categoryDetails.categoryLink
            );
          })}
        </div>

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

const DisplayFirstLevelCategory = (
  categoryDetails: WidgetAPI.SubCategory,
  allCategories: WidgetAPI.SubCategory[],
  LinkComponent: React.ElementType,
  storeCategoryURL: string,
  storeProductURL: string,
  setNavbarOpen: () => void,
  onHover: (allCategories: WidgetAPI.SubCategory[]) => void,
  key?: string
) => {
  const [isMegaMenuSubCategory, setMegaMenuSubCategory] =
    useState<boolean>(false);

  return (
    <li
      key={key}
      className="group/item ps-4 mb-1 xl:mb-0 xl:ps-0 sub-categories"
      onMouseEnter={() => onHover(categoryDetails?.subCategory ?? [])}
    >
      <div className="relative -mt-2 xl:mt-0">
        <LinkComponent
          href={getActualRoute(storeCategoryURL, {
            urlKey: categoryDetails.categoryLink,
          })}
          title={categoryDetails.categoryName}
          className={`flex ${
            categoryDetails.categoryName
          } justify-between items-center peer py-2 xl:p-3 xl:border-b transition-all duration-300 ease-in xl:group-hover/item:text-primary ${
            isMegaMenuSubCategory ? "text-primary" : ""
          }`}
          onClick={setNavbarOpen}
        >
          {categoryDetails.categoryName}
        </LinkComponent>
        {(categoryDetails?.subCategory ?? []).length > 0 && (
          <i
            className={`fa fa-chevron-down text-[12px] ${
              isMegaMenuSubCategory ? "rotate-0 text-primary" : "-rotate-90"
            } absolute p-2 xl:p-0 -right-1.5 xl:right-3 top-1.5 xl:top-5 transition-all duration-300 ease-in xl:group-hover/item:text-primary`}
            onClick={() => setMegaMenuSubCategory((prev) => !prev)}
          ></i>
        )}
      </div>
      {/* <ul
				className={`w-full ${
					isMegaMenuSubCategory ? "block" : "hidden"
				} mb-4 xl:mb-0 xl:absolute xl:left-full xl:w-full xl:top-0 xl:py-10 h-full ridham-custom-class`}
			>
				<li className="bg-white mt-2 ps-4 xl:mt-0 gap-y-2 xl:gap-y-0  flex-shrink-0 xl:ps-7 3xl:ps-14 xl:w-[calc(1200px-(250px+40px+300px+80px))] 1400:w-[calc(1320px-(250px+40px+300px+80px))] 3xl:w-[calc(1500px-(300px+40px+350px+160px))] 4xl:w-[calc(1800px-(440px+40px+400px+160px))]">
					<div className="scrollbar xl:max-h-[415px] overflow-y-auto xl:me-2">
						<div className="columns-1 xl:columns-2 break-inside-avoid-column    *:break-inside-avoid-column *:mb-5 xl:*:mb-8">
							{categoryDetails?.subCategory?.map(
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
			</ul> */}
    </li>
  );
};

const DisplayDesktopFirstLevelCategory = (
  categoryDetails: WidgetAPI.SubCategory[],
  LinkComponent: React.ElementType,
  storeCategoryURL: string,
  storeProductURL: string,
  setNavbarOpen: () => void,
  key?: string
) => {
  console.log(
    "DisplayDesktopFirstLevelCategory Category Details",
    categoryDetails
  );
  return (
    <ul
      key={key}
      className={`w-full mb-4 xl:mb-0 xl:absolute xl:left-full xl:w-full xl:top-0 xl:py-10 h-full ${key}`}
    >
      <li className="bg-white mt-2 ps-4 xl:mt-0 gap-y-2 xl:gap-y-0  flex-shrink-0 xl:ps-7 3xl:ps-14 xl:w-[calc(1200px-(250px+40px+300px+80px))] 1400:w-[calc(1320px-(250px+40px+300px+80px))] 3xl:w-[calc(1500px-(300px+40px+350px+160px))] 4xl:w-[calc(1800px-(440px+40px+400px+160px))]">
        <div className="scrollbar xl:max-h-[415px] overflow-y-auto xl:me-2">
          <div className="columns-1 xl:columns-2 break-inside-avoid-column    *:break-inside-avoid-column *:mb-5 xl:*:mb-8">
            {categoryDetails.map(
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
        className=" xl:text-xl mb-2 xl:mb-5 block xl:w-fit"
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
