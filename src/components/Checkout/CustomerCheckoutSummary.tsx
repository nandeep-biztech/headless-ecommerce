"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { TaxOptions } from "headless-ui-components/Utilities";
import { MiniCartItems } from "headless-ui-components/Cart";
import { DEFAULT_IMAGE_PATH } from "@/constants";
import Image from "next/image";
import CartTotals from "@/components/CartTotals";
import { Button } from "headless-ui-components/Utilities/Button";
import { useSetting } from "@/contexts/SettingContext";
import { useCartDetails } from "@/contexts/CartContext";
import Link from "next/link";
import { useLocalization } from "@/contexts/LocalizationContext";
import MiniCartSkeleton from "@/components/Cart/MiniCartSkeleton";
import CartSummarySkeleton from "@/components/Cart/CartSummarySkeleton";

interface Props {
  isCheckoutPageInitialized: boolean;
  handleProceedToCheckout: () => void;
  orderComment: string;
  setOrderComment: (comment: string) => void;
  isFetchingPaymentMethods: boolean;
}

const CustomerCheckoutSummary = ({
  isCheckoutPageInitialized,
  handleProceedToCheckout,
  orderComment,
  setOrderComment,
  isFetchingPaymentMethods,
}: Props) => {
  const { cartTaxSettings } = useSetting();
  const { storeURL, localization } = useLocalization();
  const {
    cartDetails,
    isLoading,
    shippingRates,
    isFetchingCartSummary,
    isFetchingShippingRates,
    isProceedToCheckout,
  } = useCartDetails();

  const canPlaceOrder =
    shippingRates.length > 0 &&
    !isLoading &&
    !isFetchingCartSummary &&
    !isFetchingShippingRates &&
    !isFetchingPaymentMethods;

  const itemsInCartLocalization = localization.checkout.itemsInCart.replace(
    "{items}",
    cartDetails.cartCount.toString()
  );

  return (
    <div className="md:col-start-2 md:col-end-3 md:row-start-1 xl:col-start-3">
      <div className="bg-lightbg p-5 rounded-lg">
        <h3 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
          {localization.general.summary}
        </h3>
        <Accordion.Root
          className="w-full border-b pb-5"
          type="single"
          defaultValue="item-1"
          collapsible
        >
          <Accordion.Item value="item-1">
            <Accordion.Header>
              <Accordion.Trigger
                title={itemsInCartLocalization}
                className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none border-b pb-5 data-[state=closed]:border-none data-[state=closed]:pb-0"
              >
                <span>{itemsInCartLocalization}</span>
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="max-h-[370px] overflow-y-auto scrollbar overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              {isLoading && (
                <MiniCartSkeleton className="flex-grow h-full overflow-y-auto pt-8 scrollbar *:mb-6" />
              )}
              {!isLoading && (
                <MiniCartItems
                  className="pt-8 *:mb-6"
                  itemContainerClassName="flex items-center last:mb-0"
                  cartDetails={cartDetails}
                  defaultImage={DEFAULT_IMAGE_PATH}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  displaySingleQtyPrice={false}
                  localization={{
                    exclTaxPriceTitle: localization.cart.exclTaxPriceTitle,
                    qty: localization.orderDetails.qty,
                    quantityRequired: localization.errors.general.required,
                    minQuantity: localization.errors.general.minNumber.replace(
                      "{min}",
                      "0"
                    ),
                    subtotal: localization.cart.subtotal,
                    edit: localization.cart.edit,
                  }}
                  storeURL={storeURL}
                  displayPrice={
                    cartTaxSettings?.price || TaxOptions.EXCLUDING_TAX
                  }
                />
              )}
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
        {(isFetchingCartSummary || !isCheckoutPageInitialized) && (
          <CartSummarySkeleton className="w-full mt-5" />
        )}
        {!isFetchingCartSummary && isCheckoutPageInitialized && (
          <CartTotals className="bg-white rounded-md mt-5" />
        )}
      </div>
      <div className="my-8">
        <label className="md:text-lg mb-1.5 block" htmlFor="order-comment">
          {localization.checkout.orderCommentLabel}
        </label>
        <textarea
          id="order-comment"
          name="order-comment"
          className="w-full h-28 rounded-lg border focus:border-primary outline-none px-4 py-2 resize-none"
          value={orderComment}
          onChange={(e) => setOrderComment(e.target.value)}
        />
      </div>
      <div className="w-full">
        <Button
          className="btn-common btn-primary w-full uppercase transition-all duration-300 ease-in flex justify-center items-center gap-x-1"
          loading={isProceedToCheckout}
          disabled={!canPlaceOrder}
          title={localization.checkout.placeOrder}
          onClick={handleProceedToCheckout}
        >
          <span className={`${isProceedToCheckout ? "opacity-0" : ""}`}>
            {localization.checkout.placeOrder}
          </span>
        </Button>
      </div>
    </div>
  );
};

export default CustomerCheckoutSummary;
