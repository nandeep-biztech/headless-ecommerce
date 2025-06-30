import { Dictionary } from "@/app/dictionaries/types";

export const designerCardLocalization = (localization: Dictionary) => ({
  editDesignerButton: localization.products.editDesignIt,
  deleteDesignerButton: localization.products.deleteDesignIt,
});

export const deleteDesignerLocalization = (localization: Dictionary) => ({
  cancelTitle: localization.general.cancel,
  yesTitle: localization.general.yes,
  designDeleteTitle: localization.products.designDeleteTitle,
  designDeleteDescription: localization.products.designDeleteDescription,
  designDeleteSuccess: localization.products.designDeleteSuccess,
  designDeleteError: localization.general.error,
});

export const paginationLocalization = (localization: Dictionary) => ({
  prevLabel: localization.pagination.prevLabel,
  nextLabel: localization.pagination.nextLabel,
});