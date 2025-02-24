import { SettingsAPI } from "headless-api-wrapper-types";
import {
  TaxOptions,
  DisplayOrderTotalWithoutTax,
  DisplayFullTaxSummary,
} from "headless-ui-components/Utilities";

export function validEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export const passwordConfig: SettingsAPI.PasswordSettings = {
  minimumPasswordLength: 8,
  passwordStrength: 4,
};

export const socialConfig: SettingsAPI.SocialLogin = {
  google: false,
  facebook: false,
};

export const tokeyExpiryConfig: SettingsAPI.TokenExpirySettings = {
  customer: 8,
  admin: 8,
};

export const shareWishlistConfig: SettingsAPI.ShareWishlistSettings = {
  textLimit: 255,
  maxEmails: 10,
};

export const cartTaxConfig: SettingsAPI.CartTaxSettings = {
  price: TaxOptions.EXCLUDING_TAX,
  subtotal: TaxOptions.EXCLUDING_TAX,
  shipping: TaxOptions.EXCLUDING_TAX,
  grandtotal: DisplayOrderTotalWithoutTax.NO,
  fullSummary: DisplayFullTaxSummary.NO,
};

export const shippingOrigin: SettingsAPI.ShippingOrigin = {
  country: "IN",
};
