import { CartAPI } from "headless-api-wrapper-types";
import { DisplayFullTaxSummary } from "headless-ui-components/Utilities";
import React, { useState } from "react";

interface Props {
  displayFullTaxSummary: number;
  taxDetails: CartAPI.TaxDetails;
  taxTitle: string;
  className?: string;
  expandedClassName?: string;
  titleClassName?: string;
  expandedTitleClassName?: string;
  taxAmountClassName?: string;
  taxDetailsContainerClassName?: string;
  taxItemClassName?: string;
  taxItemTitleClassName?: string;
  taxItemAmountClassName?: string;
}

const TaxSummary = ({
  displayFullTaxSummary,
  taxDetails,
  taxTitle,
  className = "flex justify-between items-center *:text-lightgray *:lg:text-lg *:leading-8 *:p-2.5",
  expandedClassName = "border-b",
  titleClassName = "flex-1",
  expandedTitleClassName = "border-r",
  taxAmountClassName = "w-28 text-right break-all",
  taxDetailsContainerClassName = "*:p-2.5",
  taxItemClassName = "flex w-full *:text-gray-600 *:lg:text-lg *:leading-8 last:border-b",
  taxItemTitleClassName = "flex-1",
  taxItemAmountClassName = "w-28 text-right break-all",
}: Props) => {
  const [isTaxExpanded, setIsTaxExpanded] = useState(false);
  const hasTaxBreakdown =
    displayFullTaxSummary === DisplayFullTaxSummary.YES &&
    taxDetails?.tax &&
    taxDetails.tax.length > 0;
  return (
    <>
      <div
        className={`${className} ${
          hasTaxBreakdown ? " cursor-pointer" : " "
        }  ${!isTaxExpanded ? ` ${expandedClassName}` : " "}`}
        onClick={() => {
          if (hasTaxBreakdown) setIsTaxExpanded(!isTaxExpanded);
        }}
      >
        <p
          className={`${titleClassName} ${
            !isTaxExpanded ? ` ${expandedTitleClassName}` : " "
          }`}
        >
          {taxDetails?.title || taxTitle}
        </p>
        <p className={taxAmountClassName}>
          {taxDetails?.value}
          {hasTaxBreakdown && (
            <span className="ml-2 text-sm">
              {isTaxExpanded ? (
                <i className="fa fa-chevron-up" />
              ) : (
                <i className="fa fa-chevron-down" />
              )}
            </span>
          )}
        </p>
      </div>
      {isTaxExpanded && hasTaxBreakdown && (
        <div className={taxDetailsContainerClassName}>
          {taxDetails.tax.map((taxItem, index) => (
            <div className={taxItemClassName} key={index}>
              <p className={taxItemTitleClassName}>
                {taxItem.title} ({taxItem.percent}%)
              </p>
              <p className={taxItemAmountClassName}>{taxItem.taxAmount}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default TaxSummary;
