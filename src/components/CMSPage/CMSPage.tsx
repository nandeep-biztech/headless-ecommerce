"use client";

import { API_ROUTES } from '@/constants/apiRoutes';
import { fetchClient } from '@/lib/fetchClient';
import { CmsPageAPI } from 'headless-api-wrapper-types';
import React, { useEffect, useState } from 'react'
import RenderHtml from '../RenderHtml';
import { HeadingElement } from 'headless-ui-components/Utilities';
import { useLocalization } from '@/contexts/LocalizationContext';
import { BreadcrumbItem } from '@/types/productList.types';
import Link from 'next/link';
import { useSEODetails } from '@/hooks/useSEODetails';
import CMSPageSkeleton from './CMSPageSkeleton';
import { Breadcrumb } from 'headless-ui-components/Utilities/Breadcrumb';


const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const CMSPage = ({ urlKey }: { urlKey: string }) => {
  const { storeURL, localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const [pageDetail, setPageDetail] = useState<
    CmsPageAPI.CmsPageResponse["data"]
  >({} as CmsPageAPI.CmsPageResponse["data"]);
  const [pageTitle, setPageTitle] = useState<string>();
  const [isCMSPageLoading, setIsCMSPageLoading] = useState<boolean>(true);
  const getBreadcrumbItems = () => {
    const { home } = localization.general;
    const categoryItems: BreadcrumbItem[] = [{ label: pageTitle || urlKey }];

    return [{ label: home, href: storeURL }, ...categoryItems];
  };
  useEffect(() => {
    const fetchCMSPageData = async () => {
      try {
        const response: CmsPageAPI.CmsPageResponse = await fetchClient
          .endpoint(API_ROUTES.GET_CMS_PAGE_DETAILS)
          .get({ urlKey });

        setPageDetail(
          response?.data ?? ({} as CmsPageAPI.CmsPageResponse["data"])
        );
        setPageTitle(response?.data?.title);
      } catch (error) {
        console.error("Error fetching category details:", error);
      } finally {
        setIsCMSPageLoading(false);
      }
    };

    fetchCMSPageData();
  }, [urlKey]);

  useEffect(() => {
    if (!isCMSPageLoading && pageDetail && Object.keys(pageDetail).length > 0) {
      setSEODetails({
        metaTitle: pageDetail?.metaTitle ?? pageTitle ?? "",
        metaDescription: pageDetail?.metaDescription ?? pageTitle ?? "",
        metaKeywords: pageDetail?.metaKeywords ?? pageTitle ?? "",
      });
    }
  }, [isCMSPageLoading, pageDetail, pageTitle, setSEODetails]);

  return (
    <>
      {isCMSPageLoading ? (<CMSPageSkeleton />) : (
        <>
          <Breadcrumb LinkComponent={BreadcrumbLink} items={getBreadcrumbItems()} />
          <HeadingElement
            type='h1'
            titleClass='text-center text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7'
          >
            {pageTitle}
          </HeadingElement>
          <RenderHtml htmlContent={pageDetail?.content ?? ""} />
        </>
      )}
    </>
  )
}

export default CMSPage
