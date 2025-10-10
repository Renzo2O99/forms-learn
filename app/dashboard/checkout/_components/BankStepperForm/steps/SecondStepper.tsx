import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

const secondStepperFields: FormFieldConfig[] = [
  {
    id: "accountNumber",
    label: "Cuenta bancaria",
    type: "text",
    placeholder: "000-000-000",
    validation: { required: "El número de cuenta es requerido" }
  }
];

export default function SecondStepper({ register, formState }: StepProps) {
  return <FormStepLayout register={register} formState={formState} fields={secondStepperFields} />;
}
