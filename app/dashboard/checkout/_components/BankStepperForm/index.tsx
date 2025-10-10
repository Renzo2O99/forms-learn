import { useStepper } from "@/hooks/useStepper";
import StepperForm from "@/components/shared/Stepper/StepperForm";
import FirstStepper from "./steps/FirstStepper";
import SecondStepper from "./steps/SecondStepper";
import { Button } from "@/components/ui/button";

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

export default function BankStepperForm() {
  const { Stepper } = useStepper(bankSteps);

  return (
    <StepperForm
      Stepper={Stepper}
      stepContents={stepContents}
      triggerButton={<Button variant="outline">Ingresar datos</Button>}
      onFinish={() => alert("¡Finalizado!")}
    />
  );
}