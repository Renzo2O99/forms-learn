import { z } from "zod";

export const signupSchema = z.object({
  username: z.string().min(4, "El nombre de usuario debe tener al menos 4 caracteres"),
  email: z.string().email("El correo electrónico no es válido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export type SignupFormValues = z.infer<typeof signupSchema>;