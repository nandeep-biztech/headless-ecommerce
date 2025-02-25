import {
  DisplayOrderTotalWithoutTax,
  TaxOptions,
} from "headless-ui-components/Utilities";
import React from "react";
interface Props {
  price: string | number;
  inclTaxPrice: string | number;
  className?: string;
  titleClassName?: string;
  priceClassName?: string;
  displayPrice: number;
  localization: {
    priceTitle: string;
    exclTaxPriceTitle: string;
    inclTaxPriceTitle: string;
  };
  displayType?: "yes_no" | "including_excluding_tax";
}
const TotalPrice = ({
  price,
  inclTaxPrice,
  className = "flex items-center justify-between",
  titleClassName = "font-medium lg:text-lg 4xl:text-xl",
  priceClassName = "text-lg lg:text-xl 4xl:text-2xl font-bold",
  displayPrice,
  localization,
  displayType = "including_excluding_tax",
}: Props) => {
  const showPriceExclTax =
    (displayType === "yes_no" &&
      displayPrice === DisplayOrderTotalWithoutTax.YES) ||
    (displayType === "including_excluding_tax" &&
      (displayPrice === TaxOptions.BOTH ||
        displayPrice === TaxOptions.EXCLUDING_TAX));

  const showPriceInclTax =
    displayType === "yes_no" ||
    (displayType === "including_excluding_tax" &&
      (displayPrice === TaxOptions.BOTH ||
        displayPrice === TaxOptions.INCLUDING_TAX));

  const getPriceTitle = (type: "excluding_tax" | "including_tax") => {
    if (
      (displayType === "yes_no" &&
        displayPrice === DisplayOrderTotalWithoutTax.YES) ||
      (displayType === "including_excluding_tax" &&
        displayPrice === TaxOptions.BOTH)
    ) {
      return type === "excluding_tax"
        ? localization.exclTaxPriceTitle
        : localization.inclTaxPriceTitle;
    }
    return localization.priceTitle;
  };
  return (
    <>
      {showPriceExclTax && (
        <div className={className}>
          <p className={titleClassName}>{getPriceTitle("excluding_tax")}</p>
          <p className={priceClassName}>{price}</p>
        </div>
      )}
      {showPriceInclTax && (
        <div className={className}>
          <p className={titleClassName}>{getPriceTitle("including_tax")}</p>
          <p className={priceClassName}>{inclTaxPrice}</p>
        </div>
      )}
    </>
  );
};

export default TotalPrice;
