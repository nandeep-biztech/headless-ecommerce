"use client";

import { fetchStaticBlock } from "@/actions/widget";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";
import OrganizationSchema from "@/Schema/OrganizationSchema";
import { ROUTES } from "@/constants/route";
import SiteLinksSearchboxSchema from "@/Schema/SiteLinksSearchboxSchema";
import RenderHtml from "../RenderHtml";
import { useEffect, useState } from "react";
import { WidgetAPI, SettingsAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";
import { CookieConsent } from "headless-ui-components/Utilities";
import { parseTags, parseScriptTag, parseLinkTag } from "@/utils/helpers";
import Link from "next/link";
import Image from "next/image";
import { useSetting } from "@/contexts/SettingContext";

interface FooterProps {
  settings?: SettingsAPI.SettingsResponse;
  localDomains?: string[];
}

const Footer = ({ settings, localDomains }: FooterProps) => {
  const [response, setResponse] =
    useState<WidgetAPI.GetFooterInfoResult | null>(null);
  const [currentPath, setCurrentPath] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { storeURL, localization } = useLocalization();
  const { cookieConsentSettings } = useSetting();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const footerResponse = await fetchStaticBlock("footerBlock");

        setResponse(footerResponse);
        setCurrentPath(window.location.pathname);
      } catch (error) {
        console.error("Error fetching footer data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading || !response) return null;

  const isValidRouteToShowOrganizationSchema =
    currentPath === ROUTES.HOME || currentPath === ROUTES.CONTACT_US;

  // Parse footer scripts and links from settings
  const { scripts: footerScripts, links: footerLinks } = parseTags(
    settings?.data?.miscellaneous?.footer ?? ""
  );

  const components = {
    FooterStoreDetails: response.storeDetail ? (
      <FooterStoreDetails
        storeDetail={response.storeDetail}
        storeURL={storeURL}
      />
    ) : (
      <></>
    ),
    FooterNewsLetterSubscription: <FooterNewsLetterSubscription />,
    FooterCopyRightText: response.copyrightDetails ?? "",
  };

  return (
    <>
      {response.storeDetail && (
        <SiteLinksSearchboxSchema
          storeDetails={response.storeDetail}
          searchPath={ROUTES.CATEGORY_SEARCH}
        />
      )}
      {response.storeDetail && isValidRouteToShowOrganizationSchema && (
        <OrganizationSchema
          storeDetail={response.storeDetail}
          socialProfiles={[]} // TODO: Add social profiles
        />
      )}
      {response.staticLink && (
        <RenderHtml htmlContent={response.staticLink} components={components} />
      )}
      {Boolean(cookieConsentSettings.cookieRestrictionMode) && (
        <CookieConsent
          acceptButtonText={localization.cookieConsent.acceptAll}
          rejectButtonText={localization.cookieConsent.rejectAll}
          showRejectButton={false}
          cookieName="user_allowed_save_cookie"
          bodyText={response.cookieBlock ?? ""}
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
      {/* Footer Scripts and Links */}
      {footerLinks.map((link, index) => {
        const parsedLink = parseLinkTag(link);
        const { attributes } = parsedLink;

        return <link key={`footer-link-${index}`} {...attributes} />;
      })}
      {footerScripts.map((script, index) => {
        const parsedScript = parseScriptTag(script);
        const { attributes, content } = parsedScript;

        if (attributes.src) {
          return <script key={`footer-script-${index}`} {...attributes} />;
        } else if (content) {
          return (
            <script
              key={`footer-script-${index}`}
              {...attributes}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          );
        }
        return null;
      })}
    </>
  );
};

export default Footer;
