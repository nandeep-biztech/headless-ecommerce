import { ProductAPI } from "headless-api-wrapper-types";

interface Props {
  tierPrices: ProductAPI.TierPrice[];
  className?: string;
  localization: {
    buy: string;
    for: string;
    eachAnd: string;
    savePercentage: string;
  };
}

const TierPrices = ({ tierPrices, className, localization }: Props) => (
  <ul className={`*:mb-1 mb-4 md:mb-7 ${className || ""}`}>
    {tierPrices.map((tierPrice, index) => (
      <li className="md:text-lg" key={index}>
        {localization.buy} {tierPrice.qty} {localization.for}{" "}
        <span className="font-semibold">{tierPrice.singleProductPrice}</span>{" "}
        {localization.eachAnd}{" "}
        <span className="font-medium">
          {localization.savePercentage.replace(
            "{{save}}",
            tierPrice.savePercentage.toString()
          )}
        </span>
      </li>
    ))}
  </ul>
);

export default TierPrices;
