import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldSeparator } from "@/components/ui/field";
import { AuthHeader } from "../AuthHeader";
import { SocialButton } from "../SocialButton";
import { FormField } from "@/components/shared/FormField";
import { FormState, UseFormRegister } from "react-hook-form";
import { cn } from "@/src/lib/utils";
import { SignupFormValues } from "@/src/lib/schemas";

interface SignupContentProps {
  register: UseFormRegister<SignupFormValues>;
  formState: FormState<SignupFormValues>;
}

export default function SignupContent({ register, formState }: SignupContentProps) {
  const { errors } = formState;

  return (
    <FieldGroup className={cn(errors ? "gap-5" : "gap-7")}>
      <AuthHeader />

      <FormField
        id="username"
        label="Username"
        type="text"
        placeholder="Ingrese su nombre de usuario..."
        required
        {...register("username", {
          required: "El nombre de usuario es requerido",
          minLength: {
            value: 4,
            message: "El nombre de usuario debe tener al menos 4 caracteres",
          },
        })}
        error={errors.username?.message}
      />

      <FormField
        id="email"
        label="Email"
        type="email"
        placeholder="Ingrese su correo electrónico..."
        {...register("email", {
          required: "El correo electrónico es requerido",
          minLength: {
            value: 10,
            message: "El correo electrónico debe tener al menos 10 caracteres",
          },
        })}
        error={errors.email?.message}
      />

      <FormField
        id="password"
        label="Password"
        type="password"
        placeholder="Ingrese su contraseña..."
        {...register("password", {
          required: "La contraseña es requerida",
        })}
        error={errors.password?.message}
      />

      <Field>
        <Button
          variant={"secondary"}
          type="submit"
          className="cursor-pointer"
        >
          Create Account
        </Button>
      </Field>

      <FieldSeparator>Or</FieldSeparator>

      <Field className="grid gap-4 sm:grid-cols-2">
        <SocialButton provider="apple" />
        <SocialButton provider="google" />
      </Field>
    </FieldGroup>
  )
}