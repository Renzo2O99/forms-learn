import { FormField } from "@/components/shared/FormField";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

export type FormFieldConfig = {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  validation?: Record<string, any>;
};

interface FormStepLayoutProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
  fields: FormFieldConfig[];
}

export function FormStepLayout({ register, formState, fields }: FormStepLayoutProps) {
  const { errors } = formState;

  return (
    <div className="min-h-35 my-5 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
        {fields.map((field) => (
          <FormField
            key={field.id}
            id={field.id}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
            {...register(field.id, field.validation)}
            error={errors[field.id]?.message as string}
          />
        ))}
      </div>
    </div>
  );
}