"use client";
import { updateAccountInformation, updateProfilePic } from "@/actions/customer";
import { AccountAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { AccountInformationFormData, AddProfileFormData } from "headless-ui-components/Account";
import { useCallback, useState } from "react";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { trimSpaces } from "@/utils/trimSpaces";
import { fetchClient } from "@/lib/fetchClient";
import { API_ROUTES } from "@/constants/apiRoutes";

export const useCustomer = () => {
  const [customerInfo, setCustomerInfo] =
    useState<AccountAPI.CustomerInfoResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProfileImageUploading, setIsProfileImageUploading] = useState(false);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { updateCustomerInfo } = useCustomerInfo();
  const isLoggedIn = !!customerInfo;

  const fetchCustomerInfo = useCallback(async () => {
    setIsLoading(true);
    try {
      const response: AccountAPI.CustomerInfoResponse | null = await fetchClient
        .endpoint(API_ROUTES.GET_CUSTOMER_INFO)
        .get();
      if (response?.status === "success" && response.data) {
        setCustomerInfo(response.data);
      } else if (response?.status === "success" && !response.data) {
        setCustomerInfo(null);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch customer info:", error);
      setIsLoading(false);
    }
  }, []);

  const handleCustomerInfoUpdate = async (data: AccountInformationFormData) => {
    clearAlert();
    try {
      const _ = (await import("lodash")).default;
      const dataToSubmit = trimSpaces(
        _.omit(data, [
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

  const handleProfileUpload = async (data: AddProfileFormData) => {
    setIsProfileImageUploading(true);
    try {
      const response = await updateProfilePic(data);
      if (response?.status === "success") {
        await updateCustomerInfo?.();
        showAlert(
          response.message || localization.messages.accountInformation.success,
          "success"
        );
        setIsProfileImageUploading(false);
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error updating customer profile:", error);
      showAlert(localization.general.error, "error");
      setIsProfileImageUploading(false);
    }
  };

  return {
    isLoading,
    isProfileImageUploading,
    isLoggedIn,
    customerInfo,
    setCustomerInfo,
    fetchCustomerInfo,
    handleCustomerInfoUpdate,
    alert,
    clearAlert,
    handleProfileUpload,
  };
};
