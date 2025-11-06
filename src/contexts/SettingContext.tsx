import {
  blogConfig,
  cartTaxConfig,
  orderTaxConfig,
  passwordConfig,
  shareWishlistConfig,
  shippingOrigin,
  socialConfig,
  tokenExpiryConfig,
  customerAddressConfig,
  currencyConfig,
  recentlyProductsConfig,
  taxPriceDisplayConfig,
  designerSettingConfig,
  captchaConfig,
  miscellaneousConfig,
  cookieConfig,
  homePageIdentifierConfig,
  guestCheckoutConfig,
  artistMarketPlaceSettingConfig,
} from "@/utils/validation";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";
import { createContext, useContext, useMemo } from "react";

interface SettingContextType {
  settings: SettingsAPI.SettingsResponse;
  passwordSettings: SettingsAPI.PasswordSettings;
  socialSettings: SettingsAPI.SocialLogin;
  tokenExpirySettings: SettingsAPI.TokenExpirySettings;
  cartTaxSettings: SettingsAPI.CartTaxSettings;
  shippingOriginSettings: SettingsAPI.ShippingOrigin;
  orderDetailTaxSettings: SettingsAPI.OrderTaxDisplaySettings;
  blogSettings: SettingsAPI.BlogSettings;
  shareWishlistSettings: SettingsAPI.ShareWishlistSettings;
  customerAddressSettings: SettingsAPI.CustomerAddress;
  currencySettings: WidgetAPI.Currency;
  recentlyProductsSettings: SettingsAPI.RecentlyProductSettings;
  taxPriceDisplaySettings: SettingsAPI.TaxPriceDisplaySettings;
  designerSettings: SettingsAPI.DesignerSettings;
  captchaSettings: SettingsAPI.CaptchaSettings;
  miscellaneousSettings: SettingsAPI.MiscellaneousSettings;
  cookieConsentSettings: SettingsAPI.CookieSettings;
  homePageIdentifier: string;
  guestCheckoutSettings: SettingsAPI.GuestCheckoutSettings;
  artistMarketPlaceSettings: SettingsAPI.ArtistMarketPlaceSettings;
}

const SettingContext = createContext<SettingContextType>({
  settings: {} as SettingsAPI.SettingsResponse,
  passwordSettings: passwordConfig,
  socialSettings: socialConfig,
  tokenExpirySettings: tokenExpiryConfig,
  cartTaxSettings: cartTaxConfig,
  shippingOriginSettings: shippingOrigin,
  orderDetailTaxSettings: orderTaxConfig,
  blogSettings: blogConfig,
  shareWishlistSettings: shareWishlistConfig,
  customerAddressSettings: customerAddressConfig,
  currencySettings: currencyConfig,
  recentlyProductsSettings: recentlyProductsConfig,
  taxPriceDisplaySettings: taxPriceDisplayConfig,
  designerSettings: designerSettingConfig,
  captchaSettings: captchaConfig,
  miscellaneousSettings: miscellaneousConfig,
  cookieConsentSettings: cookieConfig,
  homePageIdentifier: homePageIdentifierConfig,
  guestCheckoutSettings: guestCheckoutConfig,
  artistMarketPlaceSettings: artistMarketPlaceSettingConfig,
});

export const useSetting = (): SettingContextType => useContext(SettingContext);

export const SettingProvider = ({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings: SettingsAPI.SettingsResponse;
}) => {
  const passwordSettings = useMemo(() => {
    return settings.data?.password ?? passwordConfig;
  }, [settings]);

  const socialSettings = useMemo(() => {
    return settings.data?.socialLogin ?? socialConfig;
  }, [settings]);

  const tokenExpirySettings = useMemo(() => {
    return settings.data?.tokenExpiryHrs ?? tokenExpiryConfig;
  }, [settings]);

  const cartTaxSettings = useMemo(() => {
    return settings.data?.taxShippingCartDisplay ?? cartTaxConfig;
  }, [settings]);

  const taxPriceDisplaySettings = useMemo(() => {
    return settings.data?.taxPriceDisplay ?? taxPriceDisplayConfig;
  }, [settings]);

  const shippingOriginSettings = useMemo(() => {
    return settings.data?.shippingOrigin ?? shippingOrigin;
  }, [settings]);

  const orderDetailTaxSettings = useMemo(() => {
    return settings.data?.orderDisplay ?? orderTaxConfig;
  }, [settings]);

  const blogSettings = useMemo(() => {
    return settings.data?.blog ?? blogConfig;
  }, [settings]);

  const shareWishlistSettings = useMemo(() => {
    return settings.data?.shareWishlist ?? shareWishlistConfig;
  }, [settings]);

  const customerAddressSettings = useMemo(() => {
    return settings.data?.customerAddress ?? customerAddressConfig;
  }, [settings]);

  const recentlyProductsSettings = useMemo(() => {
    return settings.data?.recentlyProducts ?? recentlyProductsConfig;
  }, [settings]);

  const currencySettings = useMemo(() => {
    return settings.data?.currency ?? currencyConfig;
  }, [settings]);

  const designerSettings = useMemo(() => {
    return settings.data?.desigerSettings ?? designerSettingConfig;
  }, [settings]);

  const captchaSettings = useMemo(() => {
    return settings.data?.captcha ?? captchaConfig;
  }, [settings]);

  const miscellaneousSettings = useMemo(() => {
    return settings.data?.miscellaneous ?? miscellaneousConfig;
  }, [settings]);

  const cookieConsentSettings = useMemo(() => {
    return settings.data?.cookie ?? cookieConfig;
  }, [settings]);

  const homePageIdentifier = useMemo(() => {
    return settings.data?.homePageIdentifier ?? "home";
  }, [settings]);

  const guestCheckoutSettings = useMemo(() => {
    return settings.data?.guestCheckout ?? guestCheckoutConfig;
  }, [settings]);

  const artistMarketPlaceSettings = useMemo(() => {
    return settings.data?.artistMarketPlace ?? artistMarketPlaceSettingConfig;
  }, [settings]);

  const contextValue = useMemo(
    () => ({
      settings,
      passwordSettings,
      socialSettings,
      tokenExpirySettings,
      cartTaxSettings,
      shippingOriginSettings,
      orderDetailTaxSettings,
      blogSettings,
      shareWishlistSettings,
      customerAddressSettings,
      currencySettings,
      recentlyProductsSettings,
      taxPriceDisplaySettings,
      designerSettings,
      captchaSettings,
      miscellaneousSettings,
      cookieConsentSettings,
      homePageIdentifier,
      guestCheckoutSettings,
      artistMarketPlaceSettings,
    }),
    [
      settings,
      passwordSettings,
      socialSettings,
      tokenExpirySettings,
      cartTaxSettings,
      shippingOriginSettings,
      orderDetailTaxSettings,
      blogSettings,
      shareWishlistSettings,
      customerAddressSettings,
      currencySettings,
      recentlyProductsSettings,
      taxPriceDisplaySettings,
      designerSettings,
      captchaSettings,
      miscellaneousSettings,
      cookieConsentSettings,
      homePageIdentifier,
      guestCheckoutSettings,
      artistMarketPlaceSettings,
    ]
  );

  return (
    <SettingContext.Provider value={contextValue}>
      {children}
    </SettingContext.Provider>
  );
};
