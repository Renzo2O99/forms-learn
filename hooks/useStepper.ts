import { defineStepper } from "@/components/stepper";
import { useMemo } from "react";
import type { Step } from "@/types/stepper";

export const useStepper = (steps: Step[]) => {
  const stepper = useMemo(() => defineStepper(...steps), steps);
  return stepper;
};
