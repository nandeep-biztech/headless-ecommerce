"use client";
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import ImageGallery from './ImageGallery';
import ProductInformation from './ProductInformation';
import { CartAPI, ProductAPI, ReviewAPI } from 'headless-api-wrapper-types';
import * as Tabs from "@radix-ui/react-tabs";
import { fetchProductBreadcrumbDetail, fetchProductDetail, fetchProductReviews } from '@/actions/productDetails';
import { AdditionalInformation, Alert, Breadcrumb, HeadingElement, ReviewSection } from 'headless-ui-components';
import RenderHtml from '@/components/RenderHtml';
import ReviewForm from './ReviewForm';
import { useSearchParams } from 'next/navigation';
import { BreadcrumbItem } from '@/types/productList.types';
import { LocalizationContext } from '@/contexts/LocalizationContext';
import Link from 'next/link';
import ProductDetailsSkeleton from './ProductDetailsSkeleton';
import { generateRoute, toCamelCase } from '@/utils/helpers';
import { ROUTES } from '@/constants/route';
import ReviewSectionSkeleton from './ReviewSectionSkeleton';
import { useWishlist } from '@/hooks/useWishlist';
import { DEFAULT_QUANTITY } from '@/constants';

export interface attributeOptions {
  id: string;
  label: string;
  value: string;
}

export interface selectedAttribute {
  [key: string]: attributeOptions | null;
}

