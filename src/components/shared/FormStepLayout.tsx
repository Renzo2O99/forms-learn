import { FormField } from "@/components/shared/FormField";
import { FieldValues, UseFormRegister, FormState, RegisterOptions, Path } from "react-hook-form";

export type FormFieldConfig<TFieldValues extends FieldValues> = {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  validation?: RegisterOptions<TFieldValues>;
};

interface FormStepLayoutProps<TFieldValues extends FieldValues> {
  register: UseFormRegister<TFieldValues>;
  formState: FormState<TFieldValues>;
  fields: FormFieldConfig<TFieldValues>[];
}

export function FormStepLayout<TFieldValues extends FieldValues>({ register, formState, fields }: FormStepLayoutProps<TFieldValues>) {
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
            {...register(field.id as Path<TFieldValues>, field.validation as RegisterOptions<TFieldValues>)}
            error={errors[field.id]?.message as string}
          />
        ))}
      </div>
    </div>
  );
}