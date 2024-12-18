import { WidgetAPI } from "headless-api-wrapper-types";
import Link from "next/link";
interface FooterStoreDetailsProps {
  storeDetail: WidgetAPI.StoreDetail;
}

const FooterStoreDetails = ({ storeDetail }: FooterStoreDetailsProps) => {
  return (
    <div className="w-full md:w-1/2 4xl:w-[320px]">
      <div className="mb-8 md:mb-0">
        {/* <div className="logo">
          <Link href="/" passHref>
            <Image
              src={storeDetail.logo.image}
              width="172"
              height="47"
              alt={storeDetail.logo.imageAlt ?? ""}
              title={storeDetail.logo.imageAlt ?? ""}
            />
          </Link>
        </div> */}
        <div className="4xl:max-w-64 flex flex-col">
          <address className="text-white not-italic mt-8">
            {[
              storeDetail.streetLine1,
              storeDetail.city,
              storeDetail.postcode,
              storeDetail.countryId,
            ]
              .filter(Boolean)
              .join(", ")}
          </address>
          <h6>
            <Link
              href={`tel:${storeDetail.contactInfo?.number}`}
              title={storeDetail.contactInfo?.number ?? ""}
              className="text-[28px] leading-9 my-2 font-bold text-primary block w-fit"
            >
              {storeDetail.contactInfo?.number}
            </Link>
          </h6>
          <Link
            href={`mailto:${storeDetail.contactInfo?.email}`}
            title={storeDetail.contactInfo?.email ?? ""}
            className="text-white block w-fit"
          >
            {storeDetail.contactInfo?.email}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FooterStoreDetails;
