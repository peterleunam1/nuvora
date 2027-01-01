import { passwordSchema } from "@/shared/schemas";
import * as yup from "yup";

export type ResetPasswordFormValues = {
  password: string;
  confirmPassword: string;
};

export const resetPasswordSchema: yup.ObjectSchema<ResetPasswordFormValues> = yup.object({
  password: passwordSchema,
  confirmPassword: yup
    .string()
    .required("Confirma tu nueva contraseña.")
    .oneOf([yup.ref("password")], "Las contraseñas no coinciden."),
});
