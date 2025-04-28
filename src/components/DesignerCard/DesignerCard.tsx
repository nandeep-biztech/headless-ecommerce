import React from 'react';
import { DesignerCardProps } from './DesignerCard.types';
import { ProductImage } from 'headless-ui-components/Product';
import { Button } from 'headless-ui-components/Utilities/Button';

const DesignerCard = ({
  design,
  ImageComponent,
  LinkComponent,
  showDeleteButton = false,
  localization = {
    editDesignerButton: "Edit Design",
    deleteDesignerButton: "Delete Design",
  },
  defaultImagePath,
  imageWidth = 200,
  imageHeight = 200,
  onDeleteClick,
}: DesignerCardProps) => {
  return (
    <div
      className="mb-4 p-6 relative rounded-lg bg-graybg group overflow-hidden transition duration-100 ease-in hover:bg-zinc-200 cursor-pointer">
      <ProductImage
        showImageSlider={false}
        mediaGalleryEntries={[]}
        imageUrl={design.image}
        ImageComponent={ImageComponent}
        name="Design"
        imageWidth={imageWidth}
        imageHeight={imageHeight}
        defaultImagePath={defaultImagePath}
        disableProductNavigation={false}
        cardTheme="default"
      />
      <div
        className="absolute top-3 right-3  xl:right-0 transition-all duration-300 ease-in xl:group-hover:right-3 group/wishlist opacity-100 xl:opacity-0 xl:group-hover:opacity-100"
      >
        <LinkComponent
          title={localization.editDesignerButton}
          className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
          href={design.designLink}
        >
          <i className="text-sm fa-solid fa-pencil transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
        </LinkComponent>
      </div>
      {showDeleteButton && onDeleteClick && (
        <div
          className="absolute top-14 right-3 xl:right-0 transition-all duration-300 ease-in xl:group-hover:right-3 group/wishlist opacity-100 xl:opacity-0 xl:group-hover:opacity-100"
        >
          <Button
            title={localization.deleteDesignerButton}
            className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
            onClick={() => onDeleteClick(design.designId)}
          >
            <i className="text-sm fa-solid fa-trash-can transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
          </Button>
        </div>
      )}
    </div>
  )
}

export default DesignerCard
