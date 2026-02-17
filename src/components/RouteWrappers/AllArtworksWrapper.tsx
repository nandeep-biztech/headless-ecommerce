'use client';
import dynamic from "next/dynamic";

const AllArtworksContainerWrapper = dynamic(
  () => import("@/headless-artist-marketplace/components/AllArtworksContainerWrapper"),
  {
    ssr: false,
  }
);

export default function AllArtworksWrapper() {
  return <AllArtworksContainerWrapper />;
}

