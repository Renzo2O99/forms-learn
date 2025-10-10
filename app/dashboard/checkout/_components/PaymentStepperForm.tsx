import { useStepper } from "@/hooks/useStepper";
import StepperForm from "@/components/shared/Stepper/StepperForm";
import { UseFormReturn } from "react-hook-form";
import { Step } from "@/types/stepper";
import { ReactNode } from "react";

interface PaymentStepperFormProps {
  form: UseFormReturn<any>;
  steps: Step[];
  stepContents: { [key: string]: React.ComponentType<any> };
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