interface Props {
  localization: {
		inStock: string;
		outOfStock: string;
    customerReviews: string;
	};
  productSku: string;
}

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ProductDetails = ({localization, productSku}: Props) => {
  const [currentSKU, setCurrentSKU] = useState<string>("");
  const [productDetails, setProductDetails] = useState<ProductAPI.ProductDetailsResult | null>(null);
  const [attributes, setAttributes] = useState<boolean>(false);
  const [attributesData, setAttributesData] = useState<ProductAPI.ProductAttribute[]>([]);
  const [configurableProductLinks, setConfigurableProductLinks] = useState<ProductAPI.ConfigurableProductLinks[]>([]);
  const [unavailableVariants, setUnavailableVariants] = useState<ProductAPI.UnavailableVariants | null>(null);
  const [productReviews, setProductReviews] = useState<ReviewAPI.ReviewData | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>('tab1');
  const [getReviews, setGetReviews] = useState<boolean>(false);
  const [currentPageNumber, setCurrentPageNumber] = useState<number>(1);
  const [displayBreadcrumbs, setDisplayBreadcrumbs] = useState<BreadcrumbItem[]>([]);
  const [isProductDetailLoading, setIsProductDetailLoading] = useState(true);
  const [isReviewLoading, setIsReviewLoading] = useState(true);
  const { storeURL } = useContext(LocalizationContext);
  const searchParams = useSearchParams();
  const currentCategoryId = useMemo(
    () => searchParams.get("category_id") ?? "",
    [searchParams]
  );
 const [selectedConfigurations, setSelectedConfigurations] = useState<
   CartAPI.AddToCartAttribute[]
 >([]);
 const [selectedCustomOptions, setSelectedCustomOptions] = useState<
   CartAPI.AddToCartOption[]
 >([]);
 const [quantity, setQuantity] = useState<number>(DEFAULT_QUANTITY);

  useEffect(() => {
    const getterSetterProductData = async () => {
      try {
        const productData = await fetchProductDetail({sku: productSku});
        setProductDetails(productData);
        if (!attributes) {
          setAttributesData(productData?.attributes ?? []);
          setConfigurableProductLinks(productData?.configurableProductLinks ?? []);
          setUnavailableVariants(productData?.unavailableVariants ?? null);
          setAttributes(true);
        }
        const productBreadcrumbData = await fetchProductBreadcrumbDetail({categoryId: Number(currentCategoryId), sku: productSku});
        getBreadcrumbItems(productBreadcrumbData?.data ?? null);
      } catch (error) {
        console.error("Error fetching Product Details:", error);
      } finally {
        setIsProductDetailLoading(false);
      }
    }

    getterSetterProductData();
  }, []);

  useEffect(() => {
    const getVariantDetails = async () => {
      const variantDetails = await fetchProductDetail({sku: currentSKU});
      setProductDetails(variantDetails);
    }

    if (attributes && currentSKU != "") {
      getVariantDetails();
    }
  }, [currentSKU, attributes]);

  const fetchMatchingSKU = (
    selectedAttributes: { [key: string]: string },
    details: ProductAPI.ConfigurableProductLinks[]
  ) => {
      const matchingVariant = details.find(detail => 
        Object.keys(selectedAttributes).every(
          key => detail[key as keyof ProductAPI.ConfigurableProductLinks] === selectedAttributes[key]
        )
      );
      if (matchingVariant) {
        return matchingVariant.sku;
      }
      return "";
  };

  const handleAttributeSelection = (selectedAttributes: selectedAttribute) => {
    const modifiedSelectedAttributes: { [key: string]: string } = {};
    const configurations = [];
    for (const key in selectedAttributes) {
      if (selectedAttributes[key]) {
        modifiedSelectedAttributes[toCamelCase(key)] = selectedAttributes[key].id;
        const attribute = attributesData.find(
          (attribute) => toCamelCase(attribute.label) === key
        );
        if (attribute) {
          configurations.push({
            optionId: attribute.id,
            optionValue: modifiedSelectedAttributes[key],
          })
        }
      }
    }
    setSelectedConfigurations(configurations);
    const variantSku = fetchMatchingSKU(modifiedSelectedAttributes, configurableProductLinks);
    setCurrentSKU(variantSku);
  }
  
  const getBreadcrumbItems = (breadcrumbs: ProductAPI.BreadcrumbItem[] | null) => {
    const lastBreadcrumbIndex = breadcrumbs?.length
      ? breadcrumbs.length - 1
      : -1;
    const productBreadcrumbItems: BreadcrumbItem[] = breadcrumbs?.length ?
      breadcrumbs.map(({ name, urlKey }, index) => ({
        label: name,
        href: index === lastBreadcrumbIndex
          ? undefined
          : generateRoute(
              `${storeURL}${ROUTES.CATEGORY_PRODUCT_CMS_PAGE}`,
              {
                urlKey,
              }
            ),
      })): [{ label: productDetails?.name || productSku }];

    setDisplayBreadcrumbs([
      { label: 'Home', href: `${storeURL}` },
      ...productBreadcrumbItems,
    ]);
  };

  const handleTabChangeEvent = (tabValue: string) => {
    setSelectedTab(tabValue); // Update the selected tab
  };
  const retrieveMoreReviews = (pageNumber: number) => {
    setCurrentPageNumber(pageNumber);
    setGetReviews(true);
  }
  useEffect(() => {
    const fetchReviews = async () => {
      if (selectedTab === 'tab3' && productDetails?.sku) {
        try{
          setIsReviewLoading(true);
          const getReviewListing: ReviewAPI.ReviewData | null = await fetchProductReviews({ sku: productDetails?.sku, pageNumber: currentPageNumber });
          if (getReviewListing && 'reviews' in getReviewListing) {
            setProductReviews(prevReviews => {
              if (!prevReviews || !('reviews' in prevReviews)) return getReviewListing;
              
              // Create a Set of existing review IDs for efficient lookup
              const existingReviewIds = new Set(prevReviews.reviews.map(review => `${review.nickname}_${review.createdAt}`));
              
              // Filter out any reviews that already exist
              const newUniqueReviews = getReviewListing.reviews.filter(
                review => !existingReviewIds.has(`${review.nickname}_${review.createdAt}`)
              );
  
              return {
                ...getReviewListing,
                reviews: [...prevReviews.reviews, ...newUniqueReviews]
              };
            });
          }
          setGetReviews(false);
        } catch (error) {
          console.error("Error fetching Product Reviews:", error);
        } finally {
          setIsReviewLoading(false);
        }
      }
    };
    fetchReviews();
  }, [selectedTab, getReviews]);
  const reviewTabTitle = () => {
    return (productDetails && productDetails?.reviewCount > 0) ? `Reviews (${productDetails.reviewCount})` : `Reviews`;
  };

  const { addItemToWishlist, alert, clearAlert } = useWishlist();
  const handleWishlistClick = useCallback(async () => {
    if (productDetails) {
      await addItemToWishlist(
        {
          sku: productDetails.sku,
          qty: quantity,
          attributes: selectedConfigurations,
          options: selectedCustomOptions,
        },
        true
      );
    }
  }, [
    addItemToWishlist,
    productDetails,
    quantity,
    selectedConfigurations,
    selectedCustomOptions,
  ]);

  const handleCustomOptionChange = (
    selectedCustomOption: CartAPI.AddToCartOption
  ) => {
    setSelectedCustomOptions((prevOptions) =>
      prevOptions
        .map((option) =>
          option.optionId === selectedCustomOption.optionId
            ? { ...option, ...selectedCustomOption }
            : option
        )
        .some((option) => option.optionId === selectedCustomOption.optionId)
        ? prevOptions.map((option) =>
            option.optionId === selectedCustomOption.optionId
              ? { ...option, ...selectedCustomOption }
              : option
          )
        : [...prevOptions, selectedCustomOption]
    );
  };  

  return (
    <>
      { isProductDetailLoading ? (
        <ProductDetailsSkeleton />
      ) : (
        <>
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={displayBreadcrumbs}
          />
          <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
            <div className="container container-small">
              {alert && (
                <Alert message={alert.message} type={alert.type} onClose={clearAlert} />
              )}
              <div className="flex flex-wrap">
                <div className="w-full xl:w-[640px] 2xl:w-[760px]">
                  <ImageGallery productImages={productDetails?.mediaGalleryEntries || []} />
                </div>
                <div className="flex-1 mt-10 xl:mt-0 xl:ps-16">
                  {productDetails && (
                    <ProductInformation
                      product={productDetails}
                      attribute={attributesData}
                      localization={localization}
                      unavailableVariants={unavailableVariants ?? {}}
                      attributeSelection={handleAttributeSelection}
                      handleWishlistClick={handleWishlistClick}
                      quantity={quantity}
                      setQuantity={setQuantity}
                      handleCustomOptionChange={handleCustomOptionChange}
                      selectedCustomOptions={selectedCustomOptions}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
            <div className="container container-small">
              <Tabs.Root className="w-full" defaultValue="tab1" onValueChange={handleTabChangeEvent}>
                <Tabs.List className="flex border-b mb-5 overflow-x-auto">
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black !ml-0 py-2 mx-5 md:mx-12"
                    value="tab1"
                    title="Description"
                  >
                    <HeadingElement type="h2">Description</HeadingElement>
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                    value="tab2"
                    title="Additional information"
                  >
                    <HeadingElement type="h2">Additional information</HeadingElement>
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                    value="tab3"
                    title="Reviews"
                  >
                    <HeadingElement type="h2">{reviewTabTitle()}</HeadingElement>
                  </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content className="" value="tab1">
                  <RenderHtml htmlContent={productDetails?.customAttributes?.description ?? ''} />
                </Tabs.Content>
                <Tabs.Content className="" value="tab2">
                {Object.keys(productDetails?.additionalInformation ?? {}).length > 0 ?
                  <AdditionalInformation information={productDetails?.additionalInformation ?? {}}/>
                :
                  <span>No Additional Information Available</span>
                }
                </Tabs.Content>
                <Tabs.Content className="" value="tab3">
                  {productReviews ? (
                    <>
                      <ReviewSection
                        headingText={localization.customerReviews}
                        productReviews={productReviews}
                        onLoadMore={retrieveMoreReviews}
                      />
                      {isReviewLoading && <ReviewSectionSkeleton />}
                    </>
                  ) : isReviewLoading ? (
                    <ReviewSectionSkeleton />
                  ) : null}
                  <div>{
                    productDetails && productReviews &&
                    <ReviewForm
                      sku={productDetails.sku}
                      ratingDetail={productReviews.reviewAttributes}
                    />
                  }</div>
                </Tabs.Content>
              </Tabs.Root>
            </div>
          </div>
        </>
      )}
		</>
  )
}

export default ProductDetails
