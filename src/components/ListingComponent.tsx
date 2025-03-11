import ReviewCellData from '@/app/[locale]/(ecommerce)/customer/account/(my-account)/reviews/ReviewCellData';
import ReviewListingSkeleton from '@/app/[locale]/(ecommerce)/customer/account/(my-account)/reviews/ReviewListingSkeleton';
import { API_ROUTES } from '@/constants/apiRoutes';
import { useLocalization } from '@/contexts/LocalizationContext';
import { fetchClient } from '@/lib/fetchClient';
import { ReviewAPI } from 'headless-api-wrapper-types'
import { Table } from 'headless-ui-components/Utilities/Table';
import React, { useEffect, useState } from 'react'

interface Props {
  currentPage: number,
  limit: number,
  setCurrentLimit: (page: number) => void,
  setCurrentPage: (page: number) => void
}

const ListingComponent = ({
  currentPage,
  limit,
  setCurrentLimit,
  setCurrentPage
} : Props) => {
  const { localization } = useLocalization();
  const [customerReviews, setCustomerReviews] = useState<ReviewAPI.Review[] | []>([]);
  const [customerReviewsPagination, setCustomerReviewsPagination] = useState<ReviewAPI.Pagination>({
    currentPage: currentPage,
    total: limit,
    limit: limit,
    nextPage: currentPage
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
      name: 'Products',
      selector: (row: ReviewAPI.Review) => row.product.title,
      sortable: true,
      cell: (row: ReviewAPI.Review) => <ReviewCellData rowData={row} column='product' localization={localization} />
    },
    {
      name: 'Reviews',
      selector: (row: ReviewAPI.Review) => row.reviewId,
      sortable: true,
      cell: (row: ReviewAPI.Review) => <ReviewCellData rowData={row} column='reviews' localization={localization} />
    },
    {
      name: 'Status',
      cell: (row: ReviewAPI.Review) => <ReviewCellData rowData={row} column='status' localization={localization} />,
      sortable: true,
      center: true
    },
  ];

  const handlePageChange = (page: number) => {
    console.log("handlePageChange GD", page)
    setCurrentPage(page);
  };

  const handleChangeRowsPerPage = (rowsPerPage: number) => {
    console.log("handleChangeRowsPerPage GD", rowsPerPage, limit)
    if (limit !== rowsPerPage) {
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
        paginationRowsPerPageOptions={[5,10,15,20]}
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
  )
}

export default ListingComponent
