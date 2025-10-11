import { Button } from "@/components/ui/button";
import type { DefineProps } from "@/components/stepper";
import type { Step } from "@/src/types/stepper";
import type { Stepper } from "@stepperize/react";

interface StepperControlsProps {
  Stepper: DefineProps<Step[]>["Stepper"];
  methods: Stepper<Step[]>;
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
