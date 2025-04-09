import { useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertType, useAlert } from "headless-ui-components/Utilities/Alert";

export const useProductDetail = () => {
  const { alert, showAlert, clearAlert } = useAlert();
  const router = useRouter();
  const searchParams = useSearchParams();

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

  return { alert, showAlert, clearAlert };
};
