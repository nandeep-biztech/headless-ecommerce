import { useLocalization } from "@/contexts/LocalizationContext";
import { useCallback } from "react";
import Cookies from "js-cookie";
import {
  CanvasResizingOptionFormData,
  CartAPI,
  CartWishListFormData,
  PrintingMethodFormData,
  ProductAPI,
} from "headless-api-wrapper-types";
import {
  ProductFormattedPrices,
  ProductPrices,
} from "@/components/ProductDetail/ProductDetail.types";

interface DesignerToolData {
  id: string;
  product: string;
  item: string;
  qty: string;
  store_id: string;
  currency_code: string;
  referral_url: string;
  [key: string]: string | string[];
}

interface ConfigurableProduct {
  id: string;
  sku: string;
  isPdEnable: boolean;
  designLink: string;
}

interface ProductDetails {
  id: string;
  designLink: string;
  configurableProductLinks: ProductAPI.ConfigurableProductLinks[] | [];
  customOptions: ProductAPI.ProductOption[] | [];
  templateId?: number;
}

interface DesignerDataInput {
  productDetails: ProductDetails;
  formData: CartWishListFormData;
  configurableProduct?: ConfigurableProduct;
  qtyEnabledAttribute?: boolean;
  cartFormDataForFormBasedOptions?: {
    cart_data: {
      item_id: string;
      options: {
        design_id: string;
        custom_view: boolean;
        isFormBased?: boolean;
        label: string;
        value: string;
        code: string;
      }[];
      product_id: string;
    };
    item: string;
  };
  sumOfOptionsPrice?: number;
}

interface DesignerDataOutput {
  designerLink: string;
  designerToolData: DesignerToolData;
}

interface ValueObj {
  title: string;
  sortOrder: number;
  price: number;
  priceType: string;
  optionTypeId: number;
}

/**
 * Hook for handling designer tool functionality
 */
