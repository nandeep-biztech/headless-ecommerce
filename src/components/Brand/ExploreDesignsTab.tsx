import AllArtworksContainerWrapper from "@/headless-artist-marketplace/components/AllArtworksContainerWrapper";

const ExploreDesignsTab = ({ urlKey }: { urlKey: string }) => {
  return <AllArtworksContainerWrapper isBrandPage={true} urlKey={urlKey} />;
};

export default ExploreDesignsTab;
