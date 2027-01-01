type RegisterStep = {
  label: string;
};

type RegisterStepWithDescription = RegisterStep & {
  description: string;
};

export const STEPS: RegisterStep[] = [{ label: "Tus datos" }, { label: "Tu negocio" }];

export const PERSONAL_FIELDS = ["firstName", "lastName", "email", "password"] as const;

export const VERIFICATION_STEPS: RegisterStepWithDescription[] = [
  {
    label: "Abre tu bandeja de entrada.",
    description: "Busca el mensaje de confirmación enviado por Nuvora.",
  },
  {
    label: "Confirma tu correo electrónico.",
    description: "Abre el mensaje y pulsa el enlace de confirmación.",
  },
];
