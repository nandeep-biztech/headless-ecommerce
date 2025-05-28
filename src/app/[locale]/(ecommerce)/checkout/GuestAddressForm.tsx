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
import { useCallback, useEffect } from "react";
import { AccountAPI } from "headless-api-wrapper-types";
import { emptyAddress } from "@/hooks/useCart";
import { useAddress } from "@/hooks/useAddress";
import { ShippingAddressSkeleton } from "./CheckoutPageSkeleton";

interface Props {
  sameAsShipping: boolean;
  formType: "shipping" | "billing";
  countries: [] | AccountAPI.Country[];
  triggerValidationRef: React.RefObject<() => Promise<boolean>>;
}

const GuestAddressForm = ({
  sameAsShipping,
  formType,
  countries,
  triggerValidationRef,
}: Props) => {
  const { localization } = useLocalization();
  const {
    defaultFormValues,
    billingAddress,
    shippingAddress,
    setShippingAddressState,
    setBillingAddressState,
  } = useCartDetails();

  const { setSelectedCountry, selectedCountry, states, fetchStates, defaultCountry } =
    useAddress();

  useEffect(() => {
    if (
      shippingAddress.countryId &&
      selectedCountry !== shippingAddress.countryId
    )
      setSelectedCountry(shippingAddress.countryId);
  }, [shippingAddress.countryId]);

  useEffect(() => {
    (async () => {
      await fetchStates();
    })();
  }, [fetchStates, selectedCountry, shippingAddress.countryId]);

  const handleCountrySelection = async (value: string | number) => {
    setSelectedCountry(String(value));
    setAddressState({ countryId: String(value) });
  };

  const setAddressState = (address: Partial<AccountAPI.Address>) => {
    if(sameAsShipping && formType === "shipping") setBillingAddressState(address);
    if (formType === "shipping") setShippingAddressState(address);
    else setBillingAddressState(address);
  };

  const debouncedPostcodeUpdate = useCallback(
    debounce((value) => {
      setAddressState({ postcode: value });
    }, 500),
    []
  );

  const debouncedRegionUpdate = useCallback(
    debounce((value: string | number) => {
      setAddressState({ regionId: String(value) });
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
    if (field !== "countryId" && field !== "regionId" && field !== "postcode") {
      const updatedFormData = {
        ...formData,
        street: Array.isArray(formData.street)
          ? formData.street.filter((s): s is string => s !== undefined)
          : [formData.street],
      };
      setAddressState(updatedFormData);
    }
  };

  const defaultShippingAddress = Object.fromEntries(
    Object.entries(defaultFormValues || {}).filter(
      ([key]) => key !== "shippingMethodCode" && key !== "shippingCarrierCode"
    )
  ) as AccountAPI.Address;

  const defaultAddress =
    formType === "shipping"
      ? (defaultShippingAddress as AccountAPI.Address)
      : (billingAddress as AccountAPI.Address);

  useEffect(() => {
    if (!sameAsShipping && formType === "billing") {
      setBillingAddressState(emptyAddress);
      setTimeout(() => {
        setBillingAddressState({ countryId: shippingAddress.countryId });
      }, 0);
    } else {
      if(shippingAddress.countryId === ""){
        setBillingAddressState(defaultShippingAddress);
      }else {
        setBillingAddressState(shippingAddress);
      }
      
    }
  }, [sameAsShipping]);

  return Object.keys(defaultAddress).length === 0 ||
    !defaultAddress?.countryId ? (
    <ShippingAddressSkeleton />
  ) : (
    <AddNewAddressForm
      className="py-4"
      formFieldContainerClassName="grid grid-cols-1 gap-7"
      displayDefaultBillingCheckbox={false}
      displayDefaultShippingCheckbox={false}
      addressDetails={defaultAddress}
      countries={countries}
      states={states}
      defaultCountry={defaultCountry}
      localization={addNewAddressFormLocalization(localization)}
      errorLocalization={addNewAddressErrorLocalization(localization)}
      onCountrySelection={handleCountrySelection}
      onStateSelection={debouncedRegionUpdate}
      onFieldChange={handleFieldChange}
      triggerValidationRef={triggerValidationRef}
    />
  );
};

export default GuestAddressForm;
