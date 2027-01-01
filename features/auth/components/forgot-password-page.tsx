"use client";

import { AlertMessage, SectionHeader } from "@/components/molecules";
import useForgotPassword from "../hooks/use-forgot-password";
import { ForgotPasswordForm } from "./forgot-password-form";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useForgotPassword();
  const [message, setMessage] = useState<string | null>(null);
  const handleError = (value: string) => {
    setMessage(value);
  };

  return (
    <>
      <div className="flex w-full flex-col items-center justify-center gap-6">
        {message && <AlertMessage message={message} variant="destructive" />}
        <SectionHeader
          className="hidden lg:block"
          variant="hero"
          eyebrow="¿Olvidaste tu contraseña?"
          title="Restablece tu contraseña fácilmente."
          description="Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña."
        />
      </div>
      <section className="flex w-full flex-col items-center justify-center">
        <ForgotPasswordForm onSubmit={forgotPassword} handleError={handleError} />
      </section>
    </>
  );
}
