import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

const accountHolderFields: FormFieldConfig[] = [
  {
    id: "ownerName",
    label: "Nombre de propietario",
    type: "text",
    placeholder: "John Doe",
    validation: { required: "El nombre del propietario es requerido" }
  }
];

export default function AccountHolderStep({ register, formState }: StepProps) {
  return <FormStepLayout register={register} formState={formState} fields={accountHolderFields} />;
}