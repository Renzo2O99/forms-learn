import { FormField } from "@/components/shared/FormField";
import { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepProps {
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

export default function FirstStepper({ register, formState }: StepProps) {
  const { errors } = formState;

  return (
    <div className="min-h-35 my-0 md:my-5 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
        <FormField
          id="ownerName"
          label="Nombre de propietario"
          type="text"
          placeholder="John Doe"
          {...register("ownerName")}
          error={errors.ownerName?.message}
        />
      </div>
    </div>
  );
}
