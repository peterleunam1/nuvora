"use client";

import { SectionHeader } from "@/components/molecules";
import { ResetPasswordForm } from "./update-password-form";
import { useResetPassword } from "../hooks";

export default function ResetPasswordPage() {
  const { updatePassword } = useResetPassword();

  return (
    <>
      <SectionHeader
        className="hidden lg:block"
        variant="hero"
        eyebrow="Restablecer contraseña"
        title="Restablece tu contraseña fácilmente."
        description="Ingresa tu nueva contraseña y confirma tu dirección de correo electrónico para actualizar tu contraseña."
      />
      <section className="flex w-full items-center justify-center">
        <ResetPasswordForm onSubmit={updatePassword} />
      </section>
    </>
  );
}
