import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as RadioGroup from "@radix-ui/react-radio-group";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { ProductAPI, CartAPI } from "headless-api-wrapper-types";
import { FieldErrors, useFormContext } from "react-hook-form";
import { useCallback, useEffect, useState } from "react";
import { ProductFormData } from "headless-ui-components/Cart/CartForm";

interface Localization {
  [key: string]: string;
}

interface Props {
  options: ProductAPI.ProductOption[];
  defaultValues?: CartAPI.CartItemOptions[];
  customOptionsLocalization: Localization;
  formatPrice: (price: number) => string;
  handleCustomOptionChange: (
    selectedCustomOptions: Record<string, CartAPI.AddToCartOption>
  ) => void;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
}

const CustomOptions = ({
  options,
  defaultValues,
  customOptionsLocalization,
  formatPrice,
  handleCustomOptionChange,
  applyCustomOptionPrice,
  applicableTierPriceRule,
}: Props) => {
  const { getValues } = useFormContext();

  const [, setSelectedValues] = useState<
    Record<string, CartAPI.AddToCartOption>
  >({});

  const onCustomOptionChange = useCallback(
    (selectedCustomOption: CartAPI.AddToCartOption) => {
      setSelectedValues((prev) => {
        const updatedValues = {
          ...prev,
          [String(selectedCustomOption.optionId)]: selectedCustomOption,
        };

        handleCustomOptionChange({ ...getValues("options"), ...updatedValues });

        return updatedValues;
      });
    },
    [getValues, handleCustomOptionChange]
  );

  return (
    <>
      {options?.map((option) => (
        <div key={option.optionId}>
          {renderOptionSection(
            option,
            customOptionsLocalization,
            formatPrice,
            onCustomOptionChange,
            applyCustomOptionPrice,
            applicableTierPriceRule,
            defaultValues
          )}
        </div>
      ))}
    </>
  );
};

const renderOptionSection = (
  option: ProductAPI.ProductOption,
  customOptionsLocalization: Localization,
  formatPrice: (price: number) => string,
  onCustomOptionChange: (selectedCustomOption: CartAPI.AddToCartOption) => void,
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number,
  applicableTierPriceRule: ProductAPI.TierPrice | null,
  defaultValues?: CartAPI.CartItemOptions[]
) => {
  const defaultValue = defaultValues?.find(
    (val) => val.optionId?.toString() == option.optionId.toString()
  );

  switch (option.type) {
    case "drop_down":
      return (
        <DropdownSection
          option={option}
          defaultValue={defaultValue}
          formatPrice={formatPrice}
          onCustomOptionChange={onCustomOptionChange}
          applyCustomOptionPrice={applyCustomOptionPrice}
          applicableTierPriceRule={applicableTierPriceRule}
        />
      );
    case "field":
    case "area":
      return (
        <TextFieldSection
          option={option}
          defaultValue={defaultValue}
          formatPrice={formatPrice}
          onCustomOptionChange={onCustomOptionChange}
          applyCustomOptionPrice={applyCustomOptionPrice}
          applicableTierPriceRule={applicableTierPriceRule}
        />
      );
    case "file":
      return (
        <FileSection
          option={option}
          localization={customOptionsLocalization}
          defaultValue={defaultValue}
          formatPrice={formatPrice}
          onCustomOptionChange={onCustomOptionChange}
          applyCustomOptionPrice={applyCustomOptionPrice}
          applicableTierPriceRule={applicableTierPriceRule}
        />
      );
    case "radio":
      return (
        <RadioSection
          option={option}
          defaultValue={defaultValue}
          formatPrice={formatPrice}
          onCustomOptionChange={onCustomOptionChange}
          applyCustomOptionPrice={applyCustomOptionPrice}
          applicableTierPriceRule={applicableTierPriceRule}
        />
      );
    case "multiple":
    case "checkbox":
      return (
        <CheckBoxSection
          option={option}
          defaultValue={defaultValue}
          formatPrice={formatPrice}
          onCustomOptionChange={onCustomOptionChange}
          applyCustomOptionPrice={applyCustomOptionPrice}
          applicableTierPriceRule={applicableTierPriceRule}
        />
      );
    default:
      return null;
  }
};

