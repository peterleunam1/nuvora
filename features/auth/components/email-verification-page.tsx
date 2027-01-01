"use client";

import { SectionHeader } from "@/components/molecules";
import { EmailVerificationNotice } from "./email-verification-notice";
import { useResendConfirmation, useVerificationEmail } from "../hooks";

export default function EmailVerificationPage() {
  const { email } = useVerificationEmail();

  const { resendEmail } = useResendConfirmation();

  if (!email) return null;

  const handleResendConfirmation = async () => {
    await resendEmail(email);
  };

  return (
    <>
      <SectionHeader
        className="hidden lg:block"
        variant="hero"
        eyebrow="VERIFICACIÓN DE CORREO"
        title="¡Estás a un paso de comenzar con Nuvora!"
        description="Confirma tu dirección de correo electrónico para activar tu cuenta y comenzar a organizar las finanzas de tu negocio desde un solo lugar."
      />

      <section className="flex w-full items-center justify-center px-4 py-8 lg:py-12">
        <EmailVerificationNotice email={email} onResend={handleResendConfirmation} />
      </section>
    </>
  );
}
