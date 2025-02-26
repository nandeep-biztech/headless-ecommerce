"use client";
import React, { useState } from "react";
import {
  AttributesSelector,
  ProductPrice,
  TierPrices,
  CustomOptions
} from "headless-ui-components/ProductDetails";
import {
  HeadingElement,
  StockStatus,
  Rating,
} from "headless-ui-components/Utilities";
import RenderHtml from "@/components/RenderHtml";
import { ProductAPI } from "headless-api-wrapper-types";
import { SelectedAttribute } from "./ProductDetails";
import { CartItemCounter } from "headless-ui-components/Cart";
import { FormProvider } from "react-hook-form";
import { Button } from "headless-ui-components/Utilities/Button";
import {
  CartWishListFormData,
  useCartWishlistForm,
} from "headless-ui-components/Cart/CartForm";
interface Props {
  product: ProductAPI.ProductDetailsResult;
  attribute: ProductAPI.ProductAttribute[];
  localization: {
    inStock: string;
    outOfStock: string;
    required: string;
    maxLength: string;
    allowedFiles: string;
    invalidImageDimensions: string;
    invalidImage: string;
    addToCart: string;
    addToWishlist: string;
    addingToWishlist: string;
    add: string;
    subtract: string;
  };
  unavailableVariants: ProductAPI.UnavailableVariants;
  attributeSelection: (updatedValues: SelectedAttribute) => void;
  handleWishlistClick: (data: CartWishListFormData, reset: () => void) => void;
  handleCartClick: (data: CartWishListFormData, reset: () => void) => void;
  isAddToCartLoading: boolean;
}
const ProductInformation = ({
  product,
  attribute,
  localization,
  unavailableVariants,
  attributeSelection,
  handleWishlistClick,
  handleCartClick,
  isAddToCartLoading,
}: Props) => {
  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);

  const ratingConfig = {
    emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
    fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
    fractions: 0.1,
    readonly: true,
    initialRating: product.rating,
  };
  const stockStatusClass = (stockStatus: boolean, getType: string) => {
    const statusClass = stockStatus ? "bg-green-600" : "bg-error";
    const stockStatusText = stockStatus
      ? localization.inStock
      : localization.outOfStock;
    return getType == "class" ? statusClass : stockStatusText;
  };
  const stockConfigureClasses = {
    divClass: "",
    pClass: `${stockStatusClass(
      product?.stock ?? true,
      "class"
    )} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]`,
  };

  const handleCartSubmit = async (
    data: CartWishListFormData,
    reset: () => void
  ) => {
    await handleCartClick(data, reset);
  };

  const handleWishListSubmit = async (
    data: CartWishListFormData,
    reset: () => void
  ) => {
    setIsWishlistSubmitting(true);
    await handleWishlistClick(data, reset);
    setIsWishlistSubmitting(false);
  };

  const form = useCartWishlistForm(
    product?.options,
    attribute,
    localization,
    handleCartSubmit,
    handleWishListSubmit
  );
  const { handleSubmit, methods } = form;
  const { watch, setValue } = methods;
  const quantity = watch("qty");
  return (
    <>
      <HeadingElement
        type="h1"
        titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
      >
        {product?.name}
      </HeadingElement>
      <div className="flex flex-wrap items-center justify-between gap-y-2 md:gap-y-0">
        <div className="flex flex-wrap items-center justify-between gap-x-2 max-[767px]:w-full">
          <StockStatus
            configureStatus={stockConfigureClasses}
            statusName={stockStatusClass(product?.stock ?? true, "name")}
          />
          {product?.reviewCount && (
            <div className="flex items-center justify-center space-x-1">
              <div className="flex">
                <Rating {...ratingConfig} />
              </div>
              {product.reviewCount && (product.reviewCount ?? 0) && (
                <p className="text-sm leading-4 text-lightgray">
                  ({product.reviewCount ?? 0})
                </p>
              )}
            </div>
          )}
        </div>
        <div>
          <p className="text-lightgray md:text-lg">
            SKU: <span>{product?.sku}</span>
          </p>
        </div>
      </div>
      <ProductPrice
        mainPrice={product?.price?.toString()}
        finalPrice={product?.finalPrice?.toString()}
      />
      {product?.customAttributes?.shortDescription && (
        <p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
          <RenderHtml
            htmlContent={product?.customAttributes?.shortDescription}
          />
        </p>
      )}
      {product?.tierPrices && product?.finalPrice > 0 && (
        <TierPrices
          tierPrices={product?.tierPrices}
          mainPrice={product?.finalPrice}
        />
      )}
      <FormProvider {...methods}>
        <form>
          {attribute && (
            <AttributesSelector
              attributes={attribute}
              unavailableVariants={unavailableVariants}
              allAttributesSelected={attributeSelection}
            />
          )}
          <CustomOptions options={product?.options} />
          <div className="bg-lightbg border-t px-4 py-7">
            <div className="flex justify-between mb-7">
              <CartItemCounter
                quantity={quantity}
                onQuantityChange={(newQuantity) => setValue("qty", newQuantity)}
                containerClassName="flex relative ms-[25px]"
                incrementButtonTitle={localization.add}
                decrementButtonTitle={localization.subtract}
                decrementButtonClassName="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                incrementButtonClassName="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                inputClassName="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8"
              />
              <div className="my-1.5 lg:my-0">
                <Button
                  title={localization.addToCart}
                  className="btn-common btn-primary transition-all duration-300 ease-in uppercase md:min-w-52 flex justify-center items-center gap-x-1"
                  loading={isAddToCartLoading}
                  onClick={(event) =>
                    handleSubmit("cart")(
                      event as React.FormEvent<HTMLButtonElement>
                    )
                  }
                >
                  <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
                  <span>{localization.addToCart}</span>
                </Button>
              </div>
            </div>
            <div className="flex gap-x-10">
              <Button
                title={localization.addToWishlist}
                className="text-lightgray hover:text-primary group transition-all duration-300 ease-in"
                spinnerTextColorClassName="*:!text-slate-900"
                onClick={(event) =>
                  handleSubmit("wishlist")(
                    event as React.FormEvent<HTMLButtonElement>
                  )
                }
              >
                {isWishlistSubmitting ? (
                  localization.addingToWishlist
                ) : (
                  <>
                    <i className="fa-regular fa-heart me-1 text-base text-lightgray group-hover:text-primary transition-all duration-300 ease-in"></i>{" "}
                    {localization.addToWishlist}
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </FormProvider>
    </>
  );
};

export default ProductInformation;
