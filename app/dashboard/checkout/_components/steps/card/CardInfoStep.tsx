import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

const cardInfoFields: FormFieldConfig[] = [
  {
    id: "cardName",
    label: "Nombre en la tarjeta",
    type: "text",
    placeholder: "John Doe",
    validation: { required: "El nombre es requerido" }
  },
  {
    id: "cardNumber",
    label: "Número de tarjeta",
    type: "text",
    placeholder: "0000 0000 0000 0000",
    validation: { required: "El número de tarjeta es requerido" }
  }
];

export default function CardInfoStep({ register, formState }: StepProps) {
  return <FormStepLayout register={register} formState={formState} fields={cardInfoFields} />;
}