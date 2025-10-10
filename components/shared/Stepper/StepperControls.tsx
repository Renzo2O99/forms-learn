import { Button } from "@/components/ui/button";
import type { StepperMethods, StepperAPI } from "@/components/stepper";

interface StepperControlsProps {
  Stepper: StepperAPI;
  methods: StepperMethods;
  onFinish: () => void;
}

export default function StepperControls({ Stepper, methods, onFinish }: StepperControlsProps) {
  return (
    <Stepper.Controls>
      <Button
        variant="secondary"
        onClick={methods.prev}
        disabled={methods.isFirst}
      >
        Anterior
      </Button>
      <Button onClick={methods.isLast ? onFinish : methods.next}>
        {methods.isLast ? "Finalizar" : "Siguiente"}
      </Button>
    </Stepper.Controls>
  );
}