const useDesignerTool = (
  getPriceByQtyAndAttributes?: (
    enteredQty: number | null,
    customOptionFormValues: CartAPI.AddToCartOption[],
    attributeFormValues: CartWishListFormData["attributes"],
    printingMethodFormValues: PrintingMethodFormData[],
    canvasResizingOptionFormValues: CanvasResizingOptionFormData,
    matchingVariant?: ProductAPI.ConfigurableProductLinks,
    shouldReturnFormattedPrice?: boolean
  ) => ProductPrices | ProductFormattedPrices
) => {
  const { storeDetails } = useLocalization();

  /**
   * Creates and submits a form to redirect to the designer tool
   */
  const redirectToDesignerTool = useCallback(
    (designerLink: string, designerToolData: DesignerToolData) => {
      try {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = designerLink;

        Object.entries(designerToolData).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = Array.isArray(value) ? value.join(",") : value;
          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
      } catch (error) {
        console.error("Error redirecting to designer tool:", error);
      }
    },
    []
  );

  /**
   * Processes custom options data from form data
   */
  const processCustomOptions = (
    options: CartWishListFormData["options"]
  ): Record<string, string | string[]> => {
    const customOptionsData: Record<string, string | string[]> = {};
    if (!options) return customOptionsData;

    Object.entries(options).forEach(([_, option]) => {
      customOptionsData[`options[${option.optionId}]`] = Array.isArray(
        option.optionValue
      )
        ? option.optionValue.join(",")
        : option.optionValue;
    });

    return customOptionsData;
  };

  /**
   * Process printing method data from form data
   */
  const processPrintingMethod = (
    printingMethod: CartWishListFormData["printingMethod"]
  ): Record<string, string | string[]> => {
    const printingMethodData: Record<string, string | string[]> = {};
    if (!printingMethod) return printingMethodData;

    // Add design-area-select for each enabled printing method
    printingMethod.forEach(
      (_, index) => (printingMethodData[`design-area-select[${index}]`] = "on")
    );

    // Add printinglocation
    if (printingMethod[0]?.name) {
      printingMethodData["printinglocation"] = printingMethod[0]?.name;
    }

    // Add selected_data
    const selectedData = printingMethod.map((method) => ({
      designAreaId: method.designAreaId,
      location_name: method.location,
      fileUpload: null,
      printing_method: {
        PrintingMethodId: method.id,
        PrintingMethodName: method.name,
        price: (method.price ?? "").toString(),
      },
    }));

    if (selectedData.length > 0) {
      printingMethodData["selected_data"] = btoa(JSON.stringify(selectedData));
    }

    // Add total_price_pl
    const totalPrice = printingMethod.reduce(
      (sum, method) => sum + Number(method.price),
      0
    );
    if (totalPrice > 0) {
      printingMethodData["total_price_pl"] = totalPrice.toString();
    }

    return printingMethodData;
  };

  /**
   * Processes canvas resizing option data from form data
   */
  const processCanvasResizingOptions = (
    canvasResizingOption: CartWishListFormData["canvasResizingOption"]
  ): Record<string, string | string[]> => {
    const canvasResizingData: Record<string, string | string[]> = {};
    if (!canvasResizingOption) return canvasResizingData;

    canvasResizingData["canvas_resize_op_id"] =
      canvasResizingOption.optionId.toString();
    canvasResizingData["canvas-resize-template"] =
      canvasResizingOption.template;
    canvasResizingData["canvas-resize-width"] = (
      canvasResizingOption.width ?? 0
    ).toString();
    canvasResizingData["canvas-resize-height"] = (
      canvasResizingOption.height ?? 0
    ).toString();
    canvasResizingData["canvas-resize-unit"] = canvasResizingOption.unit;
    canvasResizingData["custom_size_price"] =
      canvasResizingOption.price.toString();

    return canvasResizingData;
  };

  /**
   * Processes variant-wise quantity data
   */
  const processAttributeVariantWiseQty = (
    userSelectedData: CartWishListFormData,
    qtyEnabledAttribute: boolean,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[] | [],
    customOptions: ProductAPI.ProductOption[] | []
  ): Record<string, string | string[]> => {
    const attributes = userSelectedData.attributes;
    const selectedCustomOptions = userSelectedData.options;
    const attributeData: Record<string, string | string[]> = {};
    if (!attributes) return attributeData;
    Object.entries(attributes).forEach(([_, attribute]) => {
      attributeData[`super_attribute[${attribute.optionId}]`] = attribute.qty
        ? Object.values(attribute.qty).join(",")
        : attribute.optionValue;

      if (attribute.productId) {
        attributeData[`product_ids`] = Object.values(attribute.productId).join(
          ","
        );
      }
    });

    if (qtyEnabledAttribute) {
      const variantWiseQty: Record<
        string,
        { qty: number; supper_attribute: Record<string, string> }
      > = {};
      const variantWiseQtyDetails: Array<{
        id: string;
        price: number;
        quantity: number;
        totalprice: number;
      }> = [];
      const variantAttribute = Object.values(attributes).find(
        (attr) => attr.productId && attr.qty
      );

      if (
        variantAttribute?.productId &&
        variantAttribute.qty &&
        configurableProductLinks
      ) {
        Object.entries(variantAttribute.productId).forEach(
          ([optionValue, productId]) => {
            const configurableProductLinksData = Array.isArray(
              configurableProductLinks
            )
              ? configurableProductLinks.find(
                  (link) => link.productId == String(productId)
                )
              : null;
            let configurableProductPrices = null;
            if (configurableProductLinksData && getPriceByQtyAndAttributes) {
              configurableProductPrices = getPriceByQtyAndAttributes(
                variantAttribute.qty?.[optionValue] ?? 0,
                [],
                [],
                [],
                {} as CanvasResizingOptionFormData,
                configurableProductLinksData,
                false
              );
            }
            const supperAttribute: Record<string, string> = {};
            Object.entries(attributes).forEach(([_, attr]) => {
              supperAttribute[attr.optionId] =
                attr.optionId === variantAttribute.optionId
                  ? optionValue
                  : Array.isArray(attr.optionValue)
                  ? attr.optionValue[0]
                  : attr.optionValue;
            });

            variantWiseQty[productId] = {
              qty: Number(variantAttribute.qty?.[optionValue]) ?? 1,
              supper_attribute: supperAttribute,
            };

            // Prepare the details array
            if (configurableProductLinksData && configurableProductPrices) {
              variantWiseQtyDetails.push({
                id: String(productId),
                price: Number(configurableProductLinksData.basePrice),
                quantity: Number(variantAttribute.qty?.[optionValue] ?? 0),
                totalprice: Number(configurableProductPrices.discountedPrice),
              });
            }
          }
        );
      }

      const customoptionprice: Array<{ id: string; price: number }> = [];
      if (customOptions && Array.isArray(customOptions)) {
        Object.entries(selectedCustomOptions).forEach(([_, option]) => {
          const optionId = option.optionId;
          const optionValue = Array.isArray(option.optionValue)
            ? option.optionValue[0]
            : option.optionValue;
          const optionObj = customOptions.find(
            (opt: ProductAPI.ProductOption) =>
              String(opt.optionId) === String(optionId)
          );
          const valueObj = optionObj?.values?.find(
            (val: ValueObj) => String(val.optionTypeId) === String(optionValue)
          );
          if (optionObj && valueObj) {
            customoptionprice.push({
              id: `options[${optionId}][]##${optionValue}`,
              price: Number(valueObj.price),
            });
          }
        });
      }
      const total_price = {
        productprice: variantWiseQtyDetails,
        customoptionprice,
        printingprice: [],
      };

      attributeData["variant_wise_qty"] = btoa(JSON.stringify(variantWiseQty));
      attributeData["total_price"] = JSON.stringify(total_price);
    }

    return attributeData;
  };

  /**
   * Sets up designer data for the product
   */
  const setUpDesignerData = ({
    productDetails,
    formData,
    configurableProduct,
    cartFormDataForFormBasedOptions,
    qtyEnabledAttribute = false,
    sumOfOptionsPrice = 0,
  }: DesignerDataInput): DesignerDataOutput => {
    try {
      let designerLink = productDetails.designLink;
      const designerToolData: DesignerToolData = {
        id: productDetails.id,
        product: productDetails.id,
        item: cartFormDataForFormBasedOptions?.item ?? productDetails.id,
        qty: formData.qty.toString(),
        store_id: btoa(storeDetails?.storeId?.toString() ?? ""),
        currency_code: btoa(Cookies.get("CURRENT_CURRENCY") ?? ""),
        referral_url: window.location.href,
        ...(productDetails.templateId
          ? {
              template_id: productDetails.templateId.toString(),
            }
          : {}),
        ...(cartFormDataForFormBasedOptions
          ? {
              cart_data: btoa(
                JSON.stringify([cartFormDataForFormBasedOptions.cart_data])
              ),
            }
          : {}),
        ...(sumOfOptionsPrice
          ? {
              options_price: sumOfOptionsPrice.toString(),
            }
          : {}),
      };

      // Process custom options
      Object.assign(designerToolData, processCustomOptions(formData.options));

      // Process printing method
      Object.assign(
        designerToolData,
        processPrintingMethod(formData.printingMethod)
      );

      // Process canvas resizing options
      Object.assign(
        designerToolData,
        processCanvasResizingOptions(formData.canvasResizingOption)
      );

      // Process attributes if they exist
      if (formData.attributes && configurableProduct) {
        designerLink = configurableProduct.designLink;
        designerToolData.id = configurableProduct.id.toString();
        designerToolData.product = configurableProduct.id.toString();
        designerToolData.item =
          cartFormDataForFormBasedOptions?.item ??
          configurableProduct.id.toString();

        Object.assign(
          designerToolData,
          processAttributeVariantWiseQty(
            formData,
            qtyEnabledAttribute,
            productDetails.configurableProductLinks,
            productDetails.customOptions
          )
        );
      }

      console.log("designerToolData", designerToolData);
      return {
        designerLink,
        designerToolData,
      };
    } catch (error) {
      console.error("Error setting up designer data:", error);
      throw error;
    }
  };

  return {
    redirectToDesignerTool,
    setUpDesignerData,
  };
};

export { useDesignerTool };
