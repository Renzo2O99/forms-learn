import { useStepper } from "@/hooks/useStepper";
import StepperForm from "@/components/shared/Stepper/StepperForm";
import FirstStepper from "./steps/FirstStepper";
import SecondStepper from "./steps/SecondStepper";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";

const bankSteps = [
  {
    id: "step-1",
    title: "Información Personal",
    description: "Proporcione su nombre de propietario.",
  },
  {
    id: "step-2",
    title: "Detalles de la Cuenta",
    description: "Proporcione el número de su cuenta bancaria.",
  },
];

const stepContents = {
  "step-1": FirstStepper,
  "step-2": SecondStepper,
};

export default function BankStepperForm({ form }: { form: UseFormReturn<any> }) {
  const { Stepper } = useStepper(bankSteps);
  const { register, formState } = form;

  return (
    <StepperForm
      Stepper={Stepper}
      stepContents={stepContents}
      triggerButton={<Button variant="outline">Ingresar datos</Button>}
      onFinish={() => {
        console.table(form.getValues())
        alert("¡Pago con tarjeta finalizado!")
      }}
      register={register}
      formState={formState}
    />
  );
}