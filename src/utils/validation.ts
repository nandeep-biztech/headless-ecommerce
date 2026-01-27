import { DisplayFullTaxSummary, TaxOptions } from "@/constants";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import { GTM_EVENT_NAMES } from "@/constants/gtmEvents";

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

export const tokenExpiryConfig: SettingsAPI.TokenExpirySettings = {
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
  grandtotal: 0,
  fullSummary: 0,
};

export const shippingOrigin: SettingsAPI.ShippingOrigin = {
  country: "IN",
};

export const orderTaxConfig: SettingsAPI.OrderTaxDisplaySettings = {
  price: TaxOptions.EXCLUDING_TAX,
  subtotal: TaxOptions.EXCLUDING_TAX,
  shipping: TaxOptions.EXCLUDING_TAX,
  grandtotal: TaxOptions.EXCLUDING_TAX,
  fullSummary: DisplayFullTaxSummary.NO,
};

export const blogConfig: SettingsAPI.BlogSettings = {
  blogUrl: "/blog",
};

export const customerGroupsConfig: SettingsAPI.CustomerGroups[] = [
  {
    id: 0,
    name: "NOT LOGGED IN",
  },
  {
    id: 1,
    name: "General",
  },
  {
    id: 2,
    name: "Wholesale",
  },
  {
    id: 3,
    name: "Retailer",
  },
];

export const currencyConfig: WidgetAPI.Currency = {
  available: [
    {
      currencyName: "USD",
      currencySymbol: "$",
      currencyRate: "1",
    },
  ],
  default: "USD",
};

export const customerAddressConfig: SettingsAPI.CustomerAddress = {
  country: "IN",
};

export const recentlyProductsConfig: SettingsAPI.RecentlyProductSettings = {
  maxProducts: 5,
  lifetime: 600000,
};

export const taxPriceDisplayConfig: SettingsAPI.TaxPriceDisplaySettings = {
  productCatalog: 1,
  shipping: 1,
};

export const designerSettingConfig: SettingsAPI.DesignerSettings = {
  isPdEnable: false,
  enabledDesignBtnCategory: false,
  rfqEnable: false,
};

export const artistMarketPlaceSettingConfig: SettingsAPI.ArtistMarketPlaceSettings = {
  isArtistMarketplaceEnable: false,
  registrationUrl:
    "https://dev-apparel-demo.printxpand.net/admin/seller/seller/register/",
  allArtworksUrl: "explore",
  brandPrefix: "",
};

export const captchaConfig: SettingsAPI.CaptchaSettings = {
  reCaptchaSiteKey: "",
};

export const miscellaneousConfig: SettingsAPI.MiscellaneousSettings = {
  header: "",
  footer: "",
  googleTagManager: {
    googleAnalytics: {
      enabled: true,
      measurementId: "G-XXXXXXXXXX",
      events: GTM_EVENT_NAMES,
    },
    googleAdWords: {
      enabled: true,
      conversionId: "AW-XXXXXXXXXX",
      conversionLabel: "XXXXXXXXXX",
    },
  },
  metaPixel: {
    enabled: true,
    metaPixelId: "123456789012345",
  },
  favicon: "",
  robots: "",
  placeholderImages: {
    catalogPlaceholder: {
      base: "",
      small: "",
      thumbnail: "",
      swatch: "",
    },
  },
};

export const cookieConfig: SettingsAPI.CookieSettings = {
  cookieLifetime: 365,
  cookiePath: "/",
  cookieDomain: ".localhost.com",
  cookieHttpOnly: true,
  cookieRestrictionMode: true,
};

export const homePageIdentifierConfig = "home";

export const guestCheckoutConfig: SettingsAPI.GuestCheckoutSettings = {
  enabled: true,
  enableGuestCheckoutLogin: false,
};

export const sitemapSettingsConfig: SettingsAPI.SitemapSettings = {
  url: "",
  lastGenerated: "",
};