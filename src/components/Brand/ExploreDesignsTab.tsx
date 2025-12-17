import AllArtworksContainerWrapper from "@/headless-artist-marketplace/components/AllArtworksContainerWrapper";
import { useSetting } from "@/contexts/SettingContext";

const ExploreDesignsTab = () => {
  const { artistMarketPlaceSettings } = useSetting();
  const brandPrefix = artistMarketPlaceSettings?.brandPrefix || "";

  return <AllArtworksContainerWrapper isBrandPage={true} brandPrefix={brandPrefix} />;
};

export default ExploreDesignsTab;
