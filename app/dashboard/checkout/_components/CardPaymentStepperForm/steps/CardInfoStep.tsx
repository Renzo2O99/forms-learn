import { FormField } from "@/components/shared/FormField";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

export default function CardInfoStep({ register, formState }: StepProps) {
  const { errors } = formState;

  return (
    <div className="min-h-35 my-5 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
        <FormField
          id="cardName"
          label="Nombre en la tarjeta"
          type="text"
          placeholder="John Doe"
          {...register("cardName")}
          error={errors.cardName?.message}
        />
        <FormField
          id="cardNumber"
          label="Número de tarjeta"
          type="text"
          placeholder="0000 0000 0000 0000"
          {...register("cardNumber")}
          error={errors.cardNumber?.message}
        />
      </div>
    </div>
  );
}