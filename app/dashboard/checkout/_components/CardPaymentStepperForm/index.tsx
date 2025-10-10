import { useStepper } from "@/hooks/useStepper";
import StepperForm from "@/components/shared/Stepper/StepperForm";
import CardInfoStep from "./steps/CardInfoStep";
import CardSecurityStep from "./steps/CardSecurityStep";
import { Button } from "@/components/ui/button";

const cardPaymentSteps = [
  {
    id: "step-1",
    title: "Información de la Tarjeta",
    description: "Ingrese el nombre y número de su tarjeta.",
  },
  {
    id: "step-2",
    title: "Detalles de Seguridad",
    description: "Ingrese la fecha de expiración y CVC.",
  },
  {
    id: "step-3",
    title: "Confirmación",
    description: "Revise y confirme la información.",
  }
];

function ConfirmationStep() {
    return <div className="flex justify-center items-center min-h-35">Por favor confirme sus datos.</div>
}

const stepContents = {
  "step-1": CardInfoStep,
  "step-2": CardSecurityStep,
  "step-3": ConfirmationStep,
};

export default function CardPaymentStepperForm() {
  const { Stepper } = useStepper(cardPaymentSteps);

  return (
    <StepperForm
      Stepper={Stepper}
      stepContents={stepContents}
      triggerButton={<Button variant="outline">Ingresar datos de tarjeta</Button>}
      onFinish={() => alert("¡Pago con tarjeta finalizado!")}
    />
  );
}