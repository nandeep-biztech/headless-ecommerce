import { CartItemCounter, SubmissionMode } from "headless-ui-components/Cart";
import { Button } from "headless-ui-components/Utilities/Button";
import { Dispatch, SetStateAction } from "react";

interface ProductDetailActionsProps {
  quantityEnabledAttribute?: string;
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  handleButtonClick: (
    event:
      | React.MouseEvent<HTMLButtonElement>
      | React.FormEvent<HTMLButtonElement>,
    action: SubmissionMode
  ) => void;
  isEnableFormBased: boolean;
  setValidateCartQuantity: Dispatch<SetStateAction<boolean>>;
  isUpdateCartItem: boolean;
  isUpdateQuoteItem: boolean;
  isUpdateWishlistItem: boolean;
  isAddToCartLoading: boolean;
  isAddToWishlistEnabled: boolean;
  isWishlistSubmitting: boolean;
  isAddToQuoteLoading: boolean;
  isRFQEnabled: boolean;
  isPdEnable: boolean;
  validateCartQuantity: boolean;
  isCanvasResizingOptionEnabled: boolean;
  productConfigurationLocalization: {
    add: string;
    subtract: string;
    updateCart: string;
    addToCart: string;
    addToQuote: string;
    updateWishlist: string;
    addToWishlist: string;
    updatingToWishlist: string;
    addingToWishlist: string;
    required: string;
    minNumber: string;
    designItButton: string;
    updateQuote: string;
    personalizeItButton: string;
  };
}

const ProductDetailActions = ({
  quantityEnabledAttribute,
  quantity,
  onQuantityChange,
  handleButtonClick,
  setValidateCartQuantity,
  isEnableFormBased,
  isUpdateCartItem,
  isUpdateQuoteItem,
  isUpdateWishlistItem,
  isAddToCartLoading,
  isAddToWishlistEnabled,
  isWishlistSubmitting,
  isAddToQuoteLoading,
  isRFQEnabled,
  isPdEnable,
  validateCartQuantity,
  isCanvasResizingOptionEnabled,
  productConfigurationLocalization,
}: ProductDetailActionsProps) => {
  return (
    <div className="bg-lightbg border-t px-4 py-7">
      <div className="flex justify-between mb-7 flex-wrap gap-x-2 gap-y-4">
        {!quantityEnabledAttribute && (
          <CartItemCounter
            className=""
            quantity={quantity}
            onQuantityChange={onQuantityChange}
            containerClassName="inline-flex relative ms-[25px] me-[25px]"
            incrementButtonTitle={productConfigurationLocalization.add}
            decrementButtonTitle={productConfigurationLocalization.subtract}
            decrementButtonClassName="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
            incrementButtonClassName="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
            inputClassName="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8 rounded-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance:textfield]"
            localization={{
              required: productConfigurationLocalization.required,
              invalidQuantity:
                productConfigurationLocalization.minNumber.replace(
                  "{min}",
                  "0"
                ),
            }}
            validateCartQuantity={validateCartQuantity}
          />
        )}
        <div className="flex flex-wrap gap-2.5">
          {/* {isPdEnable && (
            <DesignItButton
              localization={{
                buttonTitle: productConfigurationLocalization.designItButton,
              }}
              cardTheme="default"
              handleClick={(event) => handleButtonClick(event, "designIt")}
            />
          )} */}
          {!isRFQEnabled && !isCanvasResizingOptionEnabled && (
            <Button
              title={
                isUpdateCartItem
                  ? productConfigurationLocalization.updateCart
                  : productConfigurationLocalization.addToCart
              }
              className="btn-common btn-primary h-11 transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
              loading={isAddToCartLoading}
              onClick={(event) => {
                if (quantity === 0) {
                  setValidateCartQuantity(true);
                }
                handleButtonClick(
                  event as React.FormEvent<HTMLButtonElement>,
                  "cart"
                );
              }}
            >
              <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
              <span>
                {isUpdateCartItem
                  ? productConfigurationLocalization.updateCart
                  : productConfigurationLocalization.addToCart}
              </span>
            </Button>
          )}
          {isRFQEnabled && (
            <Button
              title={
                isUpdateQuoteItem
                  ? productConfigurationLocalization.updateQuote
                  : productConfigurationLocalization.addToQuote
              }
              className="btn-common btn-primary transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
              loading={isAddToQuoteLoading}
              onClick={(event) =>
                handleButtonClick(
                  event as React.FormEvent<HTMLButtonElement>,
                  "quote"
                )
              }
            >
              <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
              <span>
                {isUpdateQuoteItem
                  ? productConfigurationLocalization.updateQuote
                  : productConfigurationLocalization.addToQuote}
              </span>
            </Button>
          )}
          {isEnableFormBased && (
            <Button
              title={productConfigurationLocalization.personalizeItButton}
              className="btn-common btn-primary h-11 transition-all duration-300 ease-in uppercase min-w-36  md:min-w-52 flex justify-center items-center gap-x-1"
              loading={isAddToCartLoading}
              onClick={(event) => {
                if (quantity === 0) {
                  setValidateCartQuantity(true);
                }
                handleButtonClick(
                  event as React.FormEvent<HTMLButtonElement>,
                  "formBased"
                );
              }}
            >
              <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
              <span>
                {productConfigurationLocalization.personalizeItButton}
              </span>
            </Button>
          )}
        </div>
      </div>
      {isAddToWishlistEnabled && (
        <div className="flex gap-x-10">
          <Button
            title={
              isUpdateWishlistItem
                ? productConfigurationLocalization.updateWishlist
                : productConfigurationLocalization.addToWishlist
            }
            className="text-lightgray hover:text-primary group transition-all duration-300 ease-in"
            spinnerTextColorClassName="*:!text-slate-900"
            onClick={(event) =>
              handleButtonClick(
                event as React.FormEvent<HTMLButtonElement>,
                "wishlist"
              )
            }
          >
            {isWishlistSubmitting ? (
              isUpdateWishlistItem ? (
                productConfigurationLocalization.updatingToWishlist
              ) : (
                productConfigurationLocalization.addingToWishlist
              )
            ) : (
              <>
                <i
                  className={`fa${
                    isUpdateWishlistItem ? "s" : "-regular"
                  } fa-heart me-1 text-base text-lightgray group-hover:text-primary transition-all duration-300 ease-in`}
                ></i>{" "}
                {isUpdateWishlistItem
                  ? productConfigurationLocalization.updateWishlist
                  : productConfigurationLocalization.addToWishlist}
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProductDetailActions;
