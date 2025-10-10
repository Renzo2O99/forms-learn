import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps<TFieldValues extends FieldValues> {
  register: UseFormRegister<TFieldValues>;
  formState: FormState<TFieldValues>;
}

export default function CardInfoStep<TFieldValues extends FieldValues>({ register, formState }: StepProps<TFieldValues>) {
  const cardInfoFields: FormFieldConfig<TFieldValues>[] = [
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

  return <FormStepLayout<TFieldValues> register={register} formState={formState} fields={cardInfoFields} />;
}