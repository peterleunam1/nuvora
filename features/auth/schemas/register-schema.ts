import { BUSINESS_NAME_REGEX, PERSON_NAME_REGEX } from "@/shared/constants";
import { emailSchema, passwordSchema, phoneSchema } from "@/shared/schemas";
import * as yup from "yup";
import { businessCategories } from "../constants";

export const businessRegisterSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .required("Ingresa tu nombre.")
    .min(2, "Debe tener al menos 2 caracteres.")
    .max(40, "No puede superar los 40 caracteres.")
    .matches(PERSON_NAME_REGEX, "Utiliza solamente letras."),

  lastName: yup
    .string()
    .trim()
    .required("Ingresa tu apellido.")
    .min(2, "Debe tener al menos 2 caracteres.")
    .max(50, "No puede superar los 50 caracteres.")
    .matches(PERSON_NAME_REGEX, "Utiliza solamente letras."),

  email: emailSchema,

  password: passwordSchema,

  businessName: yup
    .string()
    .trim()
    .required("Ingresa el nombre de tu negocio.")
    .min(2, "Debe tener al menos 2 caracteres.")
    .max(80, "No puede superar los 80 caracteres.")
    .matches(BUSINESS_NAME_REGEX, "Utiliza letras, números y caracteres comerciales válidos."),

  category: yup
    .string()
    .required("Selecciona una categoría.")
    .oneOf(businessCategories, "Selecciona una categoría válida."),

  phone: phoneSchema,
});

export type BusinessRegisterValues = yup.InferType<typeof businessRegisterSchema>;

export const businessRegisterDefaultValues: BusinessRegisterValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  businessName: "",
  category: "",
  phone: "",
};
