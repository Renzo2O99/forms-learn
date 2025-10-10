import { FormStepLayout, FormFieldConfig } from "@/components/shared/FormStepLayout";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps<TFieldValues extends FieldValues> {
  register: UseFormRegister<TFieldValues>;
  formState: FormState<TFieldValues>;
}

export default function AccountDetailsStep<TFieldValues extends FieldValues>({ register, formState }: StepProps<TFieldValues>) {
  const accountDetailsFields: FormFieldConfig<TFieldValues>[] = [
    {
      id: "accountNumber",
      label: "Cuenta bancaria",
      type: "text",
      placeholder: "000-000-000",
      validation: { required: "El número de cuenta es requerido" }
    }
  ];

  return <FormStepLayout<TFieldValues> register={register} formState={formState} fields={accountDetailsFields} />;
}