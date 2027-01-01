"use client";

import { SectionHeader } from "@/components/molecules";
import useForgotPassword from "../hooks/use-forgot-password";
import { ForgotPasswordForm } from "./forgot-password-form";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useForgotPassword();

  return (
    <>
      <SectionHeader
        className="hidden lg:block"
        variant="hero"
        eyebrow="¿Olvidaste tu contraseña?"
        title="Restablece tu contraseña fácilmente."
        description="Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña."
      />
      <section className="flex w-full items-center justify-center">
        <ForgotPasswordForm onSubmit={forgotPassword} />
      </section>
    </>
  );
}
