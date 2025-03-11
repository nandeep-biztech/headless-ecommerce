import { getShippingOrigin } from "@/actions/settings";
import { API_ROUTES } from "@/constants/apiRoutes";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import { AccountAPI, SettingsAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useCallback, useState } from "react";

export const useAddress = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [countries, setCountries] = useState<AccountAPI.Country[] | []>([]);
  const [states, setStates] = useState<AccountAPI.Region[] | []>([]);
  const [shippingOrigin, setShippingOrigin] =
    useState<SettingsAPI.ShippingOrigin>({ country: "" });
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
    if (!selectedCountry) return;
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
  }, [selectedCountry]);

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

  const fetchShippingSettings = useCallback(async () => {
    try {
      const response = await getShippingOrigin();
      setShippingOrigin(response);
    } catch (error) {
      console.error("Error fetching shipping settings:", error);
    }
  }, []);

  return {
    fetchCountries,
    fetchStates,
    countries,
    states,
    alert,
    showAlert,
    clearAlert,
    shippingOrigin,
    fetchShippingSettings,
    setSelectedCountry,
    selectedCountry,
    fetchStatesBasedOnCountry
  };
};
