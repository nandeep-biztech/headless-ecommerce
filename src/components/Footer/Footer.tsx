import { fetchStaticBlock } from "@/actions/widget";
import RenderHtml from "../RenderHtml";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";
import { getLocaleDictionary } from "@/utils/dictionaries";

const Footer = async () => {
  const lDic = await getLocaleDictionary();
  const response = await fetchStaticBlock("footerBlock");
  if (!response) return null;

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
          subscribe: lDic.general.subscribe,
        }}
      />
    ),
    FooterCopyRightText: response.copyrightDetails ?? "",
  };

  return (
    response.staticLink && (
      <RenderHtml htmlContent={response.staticLink} components={components} />
    )
  );
};

export default Footer;
