import { emailSchema } from "@/shared/schemas";
import * as yup from "yup";

export const loginSchema = yup.object({
  email: emailSchema,
  password: yup.string().required("La contraseña es obligatoria"),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
