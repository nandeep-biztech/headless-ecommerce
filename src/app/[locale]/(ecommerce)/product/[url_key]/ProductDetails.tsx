"use client";
import React, { useEffect, useState } from 'react'
import ImageGallery from './ImageGallery';
import ProductInformation from './ProductInformation';
import { ProductAPI, ReviewAPI } from 'headless-api-wrapper-types';
import * as Tabs from "@radix-ui/react-tabs";
import { fetchProductDetail, fetchProductReviews } from '@/actions/productDetails';
import { AdditionalInformation, ReviewSection, TabsRoot } from 'headless-ui-components';
import RenderHtml from '@/components/RenderHtml';

interface Props {
  params: {
    sku: string
  };
  localization: {
		inStock: string;
		outOfStock: string;
    customerReviews: string;
	};
  productDetail: ProductAPI.Product;
}

const ProductDetails = ({localization, params, productDetail}: Props) => {
  const [productDetails, setProductDetails] = useState<ProductAPI.Product | null>(null);
  const [productReviews, setProductReviews] = useState<ReviewAPI.ReviewItem[] | null>(null);
  useEffect(() => {
    setProductDetails(productDetail);
  }, []);
  console.log(productDetails, 'productDetails Gautam')
  const reviewTabTitle = () => {
    return (productDetails && productDetails?.reviewCount > 0) ? `Reviews ${productDetails.reviewCount}` : `Reviews`;
  };
  const tabListingDetails = [
    {
      tabValue: "tab1",
      className: "",
      component: RenderHtml,
      props: {
        htmlContent: productDetails?.customAttributes?.description
      }
    },
    {
      tabValue: "tab2",
      className: "",
      component: AdditionalInformation,
      props: {}
    },
    {
      tabValue: "tab3",
      className: "",
      component: ReviewSection,
      props: {
        htmlContent: productDetails?.customAttributes?.description
      }
    }
  ];
  const tabListing = [
    {
      className: "uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black !ml-0 py-2 mx-5 md:mx-12",
      tabValue: "tab1",
      title: "Description"
    },
    {
      className: "uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center",
      tabValue: "tab2",
      title: "Additional information"
    },
    {
      className: "uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center",
      tabValue: "tab3",
      title: reviewTabTitle()
    }
  ];
  const handleTabChangeEvent = async (tabValue: string) => {
    if (tabValue == 'tab3') {
      const getReviewListing = await fetchProductReviews({productId: productDetails?.id ?? 0});
      console.log(getReviewListing, "getReviewListing Gautam")
      setProductReviews(getReviewListing);
    }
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
              <ProductInformation
                product={productDetails}
                localization={localization}
              />
              {/* <ColorSizeSelector /> */}
              {/* <ReviewSection /> */}
            </div>
          </div>
        </div>
			</div>
      <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <TabsRoot
            tabCount="tab3"
            tabClassName="w-full"
            TabsComponent={Tabs as any}
            tabListing={tabListing}
            tabListingDetails={tabListingDetails}
            handleTabChangeEvent={handleTabChangeEvent}
          />
          <Tabs.Root className="w-full" defaultValue="tab3" onValueChange={(value) => console.log(value, 'Savan')}>
            <Tabs.List className="flex border-b mb-5 overflow-x-auto">
              <Tabs.Trigger
                className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black !ml-0 py-2 mx-5 md:mx-12"
                value="tab1"
                title="Description"
              >
                <h2>Description</h2>
              </Tabs.Trigger>
              <Tabs.Trigger
                className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                value="tab2"
                title="Additional information"
              >
                <h2>Additional information</h2>
              </Tabs.Trigger>
              <Tabs.Trigger
                className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                value="tab3"
                title="Reviews"
              >
                <h2>Reviews (5)</h2>
              </Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content className="" value="tab1">
              <p className="text-lightgray mb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                eaque, magnam odit molestiae velit rem tenetur dolorum ipsam
                nostrum quasi possimus cumque debitis ducimus, quas soluta
                similique delectus! Hic consequatur, voluptatibus quod a
                necessitatibus quasi! Laborum distinctio molestias dolorum
                quaerat ipsum rem neque enim obcaecati est, repellat animi
                corrupti sed voluptates laudantium maiores magnam id autem
                inventore unde dicta reprehenderit fuga? Illum assumenda iure
                sit a et, autem voluptate iste corporis quis animi odit tempore
                nemo vitae eum excepturi eius voluptatum laborum. Eveniet
                debitis tenetur sed commodi, corporis error ipsa minus at ex
                ipsum labore repellat facilis iusto hic itaque?
              </p>
              <p className="text-lightgray mb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                eaque, magnam odit molestiae velit rem tenetur dolorum ipsam
                nostrum quasi possimus cumque debitis ducimus, quas soluta
                similique delectus! Hic consequatur, voluptatibus quod a
                necessitatibus quasi! Laborum distinctio molestias dolorum
                quaerat ipsum rem neque enim obcaecati est, repellat animi
                corrupti sed voluptates.
              </p>
              <p className="text-lightgray mb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                eaque, magnam odit molestiae velit rem tenetur dolorum ipsam
                nostrum quasi possimus cumque debitis ducimus, quas soluta
                similique delectus! Hic consequatur, voluptatibus quod a
                necessitatibus quasi! Laborum distinctio molestias dolorum
                quaerat ipsum rem neque enim obcaecati est, repellat animi
                corrupti sed voluptates laudantium maiores magnam id autem
                inventore unde dicta reprehenderit fuga? Illum assumenda iure
                sit a et, autem voluptate iste corporis quis animi odit tempore
                nemo vitae eum excepturi eius voluptatum laborum. Eveniet
                debitis tenetur sed commodi, corporis error ipsa minus at ex
                ipsum labore repellat facilis iusto hic itaque?
              </p>
            </Tabs.Content>
            <Tabs.Content className="" value="tab2">
              <p>Content for Tab 2</p>
            </Tabs.Content>
            <Tabs.Content className="" value="tab3">
              <ReviewSection
                headingText={localization.customerReviews}
                reviewList={productReviews}
              />
              <p className="text-xl 2xl:text-2xl font-semibold mb-6">
                Customer Reviews
              </p>
              <ul>
                <li className="border-b pb-5 mb-5">
                  <p className="md:text-lg font-semibold mb-4">
                    Good Quality Product
                  </p>
                  <div className="flex flex-wrap">
                    <div className="w-full lg:w-[440px]">
                      <div className="flex items-center justify-between mb-1.5 last:mb-0 lg:max-w-60">
                        <p className="md:text-lg text-lightgray">Quality</p>
                        <div className="flex gap-x-1">
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-1.5 last:mb-0 lg:max-w-60">
                        <p className="md:text-lg text-lightgray">Price</p>
                        <div className="flex gap-x-1">
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                        </div>
                      </div>
                    </div>
                    <div className="w-full lg:flex-1 lg:ps-7 mt-5 lg:mt-0">
                      <p className="md:text-lg text-lightgray mb-4">
                        Good quality product
                      </p>
                      <div className="flex flex-wrap justify-between items-center">
                        <p className="text-lightgray md:text-lg max-[767px]:w-full gap-y-1 lg:gap-y-0">
                          Reviewed by{" "}
                          <span className="text-slate-900 font-semibold">
                            Felix
                          </span>
                        </p>
                        <p className="text-lightgray md:text-lg max-[767px]:w-full">
                          Posted on{" "}
                          <span className="text-slate-900 font-semibold">
                            7/24/23
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
              <div>
                <p className="text-xl 2xl:text-2xl font-semibold mb-6">
                  You&apos;re reviewing:
                  <span className="font-normal">tshirt-small</span>
                </p>
                <p className="md:text-lg font-semibold mb-4">Your Rating</p>
                <div className="w-full md:max-w-60">
                  <div className="flex items-center justify-between mb-1.5 last:mb-0 ">
                    <p className="md:text-lg text-lightgray">
                      Quality <sup className="text-error">*</sup>
                    </p>
                    <div className="flex gap-x-1">
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-1.5 last:mb-0">
                    <p className="md:text-lg text-lightgray">Price</p>
                    <div className="flex gap-x-1">
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                    </div>
                  </div>
                </div>
                <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7 mt-10 lg:mt-14">
                  <div className="col-span-1 md:col-span-1">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="First Name"
                    >
                      First Name <sup className="text-error">*</sup>
                    </label>
                    <input
                      type="text"
                      name="First Name"
                      className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-1">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="Summary"
                    >
                      Summary
                    </label>
                    <input
                      type="text"
                      name="Summary"
                      className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="md:text-lg mb-1.5 block" htmlFor="Review">
                      Review <sup className="text-error">*</sup>
                    </label>
                    <textarea
                      name="Review"
                      className="w-full h-24 md:h-28 rounded-2xl border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div>
                    <button
                      title="Proceed To Checkout"
                      className="btn btn-primary uppercase w-auto transition-all duration-300 ease-in"
                    >
                      <span>Submit Review</span>
                      <i className="fa-solid fa-chevron-right ms-3 text-sm"></i>
                    </button>
                  </div>
                </form>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
		</div>
  )
}

export default ProductDetails
