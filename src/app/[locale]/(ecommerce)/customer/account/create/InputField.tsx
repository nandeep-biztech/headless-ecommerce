"use client";
import { useFormContext } from "react-hook-form";

type InputProps = {
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
  showPassword?: boolean;
};

const InputField = ({
  name,
  type = "text",
  placeholder,
  autoComplete = "off",
  className = "",
  showPassword = false,
}: InputProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const errorMessage = errors[name]?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;
  const inputType = type === "password" && showPassword ? "text" : type;
  return (
    <>
      <input
        type={inputType}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={className}
        {...register(name)}
      />
      {errorText && <p className="text-red-500">{errorText}</p>}
    </>
  );
};

export default InputField;
