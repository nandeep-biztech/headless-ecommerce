import { useLocalization } from "@/contexts/LocalizationContext";
import { AccountAPI, ProductAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useCallback, useState } from "react";
import { useScrollTop } from "./useScrollTop";
import { deleteMyDesign, getMyDesigns } from "@/actions/myDesigns";
import { DEFAULT_ROWS_PER_PAGE_FOR_TABLE } from "@/constants";

interface Props {
  isMyOrderDesign: boolean;
}
const useMyDesign = ({isMyOrderDesign}: Props) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = DEFAULT_ROWS_PER_PAGE_FOR_TABLE;
  const [designs, setDesigns] = useState<AccountAPI.DesignItem[] | []>([]);
  const [pagination, setPagination] = useState<ProductAPI.Pagination | object>({});
  const [isLoading, setIsLoading] = useState(true);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { handleScrollToTop } = useScrollTop();

  const fetchCustomerDesigns = async (
    payload: Omit<AccountAPI.GetMyDesignsRequest, "storeId" | "currencyCode">
  ) => {
    setIsLoading(true);
    try {
      const getMyDesignResponse = await getMyDesigns(payload);
      setDesigns(getMyDesignResponse.data?.designItems ?? []);
      setPagination(
        getMyDesignResponse.data?.pagination ?? ({} as ProductAPI.Pagination)
      );
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch customer designs:", error);
      setIsLoading(false);
    }
  }

  const handlePageChange = useCallback(
    (page: number) => {
      handleScrollToTop("accountTop");
      setCurrentPage(page);
      fetchCustomerDesigns({
        pageNumber: page,
        limit: rowsPerPage,
        order: isMyOrderDesign
      });
    },
    []
  );

  const handleDesignDelete = async (designId: string): Promise<boolean> => {
    clearAlert();
    try{
      const response = await deleteMyDesign({ designId });
      if (response?.status === "success") {
        showAlert(
          localization.products.designDeleteSuccess,
          "success"
        );
        fetchCustomerDesigns({
          pageNumber: currentPage,
          limit: rowsPerPage,
          order: isMyOrderDesign
        });
        return true;
      } else {
        showAlert(
          response?.message || localization.products.designDeleteError,
          "error"
        );
        return false;
      }
    } catch (error) {
      console.error("Error to delete design:", error);
      return false;
    }
  }

  return {
    currentPage,
    rowsPerPage,
    designs,
    pagination,
    isLoading,
    alert,
    handlePageChange,
    handleDesignDelete,
    fetchCustomerDesigns,
    clearAlert,
  };
};

export { useMyDesign };
