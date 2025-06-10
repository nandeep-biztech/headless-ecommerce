"use client";

import { useLocalization } from '@/contexts/LocalizationContext';
import { useMyDesign } from '@/hooks/useMyDesign';
import { Alert } from 'headless-ui-components/Utilities/Alert';
import React, { useEffect } from 'react'
import MyDesignListView from './MyDesignListView';
import ProductListSectionSkeleton from '@/components/ProductList/Skeleton/ProductListSectionSkeleton';

interface Props {
  isMyOrderDesign: boolean;
}
const MyDesignListLayout = ({ isMyOrderDesign }: Props) => {
  const { localization } = useLocalization();
  const {
    currentPage,
    rowsPerPage,
    designs,
    pagination,
    isLoading,
    alert,
    handlePageChange,
    handleDesignDelete,
    fetchCustomerDesigns,
    clearAlert
  } = useMyDesign({isMyOrderDesign});
  useEffect(() => {
    if (currentPage > 0) {
      fetchCustomerDesigns({
        pageNumber: currentPage,
        limit: rowsPerPage,
        order: isMyOrderDesign
      });
    }
  }, []);
  return (
    <div>
      <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
        {isMyOrderDesign ? localization.customer.account.myDesignOrders : localization.customer.account.myDesigns}
      </h3>
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={clearAlert}
        />
      )}
      {isLoading ? (
        <ProductListSectionSkeleton
          view="grid"
          displayPaginationSkeleton={false}
          displayListHeaderSkeleton={false}
        />
      ) :
        designs.length > 0 ? (
          <MyDesignListView
            currentPage={currentPage}
            pagination={pagination}
            isLoading={isLoading}
            designs={designs}
            handlePageChange={handlePageChange}
            handleDesignDelete={handleDesignDelete}
          />
        ) : (
          <div className="text-center text-gray-500 py-8">
            {localization.products.noDesignFound}
          </div>
        )
      }
    </div>
  )
}

export default MyDesignListLayout
