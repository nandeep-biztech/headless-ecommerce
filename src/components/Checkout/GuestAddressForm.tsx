import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
} from "@/components/Address/addressLocalization";
import {
  AddAddressFormData,
  AddNewAddressForm,
} from "headless-ui-components/Account";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useEffect, useRef } from "react";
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

  const {
    setSelectedCountry,
    selectedCountry,
    states,
    fetchStates,
    defaultCountry,
  } = useAddress();
  const debouncedPostcodeUpdateRef = useRef<{ (value: string): void; cancel(): void } | null>(null); // Ref for the debounced function
  const debouncedRegionUpdateRef = useRef<{ (value: string | number): void; cancel(): void } | null>(null); // Ref for the debounced function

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
    if (sameAsShipping && formType === "shipping")
      setBillingAddressState(address);
    if (formType === "shipping") setShippingAddressState(address);
    else setBillingAddressState(address);
  };

  const debouncedPostcodeUpdate = async (value: string) => {
    // Initialize debounced function if not already created
    if (!debouncedPostcodeUpdateRef.current) {
      const _ = (await import("lodash")).default;
      debouncedPostcodeUpdateRef.current = _.debounce((value) => {
        setAddressState({ postcode: value });
      }, 500);
    }

    debouncedPostcodeUpdateRef.current(value);
  };

  const debouncedRegionUpdate = async (value: string | number) => {
    // Initialize debounced function if not already created
    if (!debouncedRegionUpdateRef.current) {
      const _ = (await import("lodash")).default;
      debouncedRegionUpdateRef.current = _.debounce(
        (value: string | number) => {
          setAddressState({ regionId: String(value) });
        },
        500
      );
    }

    debouncedRegionUpdateRef.current(value);
  };

  const handleFieldChange = async (
    field: string,
    formData: AddAddressFormData
  ) => {
    if (field === "postcode") {
      await debouncedPostcodeUpdate(formData.postcode);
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
      if (shippingAddress.countryId === "") {
        setBillingAddressState(defaultShippingAddress);
      } else {
        setBillingAddressState(shippingAddress);
      }
    }
  }, [sameAsShipping]);

  useEffect(() => {
    return () => {
      // Cancel any pending debounced calls
      if (debouncedPostcodeUpdateRef.current) {
        debouncedPostcodeUpdateRef.current.cancel();
      }
      if (debouncedRegionUpdateRef.current) {
        debouncedRegionUpdateRef.current.cancel();
      }
    };
  }, []);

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
