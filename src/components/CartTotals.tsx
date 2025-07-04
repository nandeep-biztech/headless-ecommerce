"use client";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import { CartSummaryPrice, TaxSummary } from "headless-ui-components/Cart";

import {
  DisplayFullTaxSummary,
  DisplayOrderTotalWithoutTax,
  TaxOptions,
} from "headless-ui-components/Utilities";

interface Props {
  className?: string;
}

const CartTotals = ({
  className = "bg-white rounded-md my-8 md:my-12",
}: Props) => {
  const { localization } = useLocalization();
  const {
    cartDetails: { orderSummary },
  } = useCartDetails();

  const { cartTaxSettings } = useSetting();

  const generateShippingMessage = (text: string, title: string): string => {
    if (text) {
      const match = text.match(/\((.*?)\)/);
      return match ? `${title} (${match[1]})` : title;
    }
    return title;
  };
  return (
    orderSummary && (
      <div className={className}>
        <CartSummaryPrice
          className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0"
          titleClassName="flex-1 border-r"
          priceClassName="w-[175px] text-right break-all"
          price={orderSummary.subtotal}
          inclTaxPrice={orderSummary.subtotalInclTax}
          displayPrice={cartTaxSettings?.subtotal || TaxOptions.EXCLUDING_TAX}
          localization={{
            priceTitle: localization.cart.subtotal,
            exclTaxPriceTitle: localization.cart.subTotalExclTaxPriceTitle,
            inclTaxPriceTitle: localization.cart.subTotalInclTaxPriceTitle,
          }}
        />

        <CartSummaryPrice
          className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0"
          titleClassName="flex-1 border-r"
          priceClassName="w-[175px] text-right break-all"
          price={orderSummary.shippingAmount}
          inclTaxPrice={orderSummary.shippingInclTax}
          displayPrice={cartTaxSettings?.shipping || TaxOptions.EXCLUDING_TAX}
          localization={{
            priceTitle: localization.cart.shipping,
            exclTaxPriceTitle: generateShippingMessage(
              orderSummary.shippingTitle,
              localization.cart.shippingExclTaxPriceTitle
            ),

            inclTaxPriceTitle: generateShippingMessage(
              orderSummary.shippingTitle,
              localization.cart.shippingInclTaxPriceTitle
            ),
          }}
        />
        {orderSummary?.discount !== 0 && (
          <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
            <p className="flex-1 border-r">
              {orderSummary.couponTitle || localization.cart.discount}
            </p>
            <p className="w-[175px] text-right break-all">
              {orderSummary.discountAmount}
            </p>
          </div>
        )}
        <TaxSummary
          displayFullTaxSummary={
            cartTaxSettings?.fullSummary || DisplayFullTaxSummary.NO
          }
          taxDetails={orderSummary.taxDetails}
          taxTitle={localization.cart.tax}
          taxAmountClassName="w-[175px] text-right break-all"
          taxItemAmountClassName="w-[175px] text-right break-all"
        />
        <CartSummaryPrice
          className="flex *:font-bold text-lg *:p-2.5 *:border-b *:last:border-b-0"
          titleClassName="flex-1 border-r"
          priceClassName="w-[175px] text-right break-all"
          price={orderSummary.grandTotal}
          inclTaxPrice={orderSummary.grandTotalInclTax}
          displayPrice={
            cartTaxSettings?.grandtotal || DisplayOrderTotalWithoutTax.NO
          }
          localization={{
            priceTitle: localization.cart.orderTotal,
            exclTaxPriceTitle: localization.cart.orderTotalExclTaxPriceTitle,
            inclTaxPriceTitle: localization.cart.orderTotalInclTaxPriceTitle,
          }}
          displayType="yes_no"
        />
      </div>
    )
  );
};

export default CartTotals;
