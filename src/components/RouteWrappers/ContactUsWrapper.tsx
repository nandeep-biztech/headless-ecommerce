'use client';
import dynamic from "next/dynamic";

const ContactUsPage = dynamic(() => import("@/components/CMSPage/ContactUsPage"), {
  ssr: false,
});

export default function ContactUsWrapper() {
  return <ContactUsPage />;
}

