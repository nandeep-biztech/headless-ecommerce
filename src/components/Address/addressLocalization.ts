import { Dictionary } from "headless-api-wrapper-types";

export const addNewAddressFormLocalization = (lDic: Dictionary) => ({
  firstName: lDic.customer.label.firstName,
  generalPlaceholder: lDic.placeholders.generalPlaceholder,
  lastName: lDic.customer.label.lastName,
  streetAddress1Label: lDic.customer.addNewAddress.streetAddress1Label,
  streetAddress2Label: lDic.customer.addNewAddress.streetAddress2Label,
  cityLabel: lDic.customer.addNewAddress.cityLabel,
  countryLabel: lDic.cart.countryLabel,
  regionLabel: lDic.cart.regionLabel,
  regionPlaceholder: lDic.placeholders.region,
  postalCodeLabel: lDic.cart.postalCodeLabel,
  companyLabel: lDic.customer.addNewAddress.companyLabel,
  phoneNumberLabel: lDic.customer.addNewAddress.phoneNumberLabel,
  close: lDic.customer.label.close,
  save: lDic.general.save,
  countryPlaceholder: lDic.placeholders.country,
  emptyDropdownPlaceholder: lDic.placeholders.emptyDropdown,
  defaultBillingLabel: lDic.customer.addNewAddress.defaultBillingLabel,
  defaultShippingLabel: lDic.customer.addNewAddress.defaultShippingLabel,
});

export const addNewAddressErrorLocalization = (lDic: Dictionary) => ({
  firstNameRequired: lDic.errors.firstName.required,
  lastNameRequired: lDic.errors.lastName.required,
  streetAddressRequired: lDic.errors.street.required,
  cityRequired: lDic.errors.city.required,
  postCodeRequired: lDic.errors.postcode.required,
  companyRequired: lDic.errors.company.required,
  phoneNumberRequired: lDic.errors.phoneNumber.required,
  phoneNumberInvalid: lDic.errors.phoneNumber.invalid,
  countryRequired: lDic.errors.country.required,
  regionRequired: lDic.errors.region.required,
  fieldRequired: lDic.errors.general.fieldRequired,
  maxLengthMessage: lDic.errors.general.maxLength,
});

export const addressCardLocalization = (lDic: Dictionary) => ({
  billing: lDic.cart.billing,
  shipping: lDic.cart.shipping,
  address: lDic.orderDetails.address,
  phone: lDic.customer.label.phoneNumber,
  edit: lDic.cart.edit,
  delete: lDic.cart.delete,
  setAsDefault: lDic.customer.addresses.setAsDefault,
  editAddress: lDic.customer.addresses.editAddress,
  close: lDic.customer.label.close,
});
