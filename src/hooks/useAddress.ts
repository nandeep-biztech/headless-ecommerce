import { API_ROUTES } from "@/constants/apiRoutes";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import { fetchClient } from "@/lib/fetchClient";
import { AccountAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useCallback, useState } from "react";

export const useAddress = () => {
  const { customerAddressSettings } = useSetting();
  const [selectedCountry, setSelectedCountry] = useState<string>(customerAddressSettings.country);
  const [countries, setCountries] = useState<AccountAPI.Country[] | []>([]);
  const [states, setStates] = useState<AccountAPI.Region[] | []>([]);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  const fetchCountries = useCallback(async () => {
    setCountries([]);
    try {
      const response: AccountAPI.CountryListResponse = await fetchClient
        .endpoint(API_ROUTES.GET_COUNTRIES)
        .get();

      if (response?.status === "success") {
        setCountries(response.data?.availableCountry ?? []);
      }
    } catch (error) {
      console.error("Error fetching countries:", error);
    }
  }, []);

  const fetchStates = useCallback(async () => {
    if (!selectedCountry || typeof selectedCountry === "undefined") return;
    setStates([]);
    try {
      const payload: Omit<AccountAPI.StateBasedOnCountryRequest, "storeId"> = {
        countryCode: selectedCountry,
      };
      const response: AccountAPI.StateBasedOnCountryResponse = await fetchClient
        .endpoint(API_ROUTES.GET_STATES)
        .get(payload);

      if (response?.status === "success") {
        setStates(response.data?.availableRegions ?? []);
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  }, [selectedCountry, customerAddressSettings]);

  const fetchStatesBasedOnCountry = async (countryCode: string) => {
    try {
      const payload: Omit<AccountAPI.StateBasedOnCountryRequest, "storeId"> = {
        countryCode: countryCode,
      };
      const response: AccountAPI.StateBasedOnCountryResponse = await fetchClient
        .endpoint(API_ROUTES.GET_STATES)
        .get(payload);

      if (response?.status === "success") {
        setStates(response.data?.availableRegions ?? []);
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  };

  return {
    fetchCountries,
    fetchStates,
    countries,
    states,
    alert,
    showAlert,
    clearAlert,
    setSelectedCountry,
    selectedCountry,
    fetchStatesBasedOnCountry,
    defaultCountry: customerAddressSettings.country
  };
};
