import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { cn } from "@/src/lib/utils";
import { usePasswordToggle } from "@/src/hooks/usePasswordToggle";
import { FieldError, FieldErrorsImpl, Merge, FieldValues } from "react-hook-form";

type FormFieldProps = {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
  error?: string | FieldError | Merge<FieldError, FieldErrorsImpl<FieldValues>>;
} & React.ComponentProps<typeof Input>;

export function FormField({
  id,
  label,
  type,
  placeholder,
  required,
  error,
  ...props
}: FormFieldProps) {
  const { inputType: passwordInputType, PasswordToggleIcon } = usePasswordToggle();
  const [hasValue, setHasValue] = useState(!!(props.value && String(props.value).length > 0));

  const isPassword = type === "password";
  const inputType = isPassword ? passwordInputType : type;

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(e.target.value.length > 0);
    if (props.onChange) {
      props.onChange(e); // Call the original onChange from react-hook-form
    }
  };

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={id}
          type={inputType}
          placeholder={placeholder}
          required={required}
          {...props}
          onChange={handleOnChange} // Use our wrapped handler
          className={cn(
            error && "border-red-500 focus-visible:ring-red-500",
          )}
        />
        {isPassword && <PasswordToggleIcon disabled={!hasValue} />}
      </div>
      {error && <p className="text-sm font-medium text-red-500 mt-1">{error as string}</p>}
    </Field>
  );
}
