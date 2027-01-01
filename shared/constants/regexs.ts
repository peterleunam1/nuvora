// Letras Unicode, acentos, espacios, guiones y apóstrofes.
export const PERSON_NAME_REGEX = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;

// Letras, números y caracteres habituales en nombres comerciales.
export const BUSINESS_NAME_REGEX = /^[\p{L}\p{N}]+(?:[ '\u2019&.,()/-][\p{L}\p{N}]+)*$/u;

// Contraseña: mayúscula, minúscula, número y símbolo.
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{12,64}$/;
