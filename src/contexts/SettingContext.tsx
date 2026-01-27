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
  sitemapSettingsConfig,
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
  sitemapSettings: SettingsAPI.SitemapSettings;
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
  sitemapSettings: sitemapSettingsConfig,
});

export const useSetting = () => useContext(SettingContext);

export const SettingProvider = ({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings: SettingsAPI.SettingsResponse;
}) => {
  const contextValue = useMemo(() => {
    const data: SettingsAPI.SettingsResponse["data"] =
      settings.data ?? ({} as SettingsAPI.SettingsResponse["data"]);

    return {
      settings,
      passwordSettings: data?.password ?? passwordConfig,
      socialSettings: data?.socialLogin ?? socialConfig,
      tokenExpirySettings: data?.tokenExpiryHrs ?? tokenExpiryConfig,
      cartTaxSettings: data?.taxShippingCartDisplay ?? cartTaxConfig,
      shippingOriginSettings: data?.shippingOrigin ?? shippingOrigin,
      orderDetailTaxSettings: data?.orderDisplay ?? orderTaxConfig,
      blogSettings: data?.blog ?? blogConfig,
      shareWishlistSettings: data?.shareWishlist ?? shareWishlistConfig,
      customerAddressSettings: data?.customerAddress ?? customerAddressConfig,
      currencySettings: data?.currency ?? currencyConfig,
      recentlyProductsSettings: data?.recentlyProducts ?? recentlyProductsConfig,
      taxPriceDisplaySettings: data?.taxPriceDisplay ?? taxPriceDisplayConfig,
      designerSettings: data?.desigerSettings ?? designerSettingConfig,
      captchaSettings: data?.captcha ?? captchaConfig,
      miscellaneousSettings: data?.miscellaneous ?? miscellaneousConfig,
      cookieConsentSettings: data?.cookie ?? cookieConfig,
      homePageIdentifier: data?.homePageIdentifier ?? homePageIdentifierConfig,
      guestCheckoutSettings: data?.guestCheckout ?? guestCheckoutConfig,
      artistMarketPlaceSettings: data?.artistMarketplace ?? artistMarketPlaceSettingConfig,
      sitemapSettings: data?.sitemap ?? sitemapSettingsConfig,
    };
  }, [settings]);

  return (
    <SettingContext.Provider value={contextValue}>
      {children}
    </SettingContext.Provider>
  );
};
