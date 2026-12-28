import * as yup from "yup";
import { PASSWORD_REGEX } from "../constants";

export const emailSchema = yup
  .string()
  .trim()
  .required("El correo electrónico es obligatorio.")
  .email("Ingresa un correo electrónico válido.")
  .max(254, "El correo electrónico es demasiado largo.");

export const passwordSchema = yup
  .string()
  .required("Crea una contraseña.")
  .min(8, "Utiliza al menos 8 caracteres.")
  .max(64, "No puede superar los 64 caracteres.")
  .matches(PASSWORD_REGEX, "Incluye mayúsculas, minúsculas, números y símbolos, sin espacios.");

export const phoneSchema = yup
  .string()
  .transform((value) => value?.replace(/\s+/g, "") ?? "")
  .nullable()
  .defined()
  .test(
    "colombian-phone",
    "Ingresa un celular colombiano válido de 10 dígitos.",
    (value) => !value || /^3\d{9}$/.test(value),
  );
