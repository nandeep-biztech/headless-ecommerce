import { fetchStaticBlock } from "@/actions/widget";
import RenderHtml from "../RenderHtml";
import FooterStoreDetails from "./FooterStoreDetails";
import FooterNewsLetterSubscription from "./FooterNewsLetterSubscription";

const Footer = async () => {
  const response = await fetchStaticBlock("footerBlock");
  if (!response) return null;

  const components = {
    FooterStoreDetails: response.storeDetail ? (
      <FooterStoreDetails storeDetail={response.storeDetail} />
    ) : (
      <></>
    ),
    FooterNewsLetterSubscription: <FooterNewsLetterSubscription />,
    FooterCopyRightText: response.copyrightDetails ?? "",
  };

  return (
    response.staticLink && (
      <RenderHtml htmlContent={response.staticLink} components={components} />
    )
  );
};

export default Footer;
