"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { deleteAddress, saveAddress } from "@/actions/address";
import { useCallback, useEffect, useState } from "react";
import { AccountAPI, ProductAPI } from "headless-api-wrapper-types";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { useAddress } from "./useAddress";
import { AddAddressFormData } from "headless-ui-components/Account";
import { useScrollTop } from "./useScrollTop";

interface Props {
  isDefault: number;
  limit?: number
}

export const useAccountAddress = ({isDefault = 0, limit = 10} : Props) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [customerAddress, setCustomerAddress] = useState<AccountAPI.Address[] | []>([]);
  const [pagination, setPagination] = useState<ProductAPI.Pagination | object>({});
  const [isLoading, setIsLoading] = useState(true);
  const { defaultCountry, countries, fetchCountries, states, fetchStatesBasedOnCountry } = useAddress();
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { handleScrollToTop } = useScrollTop();

  // useEffect(() => {
  //   fetchCustomerAddress(currentPage);
  // }, []);

  const fetchCustomerAddress = async (pageNumber: number = 1, isDefault: number = 0, isCheckoutPage: boolean = false) => {
    setIsLoading(true);
    try {
      const response: AccountAPI.GetAllAddressResponse | null = await fetchClient
        .endpoint(API_ROUTES.GET_ACCOUNT_ADDRESS)
        .get({ pageNumber: pageNumber, isDefault, limit, isCheckoutPage});
      if (response?.status === "success" && response.data) {
        setCustomerAddress(response.data.addresses);
        setPagination(response.data.pagination);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch customer address:", error);
      setIsLoading(false);
    }
  };

  const handlePageChange = useCallback(
    (page: number) => {
      handleScrollToTop("accountTop");
      setCurrentPage(page);
      fetchCustomerAddress(page, isDefault);
    },
    []
  );

  const handleAddAddressFormSubmit = async (
    data: AddAddressFormData,
    reset: () => void
  ): Promise<boolean> => {
    clearAlert();
    if (data.id === '') {
      delete data.id;
    }
    // Ensure street is an array of strings without undefined values
    // data.street = data.street.filter((s): s is string => s !== undefined) as string[];
    data.street = Array.isArray(data.street) && data.street.length >= 2 
    ? [data.street[0] || "", data.street[1] || ""] 
    : ["", ""];
    try {
      const response = await saveAddress(data);
      if (response?.status === 'success') {
        reset();
        showAlert(
          response.message || "",
          "success"
        );
        fetchCustomerAddress(currentPage, isDefault);
        return true;
      } else {
        showAlert(
          response?.message || localization.general.error,
          "error"
        );
        return false;
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      return false;
    }
  };

  const handleDeleteAddress = async (
    addressId: number
  ): Promise<AccountAPI.DeleteCustomerAddressResponse> => {
    clearAlert();
    try {
      const response = await deleteAddress({ addressId });
      if (response?.status === "success") {
        showAlert(response.message || "", "success");
        fetchCustomerAddress(currentPage, isDefault);
        return response;
      } else {
        showAlert(response?.message || localization.general.error, "error");
        return {
          status: "failure",
          data: null,
          message: response?.message || localization.general.error,
        };
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      return {
        status: "failure",
        data: null,
        message: (error as Error).message || localization.general.error,
      };
    }
  };
  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);
  const handleCountrySelection = async (
    value: string | number
  ) => {
    fetchStatesBasedOnCountry(String(value));
  }

  return {
    countries,
    states,
    fetchStatesBasedOnCountry,
    fetchCountries,
    handleCountrySelection,
    currentPage,
    pagination,
    setCurrentPage,
    customerAddress,
    isLoading,
    fetchCustomerAddress,
    handleAddAddressFormSubmit,
    handleDeleteAddress,
    alert,
    clearAlert,
    handlePageChange,
    defaultCountry,
  };
};
