import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import StepperNavigation from "./StepperNavigation";
import StepperControls from "./StepperControls";
import type { DefineProps } from "@/components/stepper";
import type { Step } from "@/types/stepper";
import type { ReactNode } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import type { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepperFormProps {
  Stepper: DefineProps<Step[]>["Stepper"];
  stepContents: { [key: string]: React.ComponentType<{
    register: UseFormRegister<FieldValues>;
    formState: FormState<FieldValues>;
  }> };
  triggerButton: ReactNode;
  onFinish: () => void;
  register: UseFormRegister<FieldValues>;
  formState: FormState<FieldValues>;
}

export default function StepperForm({ Stepper, stepContents, triggerButton, onFinish, register, formState }: StepperFormProps) {
  const isMobile = useIsMobile();

  return (
    <Stepper.Provider
      variant={isMobile ? "vertical" : "horizontal"}
      labelOrientation={isMobile ? "horizontal" : "vertical"}
      className="grid place-content-center"
    >
      {({ methods }) => (
        <Dialog>
          <DialogTrigger asChild>{triggerButton}</DialogTrigger>
          <DialogContent className="sm:max-w-md md:min-w-xl lg:min-w-3xl">
            <DialogHeader>
              <DialogTitle />
              <StepperNavigation Stepper={Stepper} methods={methods} />
            </DialogHeader>

            {methods.switch(
              Object.keys(stepContents).reduce((acc, key) => {
                const Component = stepContents[key];
                // ¡Este es el cambio clave! Pasamos las props.
                acc[key] = () => <Component register={register} formState={formState} />;
                return acc;
              }, {} as any)
            )}

            <DialogFooter className="sm:justify-end">
              <StepperControls Stepper={Stepper} methods={methods} onFinish={onFinish} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </Stepper.Provider>
  );
}