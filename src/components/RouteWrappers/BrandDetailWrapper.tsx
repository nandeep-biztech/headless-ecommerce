'use client';
import dynamic from "next/dynamic";

const BrandDetailPage = dynamic(
  () => import("@/headless-artist-marketplace/components/BrandDetailPage"),
  {
    ssr: false,
  }
);

interface BrandDetailWrapperProps {
  urlKey: string;
}

export default function BrandDetailWrapper({ urlKey }: BrandDetailWrapperProps) {
  return <BrandDetailPage urlKey={urlKey} />;
}

