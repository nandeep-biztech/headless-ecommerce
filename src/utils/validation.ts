import { SettingsAPI } from "headless-api-wrapper-types";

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
  price: 1,
  subtotal: 1,
  shipping: 1,
  grandtotal: SettingsAPI.GrandTotalWithouTax.NO,
  fullSummary: SettingsAPI.DisplayFullTaxSummary.NO,
};

export const shippingOrigin: SettingsAPI.ShippingOrigin = {
  country: "IN",
};
