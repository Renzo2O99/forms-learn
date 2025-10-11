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
import type { Step } from "@/src/types/stepper";
import type { ReactNode } from "react";
import { useIsMobile } from "@/src/hooks/use-mobile";
import type { FieldValues, UseFormRegister, FormState } from "react-hook-form";

interface StepperFormProps<TFieldValues extends FieldValues> {
  Stepper: DefineProps<Step[]>["Stepper"];
  stepContents: { [key: string]: React.ComponentType<{
    register: UseFormRegister<TFieldValues>;
    formState: FormState<TFieldValues>;
  }> };
  triggerButton: ReactNode;
  onFinish: () => void;
  register: UseFormRegister<TFieldValues>;
  formState: FormState<TFieldValues>;
}

export default function StepperForm<TFieldValues extends FieldValues>({ Stepper, stepContents, triggerButton, onFinish, register, formState }: StepperFormProps<TFieldValues>) {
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
              }, {} as Record<string, () => React.ReactNode>)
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