import { fetchStaticBlock } from "@/actions/widget";
import { WidgetAPI } from "headless-api-wrapper-types";
import RenderHtml from "../RenderHtml";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";
import { getLocaleDictionary } from "@/utils/dictionaries";

const Footer = async () => {
  const lDic = await getLocaleDictionary();
  const response: WidgetAPI.GetFooterInfoResult = await fetchStaticBlock(
    "footerBlock"
  );

  const components = {
    FooterStoreDetails: response.storeDetail ? (
      <FooterStoreDetails storeDetail={response.storeDetail} />
    ) : (
      <></>
    ),
    FooterNewsLetterSubscription: (
      <FooterNewsLetterSubscription
        localization={{
          newsLetterSuccess: lDic.messages.newsletter.success,
          invalidEmail: lDic.errors.email.invalid,
          newsLetterError: lDic.messages.newsletter.error,
          emailPlaceHolder: lDic.placeholders.email,
          subscribe: lDic.general.subscribe
        }}
      />
    ),
  };

  return (
    response.staticLink && (
      <RenderHtml htmlContent={response.staticLink} components={components} />
    )
  );
};

export default Footer;
