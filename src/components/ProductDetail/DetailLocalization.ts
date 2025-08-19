import { Dictionary } from "@/app/dictionaries/types";

export const productDetailLocalization = (localization: Dictionary) => ({
  inStock: localization.products.inStock,
  outOfStock: localization.products.outOfStock,
  required: localization.errors.general.required,
  maxLength: localization.errors.general.maxLength,
  allowedFiles: localization.errors.general.allowedFiles,
  invalidImageDimensions: localization.errors.general.invalidImageDimensions,
  invalidImage: localization.errors.general.invalidImage,
  addToCart: localization.products.cart,
  updateCart: localization.products.updateCart,
  addToWishlist: localization.products.addToWishlist,
  updateWishlist: localization.products.updateWishlist,
  addingToWishlist: localization.products.addingToWishlist,
  updatingToWishlist: localization.products.updatingToWishlist,
  add: localization.general.add,
  subtract: localization.general.subtract,
  socialMediaShare: localization.socialMediaShare,
  selectOptionToViewPrice: localization.messages.cart.selectOptionToViewPrice,
  invalidQuantityFormat: localization.messages.cart.invalidQuantityFormat,
  maxQuantityExceeded: localization.messages.cart.maxQuantityExceeded,
  minQuantityRequired: localization.messages.cart.minQuantityRequired,
  minimumQuantityToAddToCart:
    localization.messages.cart.minimumQuantityToAddToCart,
  exclTaxPriceTitle: localization.cart.exclTaxPriceTitle,
  printingMethods: localization.products.printingMethods,
  printLocation: localization.products.printLocation,
  printingMethod: localization.products.printingMethod,
  upload: localization.products.upload,
  price: localization.cart.price,
  removeImage: localization.general.removeImage,
  stockAvailable: localization.messages.cart.stockAvailable,
  printingRequired: localization.messages.cart.printingRequired,
  minRequired: localization.messages.cart.minRequired,
  maxAllowed: localization.messages.cart.maxAllowed,
  addToQuote: localization.products.quote,
  updateQuote: localization.products.updateQuote,
  buy: localization.products.buy,
  for: localization.products.for,
  eachAnd: localization.products.eachAnd,
  savePercentage: localization.products.savePercentage,
  minNumber: localization.errors.general.minNumber,
  designItButton: localization.products.designItButton,
  personalizeItButton: localization.products.personalizeItButton,
});

export const reviewFormLocalization = (localization: Dictionary) => ({
  youAreReviewingText: localization.customer.reviews.youAreReviewingText,
  yourRatingText: localization.customer.reviews.yourRatingText,
  reviewsTabTitle: localization.customer.reviews.title,
  headingText: localization.general.customerReviews,
  noReview: localization.products.noReview,
  prevLabel: localization.pagination.prevLabel,
  nextLabel: localization.pagination.nextLabel,
  descriptionTabTitle: localization.general.descriptionTabTitle,
  additionalInformationTabTitle:
    localization.general.additionalInformationTabTitle,
  noAdditionalInformationAvailable:
    localization.products.noAdditionalInformationAvailable,
});

export const reviewFormErrorLocalization = (localization: Dictionary) => ({
  firstNameRequired: localization.errors.firstName.required,
  summaryRequired: localization.errors.summary.required,
  reviewDetailRequired: localization.errors.reviewDetail.required,
  ratingRequired: localization.errors.rating.required,
  maxLengthMessage: localization.errors.general.maxLength,
});
