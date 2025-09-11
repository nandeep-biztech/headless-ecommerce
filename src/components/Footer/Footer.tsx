"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { fetchStaticBlock } from "@/actions/widget";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";
import RenderHtml from "../RenderHtml";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import {
  OrganizationSchema,
  SiteLinksSearchboxSchema,
  LocalBusinessSchema,
  FooterScripts,
} from "headless-analytics-scripts";
import { CookieConsent } from "headless-ui-components/Utilities";
import { WidgetAPI, SettingsAPI } from "headless-api-wrapper-types";
import FooterSkeleton from "./FooterSkeleton";

interface FooterProps {
  settings?: SettingsAPI.SettingsResponse;
  localDomains?: string[];
}

interface FooterState {
  response: WidgetAPI.GetFooterInfoResult | null;
  isLoading: boolean;
  error: string | null;
}

const Footer = ({ settings, localDomains }: FooterProps) => {
  const [state, setState] = useState<FooterState>({
    response: null,
    isLoading: true,
    error: null,
  });

  const { storeURL, localization } = useLocalization();
  const { cookieConsentSettings } = useSetting();
  const pathname = usePathname();

  const fetchFooterData = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      const footerResponse = await fetchStaticBlock("footerBlock");
      setState((prev) => ({
        ...prev,
        response: footerResponse,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to fetch footer data";
      setState((prev) => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
      }));
    }
  }, []);

  useEffect(() => {
    fetchFooterData();
  }, [fetchFooterData]);

  const isValidRouteToShowOrganizationSchema = useMemo(() => {
    // Handle locale prefixes (e.g., /en, /fr, etc.)
    // Remove locale prefix to get the actual route
    const pathWithoutLocale =
      pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";

    const isHomePage = pathWithoutLocale === "/" || pathWithoutLocale === "";
    const isContactPage = pathWithoutLocale === ROUTES.CONTACT_US;

    return isHomePage || isContactPage;
  }, [pathname]);

  const components = useMemo(
    () => ({
      FooterStoreDetails: state.response?.storeDetail ? (
        <FooterStoreDetails
          storeDetail={state.response.storeDetail}
          storeURL={storeURL}
        />
      ) : (
        <></>
      ),
      FooterNewsLetterSubscription: <FooterNewsLetterSubscription />,
      FooterCopyRightText: state.response?.copyrightDetails ?? "",
    }),
    [state.response?.storeDetail, state.response?.copyrightDetails, storeURL]
  );

  const organizationSchemaData = useMemo(() => {
    if (!state.response?.storeDetail) return null;

    return {
      name: state.response.storeDetail.storeName || "",
      url: storeURL,
      logo: state.response.storeDetail.logo,
      contactInfo: {
        general: {
          name: "General",
          email: state.response.storeDetail.contactInfo.email,
        },
        number: state.response.storeDetail.contactInfo.number,
      },
      address: {
        streetLine1: state.response.storeDetail.streetLine1 || "",
        postcode: state.response.storeDetail.postcode || "",
        countryCode: state.response.storeDetail.countryId || "",
        city: state.response.storeDetail.city || "",
      },
      socialProfiles: [],
    };
  }, [state.response?.storeDetail, storeURL]);

  const localBusinessSchemaData = useMemo(() => {
    if (
      state.response?.storeDetail &&
      "openingHours" in state.response.storeDetail
    ) {
      return {
        name: state.response.storeDetail.storeName || "",
        address: {
          streetLine1: state.response.storeDetail.streetLine1 || "",
          postcode: state.response.storeDetail.postcode || "",
          countryCode: state.response.storeDetail.countryId || "",
          city: state.response.storeDetail.city || "",
        },
        image: state.response.storeDetail.logo,
        url: storeURL,
        telephone: state.response.storeDetail.contactInfo.number,
        openingHours: state.response.storeDetail.openingHours as
          | string
          | string[],
      };
    }

    return null;
  }, [state.response?.storeDetail, storeURL]);

  // Early return after ALL hooks have been called
  if (state.isLoading) {
    return <FooterSkeleton />;
  }

  if (state.error) {
    return null;
  }

  if (!state.response) {
    return null;
  }

  return (
    <>
      {state.response?.storeDetail && (
        <SiteLinksSearchboxSchema
          siteUrl={storeURL}
          searchUrl={ROUTES.CATEGORY_SEARCH}
        />
      )}

      {state.response?.storeDetail &&
        isValidRouteToShowOrganizationSchema &&
        organizationSchemaData && (
          <OrganizationSchema storeDetail={organizationSchemaData} />
        )}

      {localBusinessSchemaData && isValidRouteToShowOrganizationSchema && (
        <LocalBusinessSchema business={localBusinessSchemaData} />
      )}

      {state.response?.staticLink && (
        <RenderHtml
          htmlContent={state.response.staticLink}
          components={components}
        />
      )}

      {Boolean(cookieConsentSettings.cookieRestrictionMode) && (
        <CookieConsent
          acceptButtonText={localization.cookieConsent.acceptAll}
          rejectButtonText={localization.cookieConsent.rejectAll}
          showRejectButton={false}
          cookieName="user_allowed_save_cookie"
          bodyText={state.response?.cookieBlock ?? ""}
          LinkComponent={Link}
          ImageComponent={Image}
          storeURL={storeURL}
          cookieConsentSettings={cookieConsentSettings}
          delayMs={5000}
          cookieAccepted="1"
          cookieRejected="0"
          localDomains={localDomains}
        />
      )}

      <FooterScripts html={settings?.data?.miscellaneous?.footer ?? ""} />
    </>
  );
};

export default Footer;
