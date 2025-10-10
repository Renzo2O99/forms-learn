import { FormField } from "@/components/shared/FormField";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

export default function CardSecurityStep({ register, formState }: StepProps) {
  const { errors } = formState;

  return (
    <div className="min-h-35 my-5 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
        <FormField
          id="expirationDate"
          label="Fecha de expiración"
          type="text"
          placeholder="MM/AA"
          {...register("expirationDate")}
          error={errors.expirationDate?.message}
        />
        <FormField
          id="cvc"
          label="CVC"
          type="text"
          placeholder="123"
          {...register("cvc")}
          error={errors.cvc?.message}
        />
      </div>
    </div>
  );
}
