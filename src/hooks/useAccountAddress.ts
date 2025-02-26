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

export const useAccountAddress = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [customerAddress, setCustomerAddress] = useState<AccountAPI.Address[] | []>([]);
  const [pagination, setPagination] = useState<ProductAPI.Pagination | object>({});
  const [isLoading, setIsLoading] = useState(true);
  const { countries, fetchCountries, states, fetchStates } = useAddress();
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  useEffect(() => {
    fetchCustomerAddress(currentPage);
  }, []);

  const fetchCustomerAddress = async (pageNumber: number = 1) => {
    setIsLoading(true);
    try {
      const response: AccountAPI.GetAllAddressResponse | null = await fetchClient
        .endpoint(API_ROUTES.GET_ACCOUNT_ADDRESS)
        .get({ pageNumber: pageNumber });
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
      setCurrentPage(page);
      fetchCustomerAddress(page);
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
    try {
      const response = await saveAddress(data);
      console.log(response, "response Address GD");
      if (response?.status === 'success') {
        reset();
        showAlert(
          response.message || "",
          "success"
        );
        fetchCustomerAddress(currentPage);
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
  ) => {
    clearAlert();
    console.log('Testing GD')
    try {
      const response = await deleteAddress({addressId});
      console.log(response, "response GD")
      if (response?.status === 'success') {
        showAlert(
          response.message || "",
          "success"
        );
        fetchCustomerAddress(currentPage);
      } else {
        showAlert(
          response?.message || localization.general.error,
          "error"
        );
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  }
  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);
  const handleCountrySelection = async (
    value: string | number
  ) => {
    fetchStates(String(value));
  }

  return {
    countries,
    states,
    fetchStates,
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
    handlePageChange
  };
};
