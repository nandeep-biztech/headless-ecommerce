import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useFormContext, FieldErrors } from "react-hook-form";
import { useEffect, useRef } from "react";
import { ProductAPI, QuoteAPI } from "headless-api-wrapper-types";
import {
  PrintingMethodFormData,
  ProductFormData,
  SelectedPrintingMethod,
} from "headless-ui-components/Cart/CartForm";
import {
  PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS,
  PRINTING_METHOD_FILE_ALLOWED_FILE_SIZE,
} from "@/constants";
import { Button } from "headless-ui-components/Utilities/Button";

interface PrintingMethodsProps {
  ImageComponent: React.ComponentType<any>;
  RFQEnabled: boolean;
  printingMethod: SelectedPrintingMethod;
  printingMethodLocations: ProductAPI.LocationWisePrintingMethod[];
  localization: {
    printingMethods: string;
    printLocation: string;
    printingMethod: string;
    upload: string;
    price: string;
    removeImage: string;
    selectPlaceholder: string;
    allowedFiles: string;
  };
  onPrintingMethodChange: (
    selectedPrintingMethod: PrintingMethodFormData[]
  ) => void;
  formatPrice: (price: number) => string;
  defaultValues: QuoteAPI.QuoteItemEditResult["locations"];
}

const PrintingMethods = ({
  ImageComponent,
  RFQEnabled,
  printingMethodLocations,
  localization,
  printingMethod,
  onPrintingMethodChange,
  formatPrice,
  defaultValues,
}: PrintingMethodsProps) => {
  const { formState, setValue, watch, setError, clearErrors } =
    useFormContext();
  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const errors: FieldErrors<ProductFormData> = formState.errors;

  const printingMethodValues: ProductFormData["printingMethod"] =
    watch("printingMethod");

  const hasSetDefaultValues = useRef(false);
  const previousDefaultValues = useRef(defaultValues);

  useEffect(() => {
    // Reset if defaultValues have changed significantly
    if (
      JSON.stringify(previousDefaultValues.current) !==
      JSON.stringify(defaultValues)
    ) {
      hasSetDefaultValues.current = false;
      previousDefaultValues.current = defaultValues;
    }

    // Only set default values once when component mounts or when defaultValues change
    if (hasSetDefaultValues.current || !defaultValues?.length) {
      return;
    }

    const printingMethodFormValues: PrintingMethodFormData[] = [];
    defaultValues.forEach((value) => {
      const selectedPrintingLocation = printingMethodLocations.find(
        (printingMethodLocation) =>
          printingMethodLocation.designAreaId === value.designAreaId
      );
      if (selectedPrintingLocation && value.printingMethodId) {
        const selectedPrintingMethod =
          selectedPrintingLocation.printingMethods.find(
            (printingMethod) =>
              printingMethod.printingMethodId === String(value.printingMethodId)
          );

        if (selectedPrintingMethod) {
          printingMethodFormValues.push({
            enabled: true,
            designAreaId: selectedPrintingLocation.designAreaId,
            location: selectedPrintingLocation.locationName,
            fileUpload: value.fileContent ? true : false,
            fileName: value.fileName,
            fileContent: value.fileContent,
            id: selectedPrintingMethod.printingMethodId,
            name: selectedPrintingMethod.printingMethodName,
            price: selectedPrintingMethod.price.toString() ?? null,
            allowExt: PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS,
            size: PRINTING_METHOD_FILE_ALLOWED_FILE_SIZE,
          });
        }
      }
    });

    if (printingMethodFormValues.length > 0) {
      setValue("printingMethod", printingMethodFormValues);
      hasSetDefaultValues.current = true;
    }
  }, [defaultValues, printingMethodLocations, setValue]);

  const handleCheckboxChange = (
    index: number,
    checked: boolean,
    printingMethod: ProductAPI.LocationWisePrintingMethod
  ) => {
    const existingValue = printingMethodValues?.[index];

    clearErrors(`printingMethod.${index}`);

    const updatedValue = checked
      ? {
          enabled: true,
          designAreaId: printingMethod.designAreaId,
          location: printingMethod.locationName,
          fileUpload: existingValue?.fileUpload || false,
          fileName: existingValue?.fileName || "",
          fileContent: existingValue?.fileContent || "",
          id: existingValue?.id || "",
          name: existingValue?.name || "",
          price: existingValue?.price?.toString() ?? null,
          allowExt: PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS,
          size: PRINTING_METHOD_FILE_ALLOWED_FILE_SIZE,
        }
      : { ...existingValue, enabled: false };

    setValue(`printingMethod.${index}`, updatedValue);

    const updatedPrintingMethods = printingMethodValues.map((value, idx) =>
      idx === index ? updatedValue : value
    );

    onPrintingMethodChange(updatedPrintingMethods);
  };

  const handlePrintingMethodChange = (
    index: number,
    selectedMethod: ProductAPI.PrintingMethod
  ) => {
    const existingValue = printingMethodValues?.[index];

    const updatedValue = {
      ...existingValue,
      id: selectedMethod.printingMethodId,
      name: selectedMethod.printingMethodName,
      price: selectedMethod.price?.toString() ?? null,
      allowExt: selectedMethod.allowExt,
      size: selectedMethod.size,
    };

    setValue(`printingMethod.${index}`, updatedValue);

    const updatedPrintingMethods = printingMethodValues.map((value, idx) =>
      idx === index ? updatedValue : value
    );

    onPrintingMethodChange(updatedPrintingMethods);
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileExtension = file.name.split(".").pop()?.toLowerCase();

    if (
      !fileExtension ||
      !PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS.includes(fileExtension)
    ) {
      setError(`printingMethod.${index}.fileUpload`, {
        type: "custom",
        message: localization.allowedFiles.replace(
          "{types}",
          PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS.join(", ") ?? ""
        ),
      });
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setValue(`printingMethod.${index}.fileUpload`, true); // Mark file as uploaded
        setValue(`printingMethod.${index}.fileName`, file.name); // Store file name
        setValue(`printingMethod.${index}.fileContent`, reader.result); // Store base64 content
      }
    };
  };

  const removeFile = (index: number) => {
    const existingValue = printingMethodValues?.[index];
    setValue(`printingMethod.${index}`, {
      ...existingValue,
      fileUpload: false,
      fileName: "",
      fileContent: "",
    });
  };

  const handleStandardPrintingMethodChange = (
    printingMethodOption: ProductAPI.PrintingMethod
  ) => {
    printingMethodLocations.forEach((printingMethodLocation, index) => {
      const existingValue = printingMethodValues?.[index];
      const updatedValue = {
        enabled: existingValue?.enabled || false,
        designAreaId: printingMethodLocation.designAreaId,
        location: printingMethodLocation.locationName,
        fileUpload: existingValue?.fileUpload || false,
        fileName: existingValue?.fileName || "",
        fileContent: existingValue?.fileContent || "",
        id: printingMethodOption.printingMethodId,
        name: printingMethodOption.printingMethodName,
        price: printingMethodOption.price?.toString() ?? null,
        allowExt: PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS,
        size: PRINTING_METHOD_FILE_ALLOWED_FILE_SIZE,
      };
      setValue(`printingMethod.${index}`, updatedValue);
      const updatedPrintingMethods = printingMethodValues.map((value, idx) =>
        idx === index ? updatedValue : value
      );
      onPrintingMethodChange(updatedPrintingMethods);
    });
  };

  const disabledClassName = "opacity-30 pointer-events-none";

  const standardPrintingMethodError =
    (Array.isArray(errors?.printingMethod) ? errors.printingMethod : [])
      .flatMap(({ id, name, price }) => [
        id?.message,
        name?.message,
        price?.message,
      ])
      .find(Boolean) || "";

  return (
    <div className="mb-5">
      <h4 className="md:text-lg mb-1.5">{localization.printingMethods}:</h4>
      {printingMethod === "standard_printing" && (
        <div className="mb-5">
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger
              title="Select option"
              className="select-dropdown w-full min-w-40"
            >
              <div className="flex justify-between items-center">
                <p className="text-lightgray">
                  {printingMethodValues?.[0]?.name ||
                    localization.selectPlaceholder.replace(
                      "{fieldName}",
                      localization.printingMethod
                    )}
                </p>
                <i className="fa-solid fa-chevron-down text-sm"></i>
              </div>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content
              className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
              align="center"
              sideOffset={2}
              style={{ minWidth: "var(--radix-popper-anchor-width)" }}
            >
              {printingMethodLocations[0].printingMethods.map(
                (printingMethodOption) => (
                  <DropdownMenu.Item
                    key={printingMethodOption.printingMethodId}
                    className="select-dropdown-item"
                    onSelect={() =>
                      handleStandardPrintingMethodChange(printingMethodOption)
                    }
                  >
                    {printingMethodOption.printingMethodName}
                  </DropdownMenu.Item>
                )
              )}
            </DropdownMenu.Content>
          </DropdownMenu.Root>
          {standardPrintingMethodError && (
            <p className="text-error">{standardPrintingMethodError}</p>
          )}
        </div>
      )}
      <div className="w-full overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="border-b-2 pb-2 px-2 leading-7 first:ps-0 last:pe-0">
                <p className="font-bold uppercase text-left text-nowrap">
                  {localization.printLocation}
                </p>
              </th>
              {printingMethod === "location_wise_printing" && (
                <th className="border-b-2 pb-2 px-2 leading-7 first:ps-0 last:pe-0">
                  <p className="font-bold uppercase text-left text-nowrap">
                    {localization.printingMethod}
                  </p>
                </th>
              )}
              {RFQEnabled && (
                <th className="border-b-2 pb-2 px-2 leading-7 first:ps-0 last:pe-0">
                  <p className="font-bold uppercase text-left text-nowrap">
                    {localization.upload}
                  </p>
                </th>
              )}
              <th className="border-b-2 pb-2 px-2 leading-7 first:ps-0 last:pe-0">
                <p className="font-bold uppercase text-left text-nowrap">
                  {localization.price}
                </p>
              </th>
            </tr>
          </thead>
          <tbody className="align-middle">
            {printingMethodLocations.map((printingMethodLocation, index) => (
              <tr key={printingMethodLocation.designAreaId}>
                <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b">
                  <div className="flex items-center gap-x-2">
                    <Checkbox.Root
                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                      checked={printingMethodValues?.[index]?.enabled === true}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          index,
                          Boolean(checked),
                          printingMethodLocation
                        )
                      }
                      id={`printing-method-${printingMethodLocation.designAreaId}`}
                      title={printingMethodLocation.locationName}
                    >
                      <Checkbox.Indicator>
                        <CheckIcon />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                    <div className="flex items-center gap-x-2">
                      {printingMethodLocation.thumbImage && (
                        <div className="h-[48px]">
                          <ImageComponent
                            src={printingMethodLocation.thumbImage}
                            height={48}
                            width={48}
                            alt={printingMethodLocation.locationName}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <p className="lg:text-lg text-lightgray">
                        {printingMethodLocation.locationName}
                      </p>
                    </div>
                  </div>
                </td>
                {printingMethod === "location_wise_printing" && (
                  <td
                    className={`py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b ${
                      printingMethodValues?.[index]?.enabled !== true
                        ? disabledClassName
                        : ""
                    }`}
                  >
                    <DropdownMenu.Root modal={false}>
                      <DropdownMenu.Trigger
                        title="Select option"
                        className="select-dropdown w-full min-w-40"
                      >
                        <div className="flex justify-between items-center">
                          <p className="text-lightgray">
                            {printingMethodValues?.[index]?.name ||
                              localization.selectPlaceholder.replace(
                                "{fieldName}",
                                localization.printingMethod
                              )}
                          </p>
                          <i className="fa-solid fa-chevron-down text-sm"></i>
                        </div>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Content
                        className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                        align="center"
                        sideOffset={2}
                        style={{ minWidth: "var(--radix-popper-anchor-width)" }}
                      >
                        {printingMethodLocation.printingMethods.map(
                          (printingMethodOption) => (
                            <DropdownMenu.Item
                              key={printingMethodOption.printingMethodId}
                              className="select-dropdown-item"
                              onSelect={() =>
                                handlePrintingMethodChange(
                                  index,
                                  printingMethodOption
                                )
                              }
                            >
                              {printingMethodOption.printingMethodName}
                            </DropdownMenu.Item>
                          )
                        )}
                      </DropdownMenu.Content>
                    </DropdownMenu.Root>
                    {errors.printingMethod?.[index]?.id && (
                      <p className="text-error">
                        {errors.printingMethod?.[index]?.id.message}
                      </p>
                    )}
                  </td>
                )}
                {RFQEnabled && (
                  <td
                    className={`py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b ${
                      printingMethodValues?.[index]?.enabled !== true
                        ? disabledClassName
                        : ""
                    }`}
                  >
                    {printingMethodValues?.[index]?.fileUpload ? (
                      <div className="flex items-center gap-x-2">
                        <div className="h-[48px]">
                          <ImageComponent
                            src={printingMethodValues?.[index]?.fileContent}
                            height={48}
                            width={48}
                            alt={printingMethodValues?.[index]?.fileName}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <Button
                          title={localization.removeImage}
                          onClick={() => removeFile(index)}
                        >
                          <i className="fa-solid fa-xmark text-lightgray"></i>
                        </Button>
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          ref={(el) => {
                            if (el) fileInputRefs.current[index] = el;
                          }}
                          className="hidden"
                          type="file"
                          name={`printingMethod.${index}.fileUpload`}
                          onChange={(e) => handleFileChange(e, index)}
                          accept={PRINTING_METHOD_FILE_ALLOWED_FILE_EXTENSIONS.map(
                            (ext) => `.${ext}`
                          ).join(",")}
                        />
                        <Button
                          title={localization.upload}
                          onClick={() => fileInputRefs.current[index]?.click()}
                        >
                          <i className="fa fa-solid fa-upload"></i>
                          <span className="underline underline-offset-2 ms-2">
                            {localization.upload}
                          </span>
                        </Button>
                      </div>
                    )}
                    {errors.printingMethod?.[index]?.fileUpload && (
                      <p className="text-error">
                        {errors.printingMethod?.[index]?.fileUpload.message}
                      </p>
                    )}
                  </td>
                )}
                <td
                  className={`py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b ${
                    printingMethodValues?.[index]?.enabled !== true
                      ? disabledClassName
                      : ""
                  }`}
                >
                  {formatPrice(
                    Number(printingMethodValues?.[index]?.price) || 0
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {errors.printingMethod && (
        <p className="text-error">{errors.printingMethod.message}</p>
      )}
    </div>
  );
};

export default PrintingMethods;
