import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps<TFieldValues extends FieldValues> {
  register: UseFormRegister<TFieldValues>;
  formState: FormState<TFieldValues>;
}

export default function CardSecurityStep<TFieldValues extends FieldValues>({ register, formState }: StepProps<TFieldValues>) {
  const cardSecurityFields: FormFieldConfig<TFieldValues>[] = [
    {
      id: "expirationDate",
      label: "Fecha de expiración",
      type: "text",
      placeholder: "MM/AA",
      validation: { required: "La fecha de expiración es requerida" }
    },
    {
      id: "cvc",
      label: "CVC",
      type: "text",
      placeholder: "123",
      validation: { required: "El CVC es requerido" }
    }
  ];

  return <FormStepLayout<TFieldValues> register={register} formState={formState} fields={cardSecurityFields} />;
}
