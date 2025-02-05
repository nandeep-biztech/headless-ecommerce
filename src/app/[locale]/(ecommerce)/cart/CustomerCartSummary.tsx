"use client";
import { useEffect } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";

import { CartSummary, CartSummaryFieldType } from "headless-ui-components";
import { useAddress } from "@/hooks/useAddress";
import { useLocalization } from "@/contexts/LocalizationContext";

const CustomerCartSummary = () => {
  const { countries, fetchCountries, states, fetchStates } = useAddress();
  const { localization } = useLocalization();

  const handleFieldChange = async (
    field: CartSummaryFieldType,
    value: string
  ) => {
    switch (field) {
      case "countryId":
        await fetchStates(value);
        break;
      case "regionId":
        break;
      case "region":
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);

  return (
    <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
      <div className="bg-lightbg p-5 rounded-lg">
        <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
          {localization.general.summary}
        </h2>
        <Accordion.Root
          className="w-full"
          type="single"
          defaultValue="item-1"
          collapsible
        >
          <Accordion.Item
            value="item-1"
            className="border-b pb-5 mb-5 overflow-hidden"
          >
            <Accordion.Header>
              <Accordion.Trigger
                title={localization.cart.cartEstimatedShippingTax}
                className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
              >
                <h3>{localization.cart.cartEstimatedShippingTax}</h3>
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <p className="text-lightgray mb-4 pt-4">
                {localization.general.cartEstimatedShippingTaxDescription}
              </p>
              <CartSummary
                countries={countries}
                states={states.map((state) => ({
                  ...state,
                  id: state.id.toString(),
                }))}
                onFieldChange={handleFieldChange}
                localization={{
                  countryFieldLabel: localization.cart.countryLabel,
                  regionFieldLabel: localization.cart.regionLabel,
                  countryPlaceholder: localization.placeholders.country,
                  regionPlaceholder: localization.placeholders.region,
                  emptyDropdownPlaceholder:
                    localization.placeholders.emptyDropdown,
                }}
              />
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    </div>
  );
};

export default CustomerCartSummary;
