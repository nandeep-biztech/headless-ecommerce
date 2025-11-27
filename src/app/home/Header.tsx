import Logo from "./Logo";
import { ROUTES } from "@/constants/route";
import SearchBar from "@/components/SearchBar";
import { WidgetAPI } from "headless-api-wrapper-types";
import Help from "./Help";
import HeaderRightContent from "./HeaderRightContent";
import { Store } from "@/types/common.types";

interface HeaderProps {
  headerData: WidgetAPI.GetHeaderInfoResponse;
  storeURL: string;
  storeConfigurations: Store[];
}

const Header = ({ headerData, storeURL, storeConfigurations }: HeaderProps) => {
  return (
    <>
      <div className="container mx-auto">
        <div className="top-header-content flex flex-wrap justify-between py-4 md:py-[22px]">
          <div className="w-full flex flex-wrap justify-between items-center">
            <Logo
              type="desktop"
              src={headerData?.data?.logo?.image ?? ""}
              homeLink={`${storeURL}${ROUTES.HOME}`}
              imageAlt={headerData?.data?.logo?.imageAlt ?? ""}
            />
            <SearchBar />
            <Help
              type="desktop"
              contactInfo={
                headerData?.data?.contactInfo ?? { number: "", email: "" }
              }
            />
            <HeaderRightContent
              headerData={headerData}
              storeConfigurations={storeConfigurations}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
