"use client";

import { cn } from "@/src/lib/utils";
import { AuthFooter } from "../AuthFooter";
import SignupContent from "./SignupContent";
import { useFormManager } from "@/src/hooks/useFormManager";
import { useRouter } from "next/navigation";
import { signupSchema, SignupFormValues } from "@/src/lib/schemas";

export function SignupForm({ className }: React.ComponentProps<"div">) {
  const router = useRouter();

  const { register, formState, onSubmit, ToastComponent, reset } = useFormManager<SignupFormValues>(
    async (data) => {
      console.log("data:\n", data);
      await new Promise(resolve => setTimeout(resolve, 2000));
      reset();
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    },
    {
      schema: signupSchema,
      submissionConfig: {
        loadingTitle: "Registrando usuario...",
        successTitle: "¡Usuario registrado!",
        successMessage: "Su cuenta ha sido registrada con éxito.",
        errorTitle: "Error en el registro",
      },
    }
  );

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <ToastComponent />
      <form onSubmit={onSubmit}>
        <SignupContent register={register} formState={formState} />
      </form>
      <AuthFooter />
    </div>
  );
}
