"use client";

import { registerUser } from "@/actions/customer";
import { useLocalization } from "@/contexts/LocalizationContext";
import { RegisterFormData, useAlert } from "headless-ui-components";
import { omit } from "lodash";

export const useAuthenticate = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();

  const handleRegister = async (data: RegisterFormData, reset: () => void) => {
    clearAlert();
    try {
      const dataToSubmit = omit(data, ["confirmPassword", "showPassword"]);
      const response = await registerUser(dataToSubmit);
      if (response.status === "success") {
        reset();
        showAlert(
          response.message || localization.messages.register.success,
          "success"
        );
      } else {
        showAlert(response.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error registering user:", error);
      showAlert(localization.general.error, "error");
    }
  };

  const handleLogin = async () => {
    clearAlert();
  };

  return {
    handleRegister,
    handleLogin,
    alert,
  };
};
