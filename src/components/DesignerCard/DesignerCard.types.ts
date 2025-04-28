import { AccountAPI } from "headless-api-wrapper-types";
import { ComponentType } from "react";
import { ImageProps } from "next/image";
import { LinkProps } from "next/link";

export interface DesignerCardProps {
  design: AccountAPI.DesignItem;
  ImageComponent: ComponentType<ImageProps>;
  LinkComponent: ComponentType<LinkProps>;
  showDeleteButton: boolean;
  localization: {
    editDesignerButton: string;
    deleteDesignerButton: string;
  };
  defaultImagePath: string;
  imageWidth: number;
  imageHeight: number;
  onDeleteClick?: (designId: string) => void;
}