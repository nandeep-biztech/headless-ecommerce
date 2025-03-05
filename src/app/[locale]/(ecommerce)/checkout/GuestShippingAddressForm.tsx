import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
} from "@/app/[locale]/(ecommerce)/customer/account/(my-account)/address/addressLocalization";

import {
  AddAddressFormData,
  AddNewAddressForm,
} from "headless-ui-components/Account";

import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import debounce from "lodash/debounce";
import { useCallback } from "react";
import { AccountAPI } from "headless-api-wrapper-types";

interface Props {
  countries: [] | AccountAPI.Country[];
  states: [] | AccountAPI.Region[];
  handleCountrySelection: (value: string | number) => Promise<void>;
}

const GuestShippingAddressForm = ({
  countries,
  states,
  handleCountrySelection,
}: Props) => {
  const { localization } = useLocalization();
  const { defaultFormValues, setShippingAddressState } = useCartDetails();

  const debouncedPostcodeUpdate = useCallback(
    debounce((value) => {
      setShippingAddressState({ postcode: value });
    }, 500),
    []
  );

  const debouncedRegionUpdate = useCallback(
    debounce((value: string | number) => {
      setShippingAddressState({ region: String(value) });
    }, 500),
    []
  );

  const handleFieldChange = async (
    field: string,
    formData: AddAddressFormData
  ) => {
    if (field === "postcode") {
      debouncedPostcodeUpdate(formData.postcode);
    }
    if (field !== "countryId" && field !== "region" && field !== "postcode")
      setShippingAddressState({ ...formData });
  };

  const defaultShippingAddress = Object.fromEntries(
    Object.entries(defaultFormValues || {}).filter(
      ([key]) => key !== "shippingMethodCode" && key !== "shippingCarrierCode"
    )
  ) as AccountAPI.Address;

  return (
    Object.keys(defaultShippingAddress).length != 0 &&
    defaultShippingAddress.countryId !== "" && (
      <AddNewAddressForm
        className="py-4"
        formFieldContainerClassName="grid grid-cols-1 gap-7"
        displayDefaultBillingCheckbox={false}
        displayDefaultShippingCheckbox={false}
        addressDetails={defaultShippingAddress as AccountAPI.Address}
        countries={countries}
        states={states}
        localization={addNewAddressFormLocalization(localization)}
        errorLocalization={addNewAddressErrorLocalization(localization)}
        onCountrySelection={handleCountrySelection}
        onStateSelection={debouncedRegionUpdate}
        onFieldChange={handleFieldChange}
      />
    )
  );
};

export default GuestShippingAddressForm;
