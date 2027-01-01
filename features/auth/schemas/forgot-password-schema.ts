import { emailSchema } from "@/shared/schemas";
import * as yup from "yup";

export type ForgotPasswordFormValues = {
  email: string;
};

export const forgotPasswordSchema: yup.ObjectSchema<ForgotPasswordFormValues> = yup.object({
  email: emailSchema,
});
