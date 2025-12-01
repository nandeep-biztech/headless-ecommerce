"use client";
import { AccountAPI, ProductAPI } from "headless-api-wrapper-types";
import React, { useEffect, useState } from "react";
import {
  AddAddressFormData,
  AddNewAddressForm,
  AddressCard,
  AddressDialog,
} from "headless-ui-components/Account";
import { useLocalization } from "@/contexts/LocalizationContext";
import AddressListingSkeleton from "./AddressListingSkeleton";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "headless-ui-components/Utilities";
import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
  addressCardLocalization,
} from "./addressLocalization";
interface Props {
  className?: string;
  currentPage: number;
  pagination: ProductAPI.Pagination | object;
  isLoading: boolean;
  customerAddress: AccountAPI.Address[];
  clearAlert: () => void;
  handleAddAddressFormSubmit: (
    formData: AddAddressFormData,
    reset: () => void
  ) => Promise<boolean>;
  handleDeleteAddress: (
    addressId: number
  ) => Promise<AccountAPI.DeleteCustomerAddressResponse>;
  handlePageChange: (page: number) => void;
  fetchStates: (countryId: string) => Promise<void>;
  fetchCountries: () => Promise<void>;
  countries: [] | AccountAPI.Country[];
  states: [] | AccountAPI.Region[];
  handleCountrySelection: (value: string | number) => Promise<void>;
  defaultCountry: string;
  isDefault: number;
}
const AddressCardListing = ({
  className = "grid grid-cols-1 xl:grid-cols-2 gap-8",
  currentPage,
  pagination,
  isLoading,
  customerAddress,
  clearAlert,
  handleAddAddressFormSubmit,
  handleDeleteAddress,
  handlePageChange,
  fetchCountries,
  countries,
  states,
  fetchStates,
  handleCountrySelection,
  defaultCountry,
  isDefault,
}: Props) => {
  const { localization } = useLocalization();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<
    AccountAPI.Address | []
  >([]);

  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);

  const saveAddressFormData = (
    formData: AddAddressFormData,
    reset: () => void
  ) => {
    handleAddAddressFormSubmit(formData, reset).then((response) => {
      if (response) setIsDialogOpen(false);
    });
  };
  const handleOnEdit = (currentAddress: AccountAPI.Address) => {
    setSelectedAddress(currentAddress);
    setIsDialogOpen(true);
    fetchStates(currentAddress.countryId);
  };
  const handleOnDelete = async (addressId: number) => {
    return await handleDeleteAddress(addressId).then((response) => {
      return response.status === "success";
    });
  };

  const { totalPages } = usePagination({
    currentPage,
    defaultValue: "limit" in pagination ? pagination.limit : 10,
    total: "total" in pagination ? pagination.total : 0,
  });

  return (
    <>
      {isLoading ? (
        <AddressListingSkeleton className={className} />
      ) : (
        <>
          {customerAddress.length === 0 ? (
            <div className="text-center py-8">
              <p>
                {isDefault
                  ? localization.customer.addresses.noDefaultAddress
                  : localization.customer.addresses.noAddress}
              </p>
            </div>
          ) : (
            <div className={className}>
              {customerAddress.map((address) => (
                <AddressCard
                  key={address.addressId}
                  address={address}
                  localization={addressCardLocalization(localization)}
                  isButtonDisplay={true}
                  onEdit={handleOnEdit}
                  onDelete={handleOnDelete}
                  onSetAsDefault={handleOnEdit}
                  confirmDialogConfig={{
                    title: localization.dialogs.confirmation,
                    message: localization.dialogs.confirmationMessage.replace(
                      "{type}",
                      localization.customer.account.address
                    ),
                    confirmButtonTitle: localization.general.yes,
                    cancelButtonTitle: localization.general.no,
                    confirmButtonClassName: "btn btn-danger",
                    cancelButtonClassName: "btn btn-common",
                  }}
                />
              ))}
            </div>
          )}

          <AddressDialog
            isDialogOpen={isDialogOpen}
            buttonTitle=""
            dialogTitle={localization.customer.addresses.editAddress}
            localization={{
              close: localization.customer.label.close,
            }}
            setIsDialogOpen={setIsDialogOpen}
          >
            <AddNewAddressForm
              addressDetails={selectedAddress}
              countries={countries}
              states={states}
              defaultCountry={defaultCountry}
              localization={addNewAddressFormLocalization(localization)}
              errorLocalization={addNewAddressErrorLocalization(localization)}
              onCountrySelection={handleCountrySelection}
              onFormSubmit={saveAddressFormData}
              onClose={() => {
                setIsDialogOpen(false);
                clearAlert();
              }}
            />
          </AddressDialog>

          {totalPages > 1 && (
            <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                localization={{
                  prevLabel: localization.pagination.prevLabel,
                  nextLabel: localization.pagination.nextLabel,
                }}
              />
            </div>
          )}
        </>
      )}
    </>
  );
};

export default AddressCardListing;
