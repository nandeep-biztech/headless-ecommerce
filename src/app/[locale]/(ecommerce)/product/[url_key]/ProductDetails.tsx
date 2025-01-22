"use client";
import React, { useEffect, useState } from 'react'
import ImageGallery from './ImageGallery';
import ProductInformation from './ProductInformation';
import { ProductAPI, ReviewAPI } from 'headless-api-wrapper-types';
import * as Tabs from "@radix-ui/react-tabs";
import { fetchProductReviews } from '@/actions/productDetails';
import { HeadingElement, ReviewSection } from 'headless-ui-components';
import RenderHtml from '@/components/RenderHtml';
import ReviewForm from './ReviewForm';

interface Props {
  localization: {
		inStock: string;
		outOfStock: string;
    customerReviews: string;
	};
  productDetail: ProductAPI.ProductDetailsResult;
}

const ProductDetails = ({localization, productDetail}: Props) => {
  const [productDetails, setProductDetails] = useState<ProductAPI.ProductDetailsResult | null>(null);
  const [productReviews, setProductReviews] = useState<ReviewAPI.ReviewData | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>('tab1');
  const [getReviews, setGetReviews] = useState<boolean>(false);
  const [currentPageNumber, setCurrentPageNumber] = useState<number>(1);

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
      }
    };
    fetchReviews();
  }, [selectedTab, getReviews]);
  useEffect(() => {
    setProductDetails(productDetail);
  }, []);
  const reviewTabTitle = () => {
    return (productDetails && productDetails?.reviewCount > 0) ? `Reviews (${productDetails.reviewCount})` : `Reviews`;
  };

  return (
    <div>
			<div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="flex flex-wrap">
            <div className="w-full xl:w-[640px] 2xl:w-[760px]">
              <ImageGallery productImages={productDetails?.mediaGalleryEntries || []} />
            </div>
            <div className="flex-1 mt-10 xl:mt-0 xl:ps-16">
              {productDetails && (
                <ProductInformation
                  product={productDetails}
                  localization={localization}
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
              <p>Additional information</p>
            </Tabs.Content>
            <Tabs.Content className="" value="tab3">
              <ReviewSection
                headingText={localization.customerReviews}
                productReviews={productReviews}
                onLoadMore={retrieveMoreReviews}
              />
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
		</div>
  )
}

export default ProductDetails
