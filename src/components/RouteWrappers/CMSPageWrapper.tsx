'use client';
import dynamic from "next/dynamic";

const CMSPage = dynamic(() => import("@/components/CMSPage/CMSPage"), {
  ssr: false,
});

interface CMSPageWrapperProps {
  urlKey: string;
}

export default function CMSPageWrapper({ urlKey }: CMSPageWrapperProps) {
  return <CMSPage urlKey={urlKey} />;
}