const DropdownSection = ({
  option,
  defaultValue,
  formatPrice,
  onCustomOptionChange,
  applyCustomOptionPrice,
  applicableTierPriceRule,
}: {
  option: ProductAPI.ProductOption;
  defaultValue?: CartAPI.CartItemOptions;
  formatPrice: (price: number) => string;
  onCustomOptionChange: (selectedCustomOption: CartAPI.AddToCartOption) => void;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
}) => {
  const { formState, setValue, watch } = useFormContext();
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.options?.[option.optionId]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;
  const selectedValue = watch(`options.${option.optionId}.optionValue`);
  const modifiedValues = option.isRequire
    ? option.values
    : [
        ...(option?.values ?? []),
        {
          title: "None",
          sortOrder: 0,
          price: 0,
          priceType: "fixed",
          optionTypeId: 0,
        },
      ].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  const selectedOption = modifiedValues?.find(
    (v) => v.optionTypeId === Number(selectedValue)
  );

  useEffect(() => {
    if (defaultValue?.optionValue) {
      setValue(
        `options.${option.optionId}.optionValue`,
        defaultValue?.optionValue
      );
    }
  }, [defaultValue?.optionValue, setValue]);

  return (
    <div className="mb-5">
      <DropdownMenu.Root modal={false}>
        <label className="md:text-lg mb-1.5 block">
          {option.title}
          {option.isRequire && <sup className="text-error">*</sup>}
        </label>
        <DropdownMenu.Trigger className="select-dropdown w-full">
          <div className="flex justify-between items-center">
            <p className="text-lightgray">
              {selectedOption ? (
                <>
                  {selectedOption.title} (
                  <span className="font-medium">
                    {formatPrice(
                      applyCustomOptionPrice(
                        selectedOption.priceType,
                        Number(selectedOption.price),
                        Number(applicableTierPriceRule?.savePercentage) || null
                      )
                    )}
                  </span>
                  )
                </>
              ) : (
                "Please Select"
              )}
            </p>
            <i className="fa-solid fa-chevron-down text-sm"></i>
          </div>
        </DropdownMenu.Trigger>

        <DropdownMenu.Content
          className="select-dropdown-content scrollbar z-[9999] relative w-full bg-white p-1 rounded-md"
          style={{ minWidth: "var(--radix-popper-anchor-width)" }}
        >
          {modifiedValues?.map((value) => (
            <DropdownMenu.Item
              key={`${option.optionId}-${value.optionTypeId}`}
              className="select-dropdown-item"
              onSelect={() => {
                setValue(
                  `options.${option.optionId}.optionId`,
                  option.optionId.toString()
                );
                setValue(
                  `options.${option.optionId}.optionValue`,
                  value.optionTypeId.toString()
                );
                onCustomOptionChange({
                  optionId: option.optionId.toString(),
                  optionValue: value.optionTypeId.toString(),
                });
              }}
            >
              {value.title}{" "}
              <span className="font-medium">
                (
                {formatPrice(
                  applyCustomOptionPrice(
                    value.priceType,
                    Number(value.price),
                    Number(applicableTierPriceRule?.savePercentage) || null
                  )
                )}
                )
              </span>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      {errorText && <p className="text-error">{errorText}</p>}
    </div>
  );
};

const TextFieldSection = ({
  option,
  defaultValue,
  formatPrice,
  onCustomOptionChange,
  applyCustomOptionPrice,
  applicableTierPriceRule,
}: {
  option: ProductAPI.ProductOption;
  defaultValue?: CartAPI.CartItemOptions;
  formatPrice: (price: number) => string;
  onCustomOptionChange: (selectedCustomOption: CartAPI.AddToCartOption) => void;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
}) => {
  const { formState, setValue, register } = useFormContext();
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.options?.[option.optionId]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;

  useEffect(() => {
    if (defaultValue?.optionValue) {
      setValue(
        `options.${option.optionId}.optionValue`,
        defaultValue?.optionValue
      );
    }
  }, [defaultValue?.optionValue, setValue]);

  return (
    <div className="mb-5">
      <label className="md:text-lg mb-1.5 block">
        {option.title} {option.isRequire && <sup className="text-error">*</sup>}{" "}
        <span className="font-medium">
          (
          {formatPrice(
            applyCustomOptionPrice(
              option.priceType ?? "fixed",
              option.price ?? 0,
              Number(applicableTierPriceRule?.savePercentage) || null
            )
          )}
          )
        </span>
      </label>
      <input
        type="text"
        {...register(`options.${option.optionId}.optionValue`)}
        className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
        onChange={(event) => {
          setValue(
            `options.${option.optionId}.optionId`,
            option.optionId.toString()
          );
          onCustomOptionChange({
            optionId: option.optionId.toString(),
            optionValue: event.target.value,
          });
        }}
      />
      {errorText && <p className="text-error">{errorText}</p>}
    </div>
  );
};

const RadioSection = ({
  option,
  defaultValue,
  formatPrice,
  onCustomOptionChange,
  applyCustomOptionPrice,
  applicableTierPriceRule,
}: {
  option: ProductAPI.ProductOption;
  defaultValue?: CartAPI.CartItemOptions;
  formatPrice: (price: number) => string;
  onCustomOptionChange: (selectedCustomOption: CartAPI.AddToCartOption) => void;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
}) => {
  const { formState, setValue, watch } = useFormContext();
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.options?.[option.optionId]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;
  const selectedValue = watch(`options.${option.optionId}.optionValue`);
  const modifiedValues = option.isRequire
    ? option.values
    : [
        ...(option?.values ?? []),
        {
          title: "None",
          sortOrder: 0,
          price: 0,
          priceType: "fixed",
          optionTypeId: "",
        },
      ].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  useEffect(() => {
    console.log("defaultValue", defaultValue);
    if (defaultValue?.optionValue) {
      setValue(
        `options.${option.optionId}.optionValue`,
        defaultValue?.optionValue
      );
    }
  }, [defaultValue?.optionValue, setValue]);

  return (
    <div className="mb-5">
      <label className="md:text-lg mb-1.5 block">
        {option.title} {option.isRequire && <sup className="text-error">*</sup>}
      </label>
      <RadioGroup.Root
        className="flex flex-wrap gap-4"
        value={
          Array.isArray(selectedValue) ? selectedValue[0] : selectedValue ?? ""
        }
        onValueChange={(value) => {
          const selected = modifiedValues?.find(
            (v) => v.optionTypeId.toString() === value
          );
          if (selected) {
            setValue(
              `options.${option.optionId}.optionId`,
              option.optionId.toString()
            );
            setValue(
              `options.${option.optionId}.optionValue`,
              selected.optionTypeId.toString()
            );
            onCustomOptionChange({
              optionId: option.optionId.toString(),
              optionValue: selected.optionTypeId.toString(),
            });
          }
        }}
      >
        {modifiedValues?.map((value) => (
          <RadioGroup.Item
            key={`${option.optionId}-${value.optionTypeId}`}
            value={value.optionTypeId.toString()}
            className="inline-flex items-center cursor-pointer"
          >
            <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
              <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
            </div>
            <label
              className="md:text-lg ml-2 cursor-pointer text-lightgray"
              htmlFor={`${option.optionId}-${value.optionTypeId}`}
            >
              {value.title}{" "}
              <span className="font-medium">
                (
                {formatPrice(
                  applyCustomOptionPrice(
                    value.priceType,
                    Number(value.price),
                    Number(applicableTierPriceRule?.savePercentage) || null
                  )
                )}
                )
              </span>
            </label>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
      {errorText && <p className="text-error">{errorText}</p>}
    </div>
  );
};

const CheckBoxSection = ({
  option,
  defaultValue,
  formatPrice,
  onCustomOptionChange,
  applyCustomOptionPrice,
  applicableTierPriceRule,
}: {
  option: ProductAPI.ProductOption;
  defaultValue?: CartAPI.CartItemOptions;
  formatPrice: (price: number) => string;
  onCustomOptionChange: (selectedCustomOption: CartAPI.AddToCartOption) => void;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
}) => {
  const { formState, setValue, watch } = useFormContext();
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.options?.[option.optionId]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;
  const selectedValue = watch(`options.${option.optionId}.optionValue`);

  const getOptionValue = (
    checked: Checkbox.CheckedState,
    value: ProductAPI.OptionValue
  ) => {
    const optionValue = Array.isArray(selectedValue) ? selectedValue : [];
    return checked
      ? [...optionValue, value.optionTypeId.toString()]
      : optionValue.filter(
          (id: string) => id !== value.optionTypeId.toString()
        );
  };

  useEffect(() => {
    if (
      defaultValue?.optionValue &&
      typeof defaultValue.optionValue === "string"
    ) {
      setValue(
        `options.${option.optionId}.optionValue`,
        defaultValue.optionValue.split(",")
      );
    }
  }, [defaultValue?.optionValue, setValue]);

  return (
    <div className="mb-5">
      <label className="md:text-lg mb-1.5 block">
        {option.title} {option.isRequire && <sup className="text-error">*</sup>}
      </label>
      <div className="flex flex-wrap gap-4">
        {option.values?.map((value) => {
          const isChecked = selectedValue.includes(
            value.optionTypeId.toString()
          );

          return (
            <div
              className="flex items-center"
              key={`${option.optionId}-${value.optionTypeId}`}
            >
              <Checkbox.Root
                className="flex size-5 min-w-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                id={`${option.optionId}-${value.optionTypeId}-${value.title}`}
                checked={isChecked}
                onCheckedChange={(checked) => {
                  setValue(
                    `options.${option.optionId}.optionId`,
                    option.optionId.toString()
                  );
                  setValue(
                    `options.${option.optionId}.optionValue`,
                    getOptionValue(checked, value)
                  );
                  onCustomOptionChange({
                    optionId: option.optionId.toString(),
                    optionValue: getOptionValue(checked, value),
                  });
                }}
              >
                <Checkbox.Indicator>
                  <CheckIcon />
                </Checkbox.Indicator>
              </Checkbox.Root>
              <label
                className="pl-2 !leading-6 cursor-pointer lg:text-lg text-lightgray"
                htmlFor={`${option.optionId}-${value.optionTypeId}-${value.title}`}
              >
                {value.title}{" "}
                <span className="font-medium">
                  (
                  {formatPrice(
                    applyCustomOptionPrice(
                      value.priceType,
                      Number(value.price),
                      Number(applicableTierPriceRule?.savePercentage) || null
                    )
                  )}
                  )
                </span>
              </label>
            </div>
          );
        })}
      </div>
      {errorText && <p className="text-error">{errorText}</p>}
    </div>
  );
};

const FileSection = ({
  option,
  localization,
  defaultValue,
  formatPrice,
  onCustomOptionChange,
  applyCustomOptionPrice,
  applicableTierPriceRule,
}: {
  option: ProductAPI.ProductOption;
  localization: Localization;
  defaultValue?: CartAPI.CartItemOptions;
  formatPrice: (price: number) => string;
  onCustomOptionChange: (selectedCustomOption: CartAPI.AddToCartOption) => void;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
}) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isFileChanged, setIsFileChanged] = useState(false);
  const [displayFileSelection, setDisplayFileSelection] = useState(true);
  const [deletedFile, setDeletedFile] = useState({} as CartAPI.CartItemOptions);

  const { formState, setValue, getValues, trigger } = useFormContext();
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage =
    errors.options?.[option.optionId]?.optionValue?.message ||
    errors.options?.[option.optionId]?.fileContent?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;

  const base64ToFile = (
    base64: string,
    fileName: string,
    mimeType: string
  ): File => {
    const byteString = atob(base64);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);

    for (let i = 0; i < byteString.length; i++) {
      uint8Array[i] = byteString.charCodeAt(i);
    }

    return new File([uint8Array], fileName, { type: mimeType });
  };

  const setFileValues = (file: File, base64Content: string) => {
    setValue(`options.${option.optionId}.optionValue`, file.name, {
      shouldValidate: true,
    });
    setValue(`options.${option.optionId}.type`, file.type, {
      shouldValidate: true,
    });
    setValue(`options.${option.optionId}.fileContent`, base64Content, {
      shouldValidate: true,
    });
    if (file.type.startsWith("image/")) {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        setValue(`options.${option.optionId}.imageSizeX`, img.width, {
          shouldValidate: true,
        });
        setValue(`options.${option.optionId}.imageSizeY`, img.height, {
          shouldValidate: true,
        });
      };
    }
    onCustomOptionChange({
      optionId: option.optionId.toString(),
      optionValue: file.name,
      type: file.type,
      fileContent: base64Content,
    });
  };

  const setDefaultFileValue = useCallback(() => {
    if (defaultValue?.optionValue) {
      if (
        defaultValue.fileContent &&
        defaultValue.optionValue &&
        defaultValue.type
      ) {
        setIsEditMode(true);
        setDisplayFileSelection(false);
        const restoredFile = base64ToFile(
          defaultValue.fileContent,
          defaultValue.optionValue.toString(),
          defaultValue.type
        );
        setFileValues(restoredFile, defaultValue.fileContent);
        trigger(`options.${option.optionId}`);
      }
    }
  }, [setValue, defaultValue, option.optionId, getValues]);

  useEffect(() => {
    setDefaultFileValue();
  }, [defaultValue?.optionValue, setDefaultFileValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onload = () => {
        const result = reader.result as string;
        const base64Content = result.split(",")[1]; // Extract only the base64 data part
        setFileValues(file, base64Content);
      };
      reader.readAsDataURL(file);
      setIsFileChanged(true);
    } else {
      onCustomOptionChange({
        optionId: option.optionId.toString(),
        optionValue: "",
        type: "",
        fileContent: "",
      });
    }
  };

  const clearFile = () => {
    setValue(`options.${option.optionId}.optionValue`, "");
    setValue(`options.${option.optionId}.imageSizeX`, 0);
    setValue(`options.${option.optionId}.imageSizeY`, 0);
    setValue(`options.${option.optionId}.fileContent`, "");
    setValue(`options.${option.optionId}.type`, "");
    onCustomOptionChange({
      optionId: option.optionId.toString(),
      optionValue: "",
      type: "",
      fileContent: "",
    });
  };

  const handleDeleteToggle = () => {
    if (Object.keys(deletedFile).length === 0) {
      setDeletedFile(getValues(`options.${option.optionId}`));
      clearFile();
    } else {
      setDeletedFile({} as CartAPI.CartItemOptions);
      setValue(`options.${option.optionId}`, deletedFile);
    }
  };

  return (
    <div className="mb-5 relative">
      <label className="md:text-lg mb-1.5 block" htmlFor={option.title}>
        {option.title} {option.isRequire && <sup className="text-error">*</sup>}{" "}
        <span className="font-medium">
          (
          {formatPrice(
            applyCustomOptionPrice(
              option.priceType ?? "fixed",
              option.price ?? 0,
              Number(applicableTierPriceRule?.savePercentage) || null
            )
          )}
          )
        </span>
      </label>
      {displayFileSelection && (
        <>
          <input
            type="file"
            name={option.title}
            className="relative z-[1] w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none pe-44 px-4 py-2 pt-3"
            onChange={handleFileChange}
          />
          <button
            title={localization.chooseFile}
            className="btn-primary !absolute right-0 uppercase white-border !min-h-11 md:!min-h-[50px] after:hidden hover:opacity-50 transition-all duration-300 ease-in z-0"
          >
            <span className="!text-white">{localization.chooseFile}</span>
          </button>
        </>
      )}

      {isEditMode && (
        <div className="flex items-center gap-4 mt-5">
          {!displayFileSelection && (
            <>
              {defaultValue?.value && (
                <span
                  className="*:text-primary"
                  dangerouslySetInnerHTML={{
                    __html: defaultValue.value as unknown as TrustedHTML,
                  }}
                />
              )}

              <button
                type="button"
                title={localization.change}
                className="btn-common btn-primary transition-all duration-300 ease-in uppercase md:min-w-52 flex justify-center items-center gap-x-1  "
                onClick={() => {
                  setDisplayFileSelection(true);
                  clearFile();
                }}
              >
                <span>{localization.change}</span>
              </button>
            </>
          )}
          {displayFileSelection && !isFileChanged && (
            <button
              type="button"
              title={localization.cancel}
              className="btn-common btn-primary transition-all duration-300 ease-in uppercase md:min-w-52 flex justify-center items-center gap-x-1  "
              onClick={() => {
                setDefaultFileValue();
                trigger(`options.${option.optionId}`);
              }}
            >
              <span>{localization.cancel}</span>
            </button>
          )}
          {!option.isRequire && (
            <div
              className="flex items-center"
              key={`delete-${option.optionId}`}
            >
              <Checkbox.Root
                className="flex size-5 min-w-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                id={`delete-${option.optionId}`}
                checked={
                  Object.keys(deletedFile || {}).length > 0 &&
                  deletedFile !== null
                }
                onCheckedChange={handleDeleteToggle}
              >
                <Checkbox.Indicator>
                  <CheckIcon />
                </Checkbox.Indicator>
              </Checkbox.Root>
              <label
                className="pl-2 !leading-6 cursor-pointer lg:text-lg text-lightgray"
                htmlFor={`delete-${option.optionId}`}
              >
                {localization.delete}
              </label>
            </div>
          )}
        </div>
      )}
      {errorText && <p className="text-error">{errorText}</p>}
    </div>
  );
};

export default CustomOptions;
