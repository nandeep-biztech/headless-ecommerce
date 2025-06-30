"use client";
import React, { useEffect } from 'react';
import AddressTopBar from './AddressTopBar';
import { useLocalization } from '@/contexts/LocalizationContext';
import AddressCardListing from './AddressCardListing';
import { Alert } from 'headless-ui-components/Utilities/Alert';
import { useAccountAddress } from '@/hooks/useAccountAddress';

interface Props {
  isDefault: number;
}
const AddressLayout = ({ isDefault } : Props) => {
  const { localization } = useLocalization();
  const {
    countries,
    states,
    fetchStatesBasedOnCountry: fetchStates,
    fetchCountries,
    handleCountrySelection,
    alert,
    currentPage,
    pagination,
    clearAlert,
    handleAddAddressFormSubmit,
    isLoading,
    customerAddress,
    handleDeleteAddress,
    handlePageChange,
    fetchCustomerAddress,
    defaultCountry,
  } = useAccountAddress({isDefault});

  useEffect(() => {
    fetchCustomerAddress(currentPage, isDefault);
  }, []);

  return (
    <>
      <AddressTopBar
        lDic={localization}
        clearAlert={clearAlert}
        handleAddAddressFormSubmit={handleAddAddressFormSubmit}
        countries={countries}
        states={states}
        defaultCountry={defaultCountry}
        handleCountrySelection={handleCountrySelection}
      />
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={clearAlert}
        />
      )}
      <AddressCardListing
        currentPage={currentPage}
        pagination={pagination}
        isLoading={isLoading}
        customerAddress={customerAddress}
        clearAlert={clearAlert}
        handleAddAddressFormSubmit={handleAddAddressFormSubmit}
        handleDeleteAddress={handleDeleteAddress}
        handlePageChange={handlePageChange}
        fetchCountries={fetchCountries}
        fetchStates={fetchStates}
        countries={countries}
        states={states}
        defaultCountry={defaultCountry}
        handleCountrySelection={handleCountrySelection}
      />
    </>
  )
}

export default AddressLayout
