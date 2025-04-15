import { useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertType, useAlert } from "headless-ui-components/Utilities/Alert";
import Cookies from "js-cookie";
import { useSetting } from "@/contexts/SettingContext";

export const useProductDetail = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currencySettings } = useSetting();

  const handleAlertFromQuery = useCallback(() => {
    const alertType = searchParams.get("alert_type");
    const alertMessage = searchParams.get("alert_message");

    // Remove query parameters from the URL after processing
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("alert_type");
    newSearchParams.delete("alert_message");
    router.replace(`?${newSearchParams.toString()}`);

    if (alertType && alertMessage) {
      showAlert(decodeURIComponent(alertMessage), alertType as AlertType);
    }
  }, [searchParams, showAlert, router]);

  useEffect(() => {
    handleAlertFromQuery();
  }, [handleAlertFromQuery]);

  const selectedCurrency = () => {
    const currentCurrency =
      Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

    const foundCurrency = currencySettings.available.find(
      (currency) => currency.currencyName === currentCurrency
    );

    // Ensure selectedCurrency always has valid values
    return (
      foundCurrency ?? {
        currencyName: currencySettings.default,
        currencySymbol:
          currencySettings.available.find(
            (currency) => currency.currencyName === currencySettings.default
          )?.currencySymbol ?? "$", // Provide a default symbol
        currencyRate:
          currencySettings.available.find(
            (currency) => currency.currencyName === currencySettings.default
          )?.currencyRate ?? "1", // Provide a default rate
      }
    );
  };

  return { alert, showAlert, clearAlert, selectedCurrency };
};
