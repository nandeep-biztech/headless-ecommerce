"use client";
import { getAccountInfo, updateAccountInformation } from "@/actions/customer";
import { AccountAPI } from "headless-api-wrapper-types";
import { AccountInformationFormData, useAlert } from "headless-ui-components";
import { useEffect, useState } from "react";
import omit from "lodash/omit";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { trimSpaces } from "@/utils/trimSpaces";

export const useCustomer = () => {
  const [customerInfo, setCustomerInfo] =
    useState<AccountAPI.CustomerInfoResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { updateCustomerInfo } = useCustomerInfo();
  const isLoggedIn = !!customerInfo;

  const fetchCustomerInfo = async () => {
    setIsLoading(true);
    try {
      const response = await getAccountInfo();
      if (response?.status === "success") {
        setCustomerInfo(response.data);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch customer info:", error);
      setIsLoading(false);
    }
  };

  const handleCustomerInfoUpdate = async (data: AccountInformationFormData) => {
    clearAlert();
    try {
      const dataToSubmit = trimSpaces(
        omit(data, [
          "confirmPassword",
          "showPassword",
          "changePassword",
          "changeEmail",
        ])
      );
      const response = await updateAccountInformation(dataToSubmit);
      if (response?.status === "success") {
        await updateCustomerInfo?.();
        showAlert(
          response.message || localization.messages.accountInformation.success,
          "success"
        );
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error updating account information:", error);
      showAlert(localization.general.error, "error");
    }
  };

  useEffect(() => {
    fetchCustomerInfo();
  }, []);

  return {
    isLoading,
    isLoggedIn,
    customerInfo,
    setCustomerInfo,
    fetchCustomerInfo,
    handleCustomerInfoUpdate,
    alert,
    clearAlert,
  };
};
