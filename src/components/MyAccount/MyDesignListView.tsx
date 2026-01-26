"use client";

import { AccountAPI, ProductAPI } from 'headless-api-wrapper-types';
import { DesignerCard } from "headless-ui-components/DesignerTool/DesignerCard";
import React, { useCallback } from "react";
import Image from 'next/image';
import { DEFAULT_IMAGE_PATH } from '@/constants';
import { usePagination } from '@/hooks/usePagination';
import { Pagination } from 'headless-ui-components/Utilities';
import {
  designerCardLocalization,
  paginationLocalization,
} from "./myDesignLocalization";
import { useLocalization } from '@/contexts/LocalizationContext';
import MyDesignListViewSkeletonLoader from './MyDesignListViewSkeletonLoader';
import { useDesignerTool } from '@/hooks/useDesignerTool';

interface Props {
  currentPage: number;
  designs: AccountAPI.DesignItem[];
  pagination: ProductAPI.Pagination | object;
  isLoading: boolean;
  handlePageChange: (page: number) => void;
  handleDesignDelete: (designId: string) => Promise<boolean>;
}

const MyDesignListView = ({
  currentPage,
  designs,
  pagination,
  isLoading,
  handlePageChange,
  handleDesignDelete,
}: Props) => {
  const { localization } = useLocalization();
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool();

  const handleDeleteClick = (designId: string) => {
    return handleDesignDelete(designId);
  };

  const { totalPages } = usePagination({
    currentPage,
    defaultValue: "limit" in pagination ? pagination.limit : 10,
    total: "total" in pagination ? pagination.total : 0,
  });

  const handleDesignItClick = useCallback((design: AccountAPI.DesignItem) => {
    const requiredDesignerData = {
      productDetails: {
        id: "",
        designLink: design.designLink ?? "",
        configurableProductLinks: [],
        customOptions: [],
      },
      formData: {
        qty: 1,
        options: [],
        attributes: [],
        printingMethod: [],
      },
    };
    const { designerLink, designerToolData } =
      setUpDesignerData(requiredDesignerData);
    redirectToDesignerTool(designerLink, designerToolData);
  }, []);

  return (
    <div>
      {isLoading ? (
        <MyDesignListViewSkeletonLoader />
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {designs?.map((design) => (
              <DesignerCard
                key={design.designId}
                design={design}
                ImageComponent={Image}
                showDeleteButton={design.isDelete}
                localization={designerCardLocalization(localization)}
                defaultImagePath={DEFAULT_IMAGE_PATH}
                imageWidth={200}
                imageHeight={200}
                onDeleteClick={handleDeleteClick}
                handleDesignItClick={handleDesignItClick}
                confirmDialogConfig={{
                  title: localization.dialogs.confirmation,
                  message: localization.dialogs.confirmationMessage.replace(
                    "{type}",
                    localization.customer.account.design
                  ),
                  confirmButtonTitle: localization.general.yes,
                  cancelButtonTitle: localization.general.no,
                  confirmButtonClassName: "btn btn-danger",
                  cancelButtonClassName: "btn btn-common",
                }}
              />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                localization={{
                  prevLabel: paginationLocalization(localization).prevLabel,
                  nextLabel: paginationLocalization(localization).nextLabel,
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyDesignListView
