import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

const firstStepperFields: FormFieldConfig[] = [
  {
    id: "ownerName",
    label: "Nombre de propietario",
    type: "text",
    placeholder: "John Doe",
    validation: { required: "El nombre del propietario es requerido" }
  }
];

export default function FirstStepper({ register, formState }: StepProps) {
  return <FormStepLayout register={register} formState={formState} fields={firstStepperFields} />;
}
