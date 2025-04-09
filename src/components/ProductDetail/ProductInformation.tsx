"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AttributesSelector,
  ProductPrice,
  TierPrices,
  CustomOptions,
  SocialMediaSharable,
} from "headless-ui-components/ProductDetails";
import {
  HeadingElement,
  StockStatus,
  Rating,
} from "headless-ui-components/Utilities";
import RenderHtml from "@/components/RenderHtml";
import { CartAPI, ProductAPI } from "headless-api-wrapper-types";
import { CartItemCounter } from "headless-ui-components/Cart";
import { FormProvider } from "react-hook-form";
import { Button } from "headless-ui-components/Utilities/Button";
import {
  CartWishListFormData,
  useCartWishlistForm,
} from "headless-ui-components/Cart/CartForm";

import { useSearchParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import CartFormSkeleton from "./CartFormSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";
import { AttributeOptions, SelectedAttribute } from "./ProductDetail.types";
import { DesignItButton } from "../DesignerTool/DesignItButton";
import { generateRoute, isDesktop } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import Link from "next/link";
import { SocialMediaShareType } from "@/app/dictionaries/types";

interface Props {
  product: ProductAPI.ProductDetailsResult;
  attribute: ProductAPI.ProductAttribute[];
  customOptions: ProductAPI.ProductOption[];
  localization: {
    inStock: string;
    outOfStock: string;
    required: string;
    maxLength: string;
    allowedFiles: string;
    invalidImageDimensions: string;
    invalidImage: string;
    addToCart: string;
    updateCart: string;
    addToWishlist: string;
    addingToWishlist: string;
    add: string;
    subtract: string;
    socialMediaShare: SocialMediaShareType;
  };
  unavailableVariants: ProductAPI.UnavailableVariants;
  attributeSelection: (updatedValues: SelectedAttribute) => void;
  handleWishlistClick: (data: CartWishListFormData, reset: () => void) => void;
  handleCartClick: (
    data: CartWishListFormData,
    reset: () => void,
    itemId: string
  ) => void;
  isAddToCartLoading: boolean;
  onReviewClick: () => void;
}
const ProductInformation = ({
  product,
  attribute,
  customOptions,
  localization,
  unavailableVariants,
  attributeSelection,
  handleWishlistClick,
  handleCartClick,
  isAddToCartLoading,
  onReviewClick,
}: Props) => {
  const { localization: translation, storeURL } = useLocalization();
  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);
  const [customOptionsValues, setCustomOptionsValues] = useState(
    [] as CartAPI.CartItemOptions[]
  );
  const [attributeValues, setAttributeValues] = useState(
    {} as { [key: string]: AttributeOptions }
  );
  const attributesSelectorRef = useRef<{ resetSelectedValues: () => void } | null>(null);
  const searchParams = useSearchParams();

  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );

  const customOptionsLocalization = {
    chooseFile: translation.general.chooseFile,
    cancel: translation.general.cancel,
    delete: translation.cart.delete,
    change: translation.general.change,
  };

  const { fetchCartItem, setIsFetchingCartItem, isFetchingCartItem } =
    useCart();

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
    if (cartItemId && cartItemId !== "") {
      await handleCartClick(data, reset, cartItemId);
    } else {
      await handleCartClick(data, reset, "");
    }
    attributesSelectorRef.current?.resetSelectedValues();
  };

  const handleWishListSubmit = async (
    data: CartWishListFormData,
    reset: () => void
  ) => {
    setIsWishlistSubmitting(true);
    await handleWishlistClick(data, reset);
    setIsWishlistSubmitting(false);
    attributesSelectorRef.current?.resetSelectedValues();
  };

  const form = useCartWishlistForm(
    product?.options ?? [],
    attribute,
    localization,
    handleCartSubmit,
    handleWishListSubmit
  );
  const { handleSubmit, methods } = form;
  const { watch, setValue } = methods;
  const quantity = watch("qty");

  const handleFetchCartItem = async () => {
    const response = await fetchCartItem(cartItemId);
    if (response?.qty) {
      setValue("qty", response?.qty);
    }
    if (response?.options) {
      setCustomOptionsValues(response.options);
    }
    if (response?.attributes) {
      const attributeOptionValues: { [key: string]: AttributeOptions } =
        response?.attributes.reduce(
          (acc: { [key: string]: AttributeOptions }, attr) => {
            const label = attr.label;
            acc[label] = {
              id: attr.optionValue.toString(),
              label: attr.label,
              optionId: attr.optionId.toString(),
              optionValue: attr.optionValue.toString(),
            };
            return acc;
          },
          {}
        );
      setAttributeValues(attributeOptionValues);
    }
  };

  useEffect(() => {
    if (cartItemId) {
      handleFetchCartItem();
    } else {
      setIsFetchingCartItem(false);
    }
  }, [cartItemId]);

  return (
    <>
      <HeadingElement
        type="h1"
        titleClass="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3"
      >
        {product?.name}
      </HeadingElement>
      <div className="flex flex-wrap items-center justify-between gap-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-2 max-[767px]:w-full">
          <StockStatus
            configureStatus={stockConfigureClasses}
            statusName={stockStatusClass(product?.stock ?? true, "name")}
          />
          {Boolean(product?.reviewCount && product.reviewCount > 0) && (
            <div
              className="flex items-center justify-center space-x-1 cursor-pointer"
              onClick={() => onReviewClick()}
            >
              <div className="flex">
                <Rating {...ratingConfig} />
              </div>
              {product?.reviewCount && product?.reviewCount > 0 && (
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
        finalPrice={product?.finalPrice?.toString() ?? ""}
        typeId={product?.typeId}
      />
      {product?.customAttributes?.shortDescription && (
        <p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
          <RenderHtml
            htmlContent={product?.customAttributes?.shortDescription}
          />
        </p>
      )}
      {product?.tierPrices && <TierPrices tierPrices={product?.tierPrices} />}
      <FormProvider {...methods}>
        <form>
          {isFetchingCartItem && <CartFormSkeleton />}
          {!isFetchingCartItem && (
            <>
              {attribute && (
                <AttributesSelector
                  ref={attributesSelectorRef}
                  attributes={attribute}
                  unavailableVariants={unavailableVariants}
                  allAttributesSelected={attributeSelection}
                  defaultValues={attributeValues}
                />
              )}
              <CustomOptions
                options={customOptions}
                defaultValues={customOptionsValues}
                customOptionsLocalization={customOptionsLocalization}
              />
              <div className="bg-lightbg border-t px-4 py-7">
                <div className="flex justify-between mb-7 flex-wrap gap-x-2 gap-y-4">
                  <CartItemCounter
                    quantity={quantity}
                    onQuantityChange={(newQuantity) =>
                      setValue("qty", newQuantity)
                    }
                    containerClassName="flex relative ms-[25px]"
                    incrementButtonTitle={localization.add}
                    decrementButtonTitle={localization.subtract}
                    decrementButtonClassName="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                    incrementButtonClassName="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                    inputClassName="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8 rounded-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance:textfield]"
                  />
                  <div className="flex flex-wrap gap-2.5">
                    {/* <button
                      title="Design IT"
                      className="btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 flex items-center"
                    >
                      <i className="fa-solid fa-paintbrush me-2 text-sm"></i>{" "}
                      <span>Design IT</span>
                    </button> */}
                    <DesignItButton
                      hiddenFieldValues={{
                        ID: product.id.toString(),
                        product: product.id.toString(),
                        selected_configurable_option: '',
                        related_product: '',
                        item: product.id.toString(),
                        form_key: '2NuJhVYhgHFPvJZY',
                        qty: '1',
                        store_id: "NQ==",
                        currency_code: "VVNE",
                        mage_base_url: "aHR0cHM6Ly9kZXYtaGVhZGxlc3MtbWFnZW50by5wcmludHhwYW5kLm5ldC8=",
                        isPdEnable: "1",
                        isEnable: "1",
                        designAreaExist: "1",
                        referral_url: "http://tenant1.com:3000/en/check-multi-store-product",
                        rest_api_url: "aHR0cHM6Ly9kZXYtaGVhZGxlc3MtbWFnZW50by5wcmludHhwYW5kLm5ldC9yZXN0L1YxLw==",
                        OAUTH_CONSUMER_KEY: "s2n4n17ghmgirjd2gluysf0ib4wnxyjs",
                        OAUTH_CONSUMER_SECRET: "6g3cvx8l5d2qv04g48rayuxlndo0vfmo",
                        OAUTH_TOKEN: "wuda3iwmtnclnp85w3c5lu31ipn1x2b5",
                        OAUTH_TOKEN_SECRET: "z9kpsbnriqr7lgnu0emg5ueusc4os8zb",
                        cssDir: "Brushyourideas_Productdesigner/dist/styles.css"
                      }}
                      localization={{
                        buttonTitle: "Design It"
                      }}
                      cardTheme='default'
                    />
                    <Button
                      title={
                        cartItemId
                          ? localization.updateCart
                          : localization.addToCart
                      }
                      className="btn-common btn-primary transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
                      loading={isAddToCartLoading}
                      onClick={(event) =>
                        handleSubmit("cart")(
                          event as React.FormEvent<HTMLButtonElement>
                        )
                      }
                    >
                      <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
                      <span>
                        {cartItemId
                          ? localization.updateCart
                          : localization.addToCart}
                      </span>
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
            </>
          )}
          <SocialMediaSharable
            LinkComponent={Link}
            url={`${storeURL}${generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
              urlKey: product?.sku,
            })}`}
            title={product?.name}
            localization={localization.socialMediaShare}
            isMobile={!isDesktop()}
          />
        </form>
      </FormProvider>
    </>
  );
};

export default ProductInformation;
