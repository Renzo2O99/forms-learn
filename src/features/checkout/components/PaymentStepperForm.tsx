import StepperForm from "@/components/shared/stepper/StepperForm";
import { FormState, UseFormRegister, UseFormReturn } from "react-hook-form";
import { ReactNode } from "react";
import { CheckoutFormValues } from "@/lib/schemas";
import { Step } from "@/types/stepper";
import { useStepper } from "@/hooks/useStepper";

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