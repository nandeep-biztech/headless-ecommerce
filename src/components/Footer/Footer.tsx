import { fetchStaticBlock } from "@/actions/widget";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";
import OrganizationSchema from "@/Schema/OrganizationSchema";
import { headers } from "next/headers";
import { ROUTES } from "@/constants/route";
import SiteLinksSearchboxSchema from "@/Schema/SiteLinksSearchboxSchema";
import { getCurrentStoreURL } from "@/utils/store";
import RenderHtml from "../RenderHtml";

const Footer = async () => {
  const response = await fetchStaticBlock("footerBlock");
  if (!response) return null;
  const storeURL = await getCurrentStoreURL();
  const headersList = await headers();
  const currentPath = headersList.get("x-current-path") ?? "";
  const isValidRouteToShowOrganizationSchema =
    currentPath === ROUTES.HOME || currentPath === ROUTES.CONTACT_US;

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
    </>
  );
};

export default Footer;
