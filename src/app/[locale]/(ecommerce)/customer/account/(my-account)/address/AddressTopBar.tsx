"use client";
import { Dictionary } from '@/app/dictionaries/types';
import React, { useState } from 'react';
import { AddAddressFormData, AddNewAddressForm, AddressDialog } from 'headless-ui-components/Account';
import { addNewAddressFormLocalization, addNewAddressErrorLocalization } from './addressLocalization';
import { AccountAPI } from 'headless-api-wrapper-types';
interface Props {
  lDic: Dictionary;
  clearAlert: () => void;
  handleAddAddressFormSubmit: (formData: AddAddressFormData, reset: () => void) => Promise<boolean>;
  countries: [] | AccountAPI.Country[];
  states: [] | AccountAPI.Region[];
  defaultCountry: string;
  handleCountrySelection: (value: string | number) => Promise<void>;
}

const AddressTopBar = ({
  lDic,
  clearAlert,
  handleAddAddressFormSubmit,
  countries,
  states,
  defaultCountry,
  handleCountrySelection
} : Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const saveAddressFormData = (formData: AddAddressFormData, reset: () => void) => {
    console.log(formData, "formData GD");
    handleAddAddressFormSubmit(formData, reset)
      .then((response) => {
        if (response) setIsDialogOpen(false);
      })
  }

  return (
    <>
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          {lDic.customer.addresses.title}
        </h3>
        <AddressDialog
          isDialogOpen={isDialogOpen}
          buttonTitle={lDic.customer.addresses.addAddress}
          dialogTitle={lDic.customer.addresses.addNewAddress}
          localization={{
            close:lDic.customer.label.close
          }}
          setIsDialogOpen={setIsDialogOpen}
        >
          <AddNewAddressForm
            addressDetails={[]}
            countries={countries}
            states={states}
            defaultCountry={defaultCountry}
            localization={addNewAddressFormLocalization(lDic)}
            errorLocalization={addNewAddressErrorLocalization(lDic)}
            onCountrySelection={handleCountrySelection}
            onFormSubmit={saveAddressFormData}
            onClose={() => {
              setIsDialogOpen(false);
              clearAlert();
            }}
          />
        </AddressDialog>
      </div>
    </>
  )
}

export default AddressTopBar
