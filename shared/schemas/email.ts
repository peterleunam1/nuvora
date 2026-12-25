import * as yup from "yup";

export const emailSchema = yup
  .string()
  .trim()
  .required("El correo electrónico es obligatorio.")
  .email("Ingresa un correo electrónico válido.")
  .max(254, "El correo electrónico es demasiado largo.");
