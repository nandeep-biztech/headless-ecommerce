"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ProductPrice,
  TierPrices,
  CustomOptions,
  SocialMediaSharable,
  useQTYAttributePriceCalculation,
  AttributeSelector,
  PrintingMethods,
} from "headless-ui-components/ProductDetails";
import { DesignItButton } from "headless-ui-components/DesignItButton";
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
import { AttributeOptions } from "./ProductDetail.types";
import { generateRoute, isDesktop } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import Cookies from "js-cookie";
import { useProductDetail } from "@/hooks/useProductDetail";
import { productDetailLocalization } from "./DetailLocalization";
import Image from "next/image";

interface Props {
  product: ProductAPI.ProductDetailsResult;
  attribute: ProductAPI.ProductAttribute[];
  customOptions: ProductAPI.ProductOption[];
  unavailableVariants: ProductAPI.UnavailableVariants;
  attributeSelection: (
    matchingVariant: ProductAPI.ConfigurableProductLinks
  ) => void;
  handleWishlistClick: (data: CartWishListFormData, reset: () => void) => void;
  handleDesignItClick: (data: CartWishListFormData, reset: () => void) => void;
  handleCartClick: (
    data: CartWishListFormData,
    reset: () => void,
    itemId: string
  ) => void;
  handleQuoteClick: (
    data: CartWishListFormData,
    reset: () => void,
  ) => void;
  isAddToCartLoading: boolean;
  isAddToQuoteLoading: boolean;
  onReviewClick: () => void;
  configurableProductLinks: ProductAPI.ConfigurableProductLinks[];
  qtyEnabledAttribute?: string;
  rfqEnable: boolean;
}
const ProductInformation = ({
  product,
  attribute,
  customOptions,
  unavailableVariants,
  attributeSelection,
  handleWishlistClick,
  handleCartClick,
  handleQuoteClick,
  handleDesignItClick,
  isAddToCartLoading,
  isAddToQuoteLoading,
  onReviewClick,
  configurableProductLinks,
  qtyEnabledAttribute,
  rfqEnable,
}: Props) => {
  const {
    selectedCurrency,
    taxPriceDisplaySettings,
    priceBreakDown,
    getPrintingMethods,
    getSelectedPrintingMethod,
  } = useProductDetail();
  const selectedPrintingMethod = getSelectedPrintingMethod(product);
  const printingMethodLocations = getPrintingMethods(product);
  const { localization, storeURL } = useLocalization();
  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);
  const [customOptionsValues, setCustomOptionsValues] = useState(
    [] as CartAPI.CartItemOptions[]
  );
  const [attributeValues, setAttributeValues] = useState(
    {} as { [key: string]: AttributeOptions }
  );
  const attributesSelectorRef = useRef<{
    resetSelectedValues: () => void;
  } | null>(null);
  const searchParams = useSearchParams();
  const [matchingVariants, setMatchingVariants] = useState<
    ProductAPI.ConfigurableProductLinks[]
  >([]);
  const customerGroupId = String(
    Cookies.get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID) ??
      NOT_LOGGED_IN_CUSTOMER_GROUP_ID
  );
  const currentLocale = Cookies.get("CURRENT_LOCALE");

  const paramsObject = useMemo(() => {
    if (searchParams.has("qty")) {
      return Object.fromEntries(searchParams.entries());
    }
    return {};
  }, [searchParams]);

  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );

  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );

  const { calculateFinalPrice, formatPrice } = useQTYAttributePriceCalculation(
    customerGroupId,
    selectedCurrency(),
    currentLocale
  );
  const [priceBreakdown, setPriceBreakdown] = useState(() => {
    return priceBreakDown(product, configurableProductLinks, formatPrice);
  });

  const productConfigurationLocalization =
    productDetailLocalization(localization);
  const customOptionsLocalization = {
    chooseFile: localization.general.chooseFile,
    cancel: localization.general.cancel,
    delete: localization.cart.delete,
    change: localization.general.change,
  };

  const { fetchCartItem, setIsFetchingCartItem, isFetchingCartItem } =
    useCart();
  const { fetchWishlistItem } = useWishlist();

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
      ? productConfigurationLocalization.inStock
      : productConfigurationLocalization.outOfStock;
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

  const handleQuoteSubmit = async (
    data: CartWishListFormData,
    reset: () => void
  ) => {
    await handleQuoteClick(data, reset);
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

  const handleDesignItSubmit = async (
    data: CartWishListFormData,
    reset: () => void
  ) => {
    await handleDesignItClick(data, reset);
  };

  const form = useCartWishlistForm(
    product?.options ?? [],
    attribute,
    productConfigurationLocalization,
    product.rfqEnable,
    selectedPrintingMethod,
    qtyEnabledAttribute
  );
  const { handleSubmit, methods } = form;
  const { watch, setValue } = methods;
  const quantity = watch("qty");

  const handleFetchCartItem = useCallback(async () => {
    const response = await fetchCartItem(cartItemId);
    if (response?.qty) {
      setValue("qty", response.qty);
    }
    if (response?.options) {
      setCustomOptionsValues(response.options);
    }
    if (response?.attributes) {
      const attributeOptionValues: { [key: string]: AttributeOptions } =
        response.attributes.reduce(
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
  }, [cartItemId, setValue]);

  const handleFetchWishlistItem = async () => {
    const response = await fetchWishlistItem(wishlistItemId);
    if (response?.options) {
      setCustomOptionsValues(response.options);
    }
  };

  useEffect(() => {
    if (wishlistItemId) {
      handleFetchWishlistItem();
    } else {
      setIsFetchingCartItem(false);
    }
  }, [wishlistItemId]);

  useEffect(() => {
    if (cartItemId) {
      handleFetchCartItem();
    } else if (paramsObject && product?.attributes) {
      const attributeValuesObject = product.attributes.reduce(
        (acc, attribute) => {
          const optionId = attribute.id;
          const selectedOptionId = paramsObject[optionId];
          const selectedOption = selectedOptionId
            ? attribute.options.find((option) => option.id === selectedOptionId)
            : null;

          if (selectedOption) {
            acc[attribute.label] = {
              id: selectedOptionId,
              label: attribute.label,
              optionId: optionId.toString(),
              optionValue: selectedOptionId,
            };
          }
          return acc;
        },
        {} as { [key: string]: AttributeOptions }
      );
      setAttributeValues(attributeValuesObject);
      setIsFetchingCartItem(false);
      if (paramsObject?.qty) {
        setValue("qty", Number(paramsObject?.qty));
      }
    } else {
      setIsFetchingCartItem(false);
    }
  }, [cartItemId, paramsObject, handleFetchCartItem, setIsFetchingCartItem]);

  // Set QtyEnabledAttribute at last element
  const reorderedAttributes = () => {
    if (!qtyEnabledAttribute) return attribute;

    const filteredAttributes = attribute.filter(
      (attr) => attr.id !== qtyEnabledAttribute
    );
    const foundAttribute = attribute.find(
      (attr) => attr.id === qtyEnabledAttribute
    );

    return foundAttribute
      ? [...filteredAttributes, foundAttribute]
      : filteredAttributes;
  };

  const handleAttributeSelection = (
    matchingVariant: ProductAPI.ConfigurableProductLinks,
    formValues: CartWishListFormData["attributes"]
  ) => {
    attributeSelection(matchingVariant);
    setMatchingVariants(() => {
      const updatedValues: ProductAPI.ConfigurableProductLinks[] = {
        ...matchingVariants,
        [matchingVariant.productId]: matchingVariant,
      };

      if (qtyEnabledAttribute) {
        setPriceBreakdown(
          calculateFinalPrice(
            updatedValues,
            qtyEnabledAttribute,
            formValues,
            product.rfqEnable
          )
        );
      }

      return updatedValues;
    });
  };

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
        basePrice={priceBreakdown.basePriceExclTax}
        basePriceInclTax={priceBreakdown.basePrice}
        finalPrice={priceBreakdown.discountedPriceExclTax}
        finalPriceInclTax={priceBreakdown.discountedPrice}
        displayPrice={taxPriceDisplaySettings.productCatalog}
        exclTaxPriceTitle={productConfigurationLocalization.exclTaxPriceTitle}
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
                <AttributeSelector
                  ref={attributesSelectorRef}
                  attributes={reorderedAttributes()}
                  unavailableVariants={unavailableVariants}
                  handleVariantSelection={handleAttributeSelection}
                  defaultValues={attributeValues}
                  qtyEnabledAttribute={qtyEnabledAttribute}
                  localization={{
                    selectOptionToViewPrice:
                      productConfigurationLocalization.selectOptionToViewPrice,
                    maxQuantityExceeded:
                      productConfigurationLocalization.maxQuantityExceeded,
                    minQuantityRequired:
                      productConfigurationLocalization.minQuantityRequired,
                    required: productConfigurationLocalization.required,
                    stockAvailable:
                      productConfigurationLocalization.stockAvailable,
                  }}
                  configurableProductLinks={configurableProductLinks}
                  customerGroupId={customerGroupId}
                  currentLocale={currentLocale}
                  currentCurrency={selectedCurrency()}
                  isRFQEnabled={product.rfqEnable}
                />
              )}
              <CustomOptions
                options={customOptions}
                defaultValues={customOptionsValues}
                customOptionsLocalization={customOptionsLocalization}
              />
              {printingMethodLocations.length > 0 && (
                <PrintingMethods
                  ImageComponent={Image}
                  RFQEnabled={product.rfqEnable}
                  printingMethodLocations={printingMethodLocations}
                  localization={{
                    printingMethods:
                      productConfigurationLocalization.printingMethods,
                    printLocation:
                      productConfigurationLocalization.printLocation,
                    printingMethod:
                      productConfigurationLocalization.printingMethod,
                    upload: productConfigurationLocalization.upload,
                    price: productConfigurationLocalization.price,
                    removeImage: productConfigurationLocalization.removeImage,
                    selectPlaceholder:
                      localization.placeholders.selectPlaceholder,
                    allowedFiles: productConfigurationLocalization.allowedFiles,
                  }}
                  customerGroupId={customerGroupId}
                  currentLocale={currentLocale}
                  currentCurrency={selectedCurrency()}
                  printingMethod={selectedPrintingMethod}
                />
              )}
              <div className="bg-lightbg border-t px-4 py-7">
                <div className="flex justify-between mb-7 flex-wrap gap-x-2 gap-y-4">
                  {!qtyEnabledAttribute && (
                    <CartItemCounter
                      quantity={quantity}
                      onQuantityChange={(newQuantity) =>
                        setValue("qty", newQuantity)
                      }
                      containerClassName="flex relative ms-[25px]"
                      incrementButtonTitle={
                        productConfigurationLocalization.add
                      }
                      decrementButtonTitle={
                        productConfigurationLocalization.subtract
                      }
                      decrementButtonClassName="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                      incrementButtonClassName="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                      inputClassName="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8 rounded-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance:textfield]"
                    />
                  )}
                  <div className="flex flex-wrap gap-2.5">
                    {product.isPdEnable && !rfqEnable && (
                      <DesignItButton
                        localization={{
                          buttonTitle: localization.products.designItButton,
                        }}
                        cardTheme="default"
                        handleClick={(event) => {
                          handleSubmit(
                            "designIt",
                            handleDesignItSubmit
                          )(event as React.FormEvent<HTMLButtonElement>);
                        }}
                      />
                    )}
                    {!rfqEnable && (
                      <Button
                        title={
                          cartItemId
                            ? productConfigurationLocalization.updateCart
                            : productConfigurationLocalization.addToCart
                        }
                        className="btn-common btn-primary transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
                        loading={isAddToCartLoading}
                        onClick={(event) =>
                          handleSubmit(
                            "cart",
                            handleCartSubmit
                          )(event as React.FormEvent<HTMLButtonElement>)
                        }
                      >
                        <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
                        <span>
                          {cartItemId
                            ? productConfigurationLocalization.updateCart
                            : productConfigurationLocalization.addToCart}
                        </span>
                      </Button>
                    )}
                    {rfqEnable && (
                      <Button
                        title={productConfigurationLocalization.addToQuote}
                        className="btn-common btn-primary transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
                        loading={isAddToQuoteLoading}
                        onClick={(event) =>
                          handleSubmit(
                            "quote",
                            handleQuoteSubmit
                          )(event as React.FormEvent<HTMLButtonElement>)
                        }
                      >
                        <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
                        <span>
                          {productConfigurationLocalization.addToQuote}
                        </span>
                      </Button>
                    )}
                  </div>
                </div>
                {!qtyEnabledAttribute && (
                  <div className="flex gap-x-10">
                    <Button
                      title={productConfigurationLocalization.addToWishlist}
                      className="text-lightgray hover:text-primary group transition-all duration-300 ease-in"
                      spinnerTextColorClassName="*:!text-slate-900"
                      onClick={(event) =>
                        handleSubmit(
                          "wishlist",
                          handleWishListSubmit
                        )(event as React.FormEvent<HTMLButtonElement>)
                      }
                    >
                      {isWishlistSubmitting ? (
                        productConfigurationLocalization.addingToWishlist
                      ) : (
                        <>
                          <i className="fa-regular fa-heart me-1 text-base text-lightgray group-hover:text-primary transition-all duration-300 ease-in"></i>{" "}
                          {productConfigurationLocalization.addToWishlist}
                        </>
                      )}
                    </Button>
                  </div>
                )}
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
