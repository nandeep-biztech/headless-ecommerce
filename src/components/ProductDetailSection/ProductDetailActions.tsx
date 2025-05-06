import { useLocalization } from "@/contexts/LocalizationContext";
import { CartItemCounter } from "headless-ui-components/Cart";
import { DesignItButton } from "headless-ui-components/DesignItButton";
import { Button } from "headless-ui-components/Utilities/Button";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { UseFormReturn } from "react-hook-form";
import { CartWishListFormData } from "../CartForm";
import { CartAPI, ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useCallback, useState } from "react";
import { useDesignerTool } from "@/hooks/useDesignerTool";

interface ProductDetailActionsProps {
  quantityEnabledAttribute?: string;
  baseProduct: ProductAPI.ProductDetailsResult;
  currentProductDetails: ProductAPI.ProductDetailsResult;
  form: {
    methods: UseFormReturn<{
      qty: number;
      attributes: Record<string, { value: string; label: string }>;
      options: Record<string, { value: string | string[]; label: string }>;
      printingMethod: never[];
    }>;
    handleSubmit: (
      mode: "cart" | "wishlist" | "designIt",
      submitHandler: (data: CartWishListFormData, reset: () => void) => void
    ) => (event: React.FormEvent<HTMLButtonElement>) => void;
  };
  handleAddToWishlist: (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isFromDetail?: boolean,
    reset?: () => void
  ) => Promise<boolean>;
  handleAddToCart: (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void
  ) => Promise<boolean>;
  handleUpdateCartItem: (
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">,
    reset: () => void
  ) => Promise<void>;
  isAddToCartLoading: boolean;
  prepareAddToCartPayload: (
    cartFormData: CartWishListFormData,
    configurableProduct: { sku: string; id: string },
    qtyEnabledAttribute?: string
  ) => Omit<CartAPI.AddToCartRequest, "cartId">;
  cartItemId?: string;
  isUpdateCartItem: boolean;
}

const ProductDetailActions = ({
  quantityEnabledAttribute,
  baseProduct,
  currentProductDetails,
  form,
  handleAddToWishlist,
  handleAddToCart,
  handleUpdateCartItem,
  prepareAddToCartPayload,
  isAddToCartLoading,
  cartItemId,
  isUpdateCartItem,
}: ProductDetailActionsProps) => {
  const { localization } = useLocalization();
  const productConfigurationLocalization =
    productDetailLocalization(localization);
  const { isAddToWishlistEnabled } = useProductDetail();
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool();

  const handleDesignItClick = useCallback(
    (data: CartWishListFormData, reset: () => void) => {
      if (currentProductDetails) {
        const requiredDesignerData = {
          productDetails: {
            id: currentProductDetails.id.toString(),
            designLink: currentProductDetails.designLink,
            configurableProductLinks: baseProduct.configurableProductLinks,
            customOptions: baseProduct.options ?? [],
          },
          formData: data,
          configurableProduct: {
            ...baseProduct,
            id: baseProduct.id.toString(),
          },
          qtyEnabledAttribute: Boolean(quantityEnabledAttribute),
        };
        const { designerLink, designerToolData } =
          setUpDesignerData(requiredDesignerData);
        redirectToDesignerTool(designerLink, designerToolData);
      }
      reset();
      return;
    },
    [
      currentProductDetails,
      baseProduct,
      quantityEnabledAttribute,
      redirectToDesignerTool,
      setUpDesignerData,
    ]
  );

  const handleCartSubmit = useCallback(
    async (data: CartWishListFormData, reset: () => void) => {
      if (cartItemId != "" && isUpdateCartItem) {
        await handleUpdateCartItem(
          {
            items: [
              {
                sku: baseProduct.sku,
                itemId: Number(cartItemId),
                qty: data.qty,
                productId: baseProduct.id.toString(),
                attributes: data.attributes,
              },
            ],
            options: data.options,
          },
          reset
        );
      } else {
        await handleAddToCart(
          prepareAddToCartPayload(
            data,
            { sku: baseProduct.sku, id: baseProduct.id.toString() },
            quantityEnabledAttribute
          ),
          reset
        );
      }
    },
    [
      baseProduct,
      handleAddToCart,
      quantityEnabledAttribute,
      prepareAddToCartPayload,
      handleUpdateCartItem,
      cartItemId,
      isUpdateCartItem,
    ]
  );

  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);
  const handleWishListSubmit = async (
    data: CartWishListFormData,
    reset: () => void
  ) => {
    setIsWishlistSubmitting(true);
    await handleAddToWishlist(
      {
        sku: baseProduct.sku,
        ...data,
      },
      true,
      reset
    );
    setIsWishlistSubmitting(false);
  };

  return (
    <div className="bg-lightbg border-t px-4 py-7">
      <div className="flex justify-between mb-7 flex-wrap gap-x-2 gap-y-4">
        {!quantityEnabledAttribute && (
          <CartItemCounter
            quantity={form.methods.watch("qty")}
            onQuantityChange={(newQuantity) =>
              form.methods.setValue("qty", newQuantity)
            }
            containerClassName="flex relative ms-[25px]"
            incrementButtonTitle={productConfigurationLocalization.add}
            decrementButtonTitle={productConfigurationLocalization.subtract}
            decrementButtonClassName="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
            incrementButtonClassName="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
            inputClassName="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8 rounded-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance:textfield]"
          />
        )}
        <div className="flex flex-wrap gap-2.5">
          {baseProduct.isPdEnable && (
            <DesignItButton
              localization={{
                buttonTitle: localization.products.designItButton,
              }}
              cardTheme="default"
              handleClick={(event) => {
                form.handleSubmit(
                  "designIt",
                  handleDesignItClick
                )(event as React.FormEvent<HTMLButtonElement>);
              }}
            />
          )}
          <Button
            title={
              isUpdateCartItem
                ? productConfigurationLocalization.updateCart
                : productConfigurationLocalization.addToCart
            }
            className="btn-common btn-primary transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
            loading={isAddToCartLoading}
            onClick={(event) =>
              form.handleSubmit(
                "cart",
                handleCartSubmit
              )(event as React.FormEvent<HTMLButtonElement>)
            }
          >
            <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
            <span>
              {isUpdateCartItem
                ? productConfigurationLocalization.updateCart
                : productConfigurationLocalization.addToCart}
            </span>
          </Button>
        </div>
      </div>
      {isAddToWishlistEnabled(baseProduct, quantityEnabledAttribute) && (
        <div className="flex gap-x-10">
          <Button
            title={productConfigurationLocalization.addToWishlist}
            className="text-lightgray hover:text-primary group transition-all duration-300 ease-in"
            spinnerTextColorClassName="*:!text-slate-900"
            onClick={(event) =>
              form.handleSubmit(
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
  );
};

export default ProductDetailActions;
