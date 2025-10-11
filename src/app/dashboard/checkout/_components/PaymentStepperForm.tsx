import { useStepper } from "@/src/hooks/useStepper";
import StepperForm from "@/components/shared/Stepper/StepperForm";
import { FormState, UseFormRegister, UseFormReturn } from "react-hook-form";
import { Step } from "@/src/types/stepper";
import { ReactNode } from "react";
import { CheckoutFormValues } from "@/src/lib/schemas";

interface PaymentStepperFormProps {
  form: UseFormReturn<CheckoutFormValues>;
  steps: Step[];
  stepContents: { [key: string]: React.ComponentType<{ register: UseFormRegister<CheckoutFormValues>; formState: FormState<CheckoutFormValues>; }>; };
  triggerButton: ReactNode;
  onFinish: () => void;
}

export default function PaymentStepperForm({
  form,
  steps,
  stepContents,
  triggerButton,
  onFinish,
}: PaymentStepperFormProps) {
  const { Stepper } = useStepper(steps);
  const { register, formState } = form;

  return (
    <StepperForm
      Stepper={Stepper}
      stepContents={stepContents}
      triggerButton={triggerButton}
      onFinish={onFinish}
      register={register}
      formState={formState}
    />
  );
}