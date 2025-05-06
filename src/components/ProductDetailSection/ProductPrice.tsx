import { TaxOptions } from "@/constants";

interface ProductPriceProps {
  finalPriceInclTax?: string | number;
  finalPrice?: string | number;
  basePriceInclTax?: string | number;
  basePrice?: string | number;
  exclTaxPriceTitle?: string;
  displayPrice: number;
  inclTaxPriceClassName?: string;
  className?: string;
}

const ProductPrice = ({
  basePriceInclTax,
  basePrice,
  finalPriceInclTax,
  finalPrice,
  exclTaxPriceTitle = "Excl. Tax",
  displayPrice,
  className,
}: ProductPriceProps) => {
  const showPriceInclTax =
    displayPrice === TaxOptions.INCLUDING_TAX ||
    displayPrice === TaxOptions.BOTH;
  const hasDiscount = finalPrice && finalPrice !== basePrice;

  return (
    <div className={`mt-4 mb-4 md:mb-7 ${className || ""}`}>
      {hasDiscount ? (
        <>
          {displayPrice === TaxOptions.BOTH && (
            <p className="text-base lg:text-lg xl:text-xl mb-2">
              <span className="text-lightgray me-1">{exclTaxPriceTitle}:</span>
              <span>{finalPrice}</span>
            </p>
          )}
          <p className="flex items-center">
            <span className="text-base lg:text-lg xl:text-xl text-lightgray me-2 line-through">
              {showPriceInclTax ? basePriceInclTax : basePrice}
            </span>
            <span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
              {showPriceInclTax ? finalPriceInclTax : finalPrice}
            </span>
          </p>
        </>
      ) : (
        <>
          {displayPrice === TaxOptions.BOTH && (
            <p className="text-base lg:text-lg xl:text-xl mb-2">
              <span className="text-lightgray me-1">{exclTaxPriceTitle}:</span>
              <span>{finalPrice}</span>
            </p>
          )}
          <p className="flex items-center">
            <span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
              {showPriceInclTax ? basePriceInclTax : basePrice}
            </span>
          </p>
        </>
      )}
    </div>
  );
};

export default ProductPrice;
