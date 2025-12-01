import { Dictionary } from "headless-api-wrapper-types";

export const designerCardLocalization = (localization: Dictionary) => ({
  editDesignerButton: localization.products.editDesignIt,
  deleteDesignerButton: localization.products.deleteDesignIt,
});

export const deleteDesignerLocalization = (localization: Dictionary) => ({
  cancelTitle: localization.general.cancel,
  yesTitle: localization.general.yes,
  designDeleteTitle: localization.dialogs.confirmation,
  designDeleteDescription: localization.dialogs.confirmationMessage.replace(
    "{type}",
    localization.customer.account.design
  ),
  designDeleteSuccess: localization.general.success,
  designDeleteError: localization.general.error,
});

export const paginationLocalization = (localization: Dictionary) => ({
  prevLabel: localization.pagination.prevLabel,
  nextLabel: localization.pagination.nextLabel,
});
