"use client";

import { AccountAPI, ProductAPI } from 'headless-api-wrapper-types';
import { DesignerCard } from "headless-ui-components/DesignerTool/DesignerCard";
import React, { useState } from 'react';
import Image from 'next/image';
import { DEFAULT_IMAGE_PATH } from '@/constants';
import Link from 'next/link';
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { Button } from 'headless-ui-components/Utilities/Button';
import { usePagination } from '@/hooks/usePagination';
import { Pagination } from 'headless-ui-components/Utilities';
import { deleteDesignerLocalization, designerCardLocalization, paginationLocalization } from './myDesignLocalization';
import { useLocalization } from '@/contexts/LocalizationContext';
import MyDesignListViewSkeletonLoader from './MyDesignListViewSkeletonLoader';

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
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const { localization } = useLocalization();

  const handleConfirmDelete = () => {
    if (selectedDesignId) {
      // Your delete logic here
      handleDesignDelete(selectedDesignId)
        .then((response) => {
          if (response){
            setIsDialogOpen(false);
            setSelectedDesignId(null);
          }
        });
    }
  };

  const handleDeleteClick = (designId: string) => {
    setSelectedDesignId(designId);
    setIsDialogOpen(true);
  };

  const { totalPages } = usePagination({
    currentPage,
    defaultValue: 'limit' in pagination ? pagination.limit : 10,
    total: 'total' in pagination ? pagination.total : 0,
  });

  return (
    <div>
      {isLoading ? (
          <MyDesignListViewSkeletonLoader />
        ) : (
          <>
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'>
              {designs?.map((design) => (
                <DesignerCard
                  key={design.designId}
                  design={design}
                  ImageComponent={Image}
                  LinkComponent={Link}
                  showDeleteButton={design.isDelete}
                  localization={designerCardLocalization(localization)}
                  defaultImagePath={DEFAULT_IMAGE_PATH}
                  imageWidth={200}
                  imageHeight={200}
                  onDeleteClick={handleDeleteClick}
                />
              ))}
              <AlertDialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <AlertDialog.Portal>
                  <AlertDialog.Overlay className="fixed inset-0 bg-black/70 data-[state=open]:animate-overlayShow data-[state=open]:z-[99]" />
                  <AlertDialog.Content className="fixed left-1/2 top-1/2 max-h-[85vh] w-[90vw] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-md bg-white p-5 shadow-[var(--shadow-6)] focus:outline-none data-[state=open]:animate-contentShow data-[state=open]:z-[99]">
                    <AlertDialog.Title className="m-0 text-lg xl:text-2xl font-semibold text-gray-800">
                      {deleteDesignerLocalization(localization).designDeleteTitle}
                    </AlertDialog.Title>
                    <AlertDialog.Description className="mb-12 mt-4 text-base leading-normal text-lightgray">
                      {deleteDesignerLocalization(localization).designDeleteDescription}
                    </AlertDialog.Description>
                    <div className="flex justify-end gap-2">
                      <AlertDialog.Cancel asChild>
                        <button className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]">
                          <span>{deleteDesignerLocalization(localization).cancelTitle}</span>
                        </button>
                      </AlertDialog.Cancel>
                      <AlertDialog.Action asChild>
                        <Button
                          title={deleteDesignerLocalization(localization).yesTitle}
                          className="btn-common btn-primary uppercase"
                          onClick={handleConfirmDelete}
                        >
                          <span>{deleteDesignerLocalization(localization).yesTitle}</span>
                        </Button>
                      </AlertDialog.Action>
                    </div>
                  </AlertDialog.Content>
                </AlertDialog.Portal>
              </AlertDialog.Root>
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
  )
}

export default MyDesignListView
