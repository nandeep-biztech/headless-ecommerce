import { getCountires, getStates } from "@/actions/address";
import { useLocalization } from "@/contexts/LocalizationContext";
import { AccountAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components";
import { useCallback, useState } from "react";

export const useAddress = () => {
  const [countries, setCountries] = useState<AccountAPI.Country[] | []>([]);
  const [states, setStates] = useState<AccountAPI.Region[] | []>([]);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  const fetchCountries = useCallback(async () => {
    setCountries([]);
    try {
      const response = await getCountires();
      if (response?.status === "success") {
        setCountries(response.data?.availableCountry ?? []);
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error fetching countries:", error);
    }
  }, []);

  const fetchStates = async (countryId: string) => {
    setStates([]);
    try {
      const response = await getStates(countryId);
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
    clearAlert,
  };
};
