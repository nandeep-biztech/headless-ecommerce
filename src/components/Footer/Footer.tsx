import { fetchStaticBlock } from "@/actions/widget";
import { WidgetAPI } from "headless-api-wrapper-types";
import RenderHtml from "../RenderHtml";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";

const Footer = async () => {
  const response: WidgetAPI.GetFooterInfoResult = await fetchStaticBlock(
    "footerBlock"
  );

  const components = {
    FooterStoreDetails: response.storeDetail ? (
      <FooterStoreDetails storeDetail={response.storeDetail} />
    ) : <></>,
    FooterNewsLetterSubscription: <FooterNewsLetterSubscription />,
  };

  return (
    response.staticLink && (
      <RenderHtml htmlContent={response.staticLink} components={components}/>
    )
  );
};

export default Footer;
