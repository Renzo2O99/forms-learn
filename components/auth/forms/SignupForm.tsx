"use client";

import { cn } from "@/lib/utils";
import { AuthFooter } from "../shared/AuthFooter";
import SignupContent from "./SignupContent";
import { useForm, FieldValues } from "react-hook-form";
import { useSubmitHandler } from "@/hooks/useSubmitHandler";
import { useRouter } from "next/navigation";

export function SignupForm({ className }: React.ComponentProps<"div">) {
  const { register, handleSubmit, formState, reset } = useForm();
  const { createSubmitHandler, showFormErrorToast, ToastComponent } = useSubmitHandler();
  const router = useRouter();

  const signupUser = async (data: FieldValues) => {
    console.log("data:\n", data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    reset();
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  const onValid = createSubmitHandler(signupUser, {
    loadingTitle: "Registrando usuario... ",
    successTitle: "¡Usuario registrado!",
    successMessage: "Su cuenta ha sido registrada con éxito.",
    errorTitle: "Error en el registro",
  });

  const onSubmit = handleSubmit(onValid, showFormErrorToast);

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <ToastComponent />
      <form onSubmit={onSubmit}>
        <SignupContent
          register={register}
          formState={formState}
        />
      </form>
      <AuthFooter />
    </div>
  );
}
