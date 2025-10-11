import type { DefineProps } from "@/components/stepper";
import type { Step } from "@/src/types/stepper";
import type { Stepper } from "@stepperize/react";

interface StepperNavigationProps {
  Stepper: DefineProps<Step[]>["Stepper"];
  methods: Stepper<Step[]>;
}

export default function StepperNavigation({ Stepper, methods }: StepperNavigationProps) {
  return (
    <Stepper.Navigation className="md:text-center text-pretty">
      {methods.all.map((step) => (
        <Stepper.Step
          key={step.id}
          of={step.id}
          onClick={() => methods.goTo(step.id)}
        >
          <Stepper.Title className="md:flex md:mx-auto">{step.title}</Stepper.Title>
          <Stepper.Description>{step.description}</Stepper.Description>
        </Stepper.Step>
      ))}
    </Stepper.Navigation>
  );
}
