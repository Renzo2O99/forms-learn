import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps<TFieldValues extends FieldValues> {
  register: UseFormRegister<TFieldValues>;
  formState: FormState<TFieldValues>;
}

export default function AccountHolderStep<TFieldValues extends FieldValues>({ register, formState }: StepProps<TFieldValues>) {
  const accountHolderFields: FormFieldConfig<TFieldValues>[] = [
    {
      id: "ownerName",
      label: "Nombre de propietario",
      type: "text",
      placeholder: "John Doe",
      validation: { required: "El nombre del propietario es requerido" }
    }
  ];

  return <FormStepLayout<TFieldValues> register={register} formState={formState} fields={accountHolderFields} />;
}