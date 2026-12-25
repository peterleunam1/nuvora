import { emailSchema } from "@/shared/schemas";
import * as yup from "yup";

export const contactSchema = yup.object({
  email: emailSchema,
});

export type ContactFormValues = yup.InferType<
  typeof contactSchema
>;