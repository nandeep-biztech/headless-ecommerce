import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAccountAddress } from "@/hooks/useAccountAddress";
import { AccountAPI } from "headless-api-wrapper-types";
import { useEffect, useImperativeHandle, useState } from "react";
import {
  AddAddressFormData,
  AddNewAddressForm,
  AddressCard,
  AddressDialog,
} from "headless-ui-components/Account";
import { AlertType } from "headless-ui-components/Utilities/Alert";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "headless-ui-components/Utilities";
import { emptyAddress } from "@/hooks/useCart";
import AddressListingSkeleton from "@/components/Address/AddressListingSkeleton";
import {
  addNewAddressErrorLocalization,
  addNewAddressFormLocalization,
  addressCardLocalization,
} from "@/components/Address/addressLocalization";

interface Props {
  countries: [] | AccountAPI.Country[];
  states: [] | AccountAPI.Region[];
  handleCountrySelection: (value: string | number) => Promise<void>;
  showAlert: (message: string, type: AlertType) => void;
  triggerValidationRef: React.RefObject<() => Promise<boolean> | null>;
}

const CustomerAddressList = ({
  countries,
  states,
  handleCountrySelection,
  showAlert,
  triggerValidationRef,
}: Props) => {
  const [selectedAddress, setSelectedAddress] = useState<
    AccountAPI.Address | []
  >([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [addressSelectionError, setAddressSelectionError] = useState("");
  const { localization } = useLocalization();
  const {
    shippingAddress,
    billingAddress,
    setShippingAddressState,
    setBillingAddressState,
  } = useCartDetails();
  const {
    pagination,
    currentPage,
    isLoading,
    customerAddress,
    handleDeleteAddress,
    handlePageChange,
    handleAddAddressFormSubmit,
    alert,
    clearAlert,
    fetchCustomerAddress,
    defaultCountry,
  } = useAccountAddress({ isDefault: 0, limit: 5 });

  useEffect(() => {
    fetchCustomerAddress(currentPage, 0, true);
  }, []);

  useEffect(() => {
    const hasShippingAddress = Boolean(Number(shippingAddress.addressId));
    const hasBillingAddress = Boolean(Number(billingAddress.addressId));
    if (
      (!hasShippingAddress || !hasBillingAddress) &&
      customerAddress.length > 0
    ) {
      let defaultShipping: AccountAPI.Address | undefined;
      let defaultBilling: AccountAPI.Address | undefined;

      for (const address of customerAddress) {
        if (!defaultShipping && address.isDefaultShipping) {
          defaultShipping = address;
        }
        if (!defaultBilling && address.isDefaultBilling) {
          defaultBilling = address;
        }

        // Stop early if both found
        if (defaultShipping && defaultBilling) break;
      }

      if (!hasShippingAddress && defaultShipping) {
        setShippingAddressState(defaultShipping);
      }

      if (!hasBillingAddress && defaultBilling) {
        setBillingAddressState(defaultBilling);
      }
    }
  }, [customerAddress]);

  const saveAddressFormData = (
    formData: AddAddressFormData,
    reset: () => void
  ) => {
    handleAddAddressFormSubmit(formData, reset).then((response) => {
      if (response) {
        setIsDialogOpen(false);
        if (formData.id && formData.id === shippingAddress.addressId) {
          setShippingAddressState({
            ...formData,
            street: formData.street.filter((s): s is string => s !== undefined),
          });
        }
        if (formData.id && formData.id === billingAddress.addressId) {
          setBillingAddressState({
            ...formData,
            street: formData.street.filter((s): s is string => s !== undefined),
          });
        }
      }
    });
  };

  const handleOnEdit = (currentAddress: AccountAPI.Address) => {
    setSelectedAddress(currentAddress);
    setIsDialogOpen(true);
    handleCountrySelection(currentAddress.countryId);
  };
  const handleOnDelete = async (addressId: number): Promise<boolean> => {
    const response = await handleDeleteAddress(addressId);
    if (addressId == parseInt(shippingAddress.addressId)) {
      setShippingAddressState(emptyAddress);
    }
    if (addressId == parseInt(billingAddress.addressId)) {
      setBillingAddressState(emptyAddress);
    }
    return response?.status === "success";
  };

  const onAddressSelect = (
    type: "shipping" | "billing",
    address: AccountAPI.Address
  ) => {
    if (type === "shipping") {
      setShippingAddressState(address);
    }
    if (type === "billing") {
      setBillingAddressState(address);
    }
  };

  useEffect(() => {
    if (alert) {
      showAlert(alert.message, alert.type);
    }
  }, [alert, showAlert]);

  useEffect(() => {
    const hasShippingAddress = Boolean(Number(shippingAddress.addressId));
    const hasBillingAddress = Boolean(Number(billingAddress.addressId));
    if (hasShippingAddress && hasBillingAddress) {
      setAddressSelectionError("");
    }
  }, [shippingAddress.addressId, billingAddress.addressId]);

  const { totalPages } = usePagination({
    currentPage,
    defaultValue: "limit" in pagination ? pagination.limit : 5,
    total: "total" in pagination ? pagination.total : 0,
  });

  useImperativeHandle(triggerValidationRef, () => async () => {
    const hasShippingAddress = Boolean(Number(shippingAddress.addressId));
    const hasBillingAddress = Boolean(Number(billingAddress.addressId));
    if (!hasShippingAddress && !hasBillingAddress) {
      setAddressSelectionError(localization.errors.billingAndShipping.required);
      return false;
    }
    if (!hasShippingAddress) {
      setAddressSelectionError(localization.errors.shippingAddress.required);
      return false;
    }
    if (!hasBillingAddress) {
      setAddressSelectionError(localization.errors.billingAddress.required);
      return false;
    }

    setAddressSelectionError("");
    return true;
  });

  return (
    <>
      {isLoading ? (
        <AddressListingSkeleton className="grid grid-cols-1 gap-4" />
      ) : (
        <>
          <AddressDialog
            isDialogOpen={isDialogOpen}
            buttonTitle=""
            dialogTitle={
              Array.isArray(selectedAddress) && selectedAddress.length === 0
                ? localization.customer.addresses.addNewAddress
                : localization.customer.addresses.editAddress
            }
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
              displayDefaultShippingCheckbox={false}
              displayDefaultBillingCheckbox={false}
            />
          </AddressDialog>
          <div className="mb-4">
            <button
              title={localization.customer.addresses.addNewAddress}
              className="my-3 md:my-5 btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
              onClick={() => {
                setSelectedAddress([]);
                setIsDialogOpen(true);
              }}
            >
              <span>{localization.customer.addresses.addNewAddress}</span>
            </button>
          </div>

          {addressSelectionError && (
            <p className="text-error">{addressSelectionError}</p>
          )}
          {customerAddress.map((address) => (
            <AddressCard
              className="p-5 border rounded-lg mb-4"
              key={address.addressId}
              address={address}
              localization={addressCardLocalization(localization)}
              isButtonDisplay={true}
              onEdit={handleOnEdit}
              onDelete={handleOnDelete}
              selectedShippingAddress={
                shippingAddress.addressId === address.addressId
              }
              selectedBillingAddress={
                billingAddress.addressId === address.addressId
              }
              onAddressSelect={onAddressSelect}
            />
          ))}

          {totalPages > 1 && (
            <div className="pt-[40px]">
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

export default CustomerAddressList;
