import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

const cardSecurityFields: FormFieldConfig[] = [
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

export default function CardSecurityStep({ register, formState }: StepProps) {
  return <FormStepLayout register={register} formState={formState} fields={cardSecurityFields} />;
}
