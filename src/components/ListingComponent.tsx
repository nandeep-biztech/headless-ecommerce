import ReviewCellData from "@/components/MyAccount/ReviewCellData";
import ReviewListingSkeleton from "@/components/MyAccount/ReviewListingSkeleton";
import { DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE } from "@/constants";
import { API_ROUTES } from "@/constants/apiRoutes";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useScrollTop } from "@/hooks/useScrollTop";
import { fetchClient } from "@/lib/fetchClient";
import { ReviewAPI } from "headless-api-wrapper-types";
import { Table } from "headless-ui-components/Utilities/Table";
import React, { useEffect, useState } from "react";

interface Props {
  currentPage: number;
  limit: number;
  setCurrentLimit: (page: number) => void;
  setCurrentPage: (page: number) => void;
}

const ListingComponent = ({
  currentPage,
  limit,
  setCurrentLimit,
  setCurrentPage,
}: Props) => {
  const { localization } = useLocalization();
  const { handleScrollToTop } = useScrollTop();
  const [customerReviews, setCustomerReviews] = useState<
    ReviewAPI.Review[] | []
  >([]);
  const [customerReviewsPagination, setCustomerReviewsPagination] =
    useState<ReviewAPI.Pagination>({
      currentPage: currentPage,
      total: limit,
      limit: limit,
      nextPage: currentPage,
    });
  const [isLoading, setIsLoading] = useState(true);

  const fetchCustomerReviews = async (pageNumber: number, limit: number) => {
    setIsLoading(true);
    try {
      const response: ReviewAPI.GetReviewsResponse | null = await fetchClient
        .endpoint(API_ROUTES.GET_ACCOUNT_REVIEW)
        .get({ pageNumber: pageNumber, limit: limit });
      if (response?.status === "success" && response.data) {
        setCustomerReviews(response.data.reviews);
        setCustomerReviewsPagination(response.data.pagination);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch customer info:", error);
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchCustomerReviews(currentPage, limit);
  }, [currentPage, limit]);

  const columns = [
    {
      name: "Products",
      selector: (row: ReviewAPI.Review) => row.product.title,
      cell: (row: ReviewAPI.Review) => (
        <ReviewCellData
          rowData={row}
          column="product"
          localization={localization}
        />
      ),
    },
    {
      name: "Reviews",
      selector: (row: ReviewAPI.Review) => row.reviewId,
      cell: (row: ReviewAPI.Review) => (
        <ReviewCellData
          rowData={row}
          column="reviews"
          localization={localization}
        />
      ),
    },
    {
      name: "Status",
      cell: (row: ReviewAPI.Review) => (
        <ReviewCellData
          rowData={row}
          column="status"
          localization={localization}
        />
      ),
      center: true,
    },
  ];

  const handlePageChange = (page: number) => {
    if (page === currentPage) return;
    handleScrollToTop("accountTop");
    setCurrentPage(page);
  };

  const handleChangeRowsPerPage = (rowsPerPage: number) => {
    if (limit !== rowsPerPage) {
      handleScrollToTop("accountTop");
      setCurrentLimit(rowsPerPage);
      setCurrentPage(1); // Reset to first page only if rowsPerPage changes
    }
  };

  return (
    <>
      {isLoading ? (
        <ReviewListingSkeleton />
      ) : (
        <Table<ReviewAPI.Review>
          data={customerReviews}
          columns={columns}
          paginationData={customerReviewsPagination}
          customPagination={false}
          currentPage={currentPage}
          paginationRowsPerPageOptions={DEFAULT_ROWS_PER_PAGE_OPTIONS_FOR_TABLE}
          localization={{
            prevLabel: localization.pagination.prevLabel,
            nextLabel: localization.pagination.nextLabel,
          }}
          paginationPerPage={limit}
          handlePageChange={handlePageChange}
          handleChangeRowsPerPage={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default ListingComponent;
