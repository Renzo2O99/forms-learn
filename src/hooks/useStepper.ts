import { defineStepper } from "@/components/ui/stepper";
import { Step } from "@/types/stepper";
import { useMemo } from "react";

export const useStepper = (steps: Step[]) => {
  const stepper = useMemo(() => defineStepper(...steps), steps);
  return stepper;
};
