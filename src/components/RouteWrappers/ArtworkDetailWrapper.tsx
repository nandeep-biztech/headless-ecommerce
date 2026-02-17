'use client';
import dynamic from "next/dynamic";

const ArtworkDetailContainerWrapper = dynamic(
  () => import("@/headless-artist-marketplace/components/ArtworkDetailContainerWrapper"),
  {
    ssr: false,
  }
);

interface ArtworkDetailWrapperProps {
  brandUrlKey: string;
  artworkUrlKey: string;
}

export default function ArtworkDetailWrapper({
  brandUrlKey,
  artworkUrlKey,
}: ArtworkDetailWrapperProps) {
  return (
    <ArtworkDetailContainerWrapper
      urlKey={brandUrlKey}
      artworkUrlKey={artworkUrlKey}
    />
  );
}

