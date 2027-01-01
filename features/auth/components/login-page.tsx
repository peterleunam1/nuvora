"use client";

import { AlertMessage, SectionHeader } from "@/components/molecules";
import LoginForm from "./login-form";
import { useLogin } from "../hooks";
import { useState } from "react";

export default function LoginPage() {
  const { login } = useLogin();
  const [message, setMessage] = useState<string | null>(null);

  const handleUrlError = (value: string) => {
    setMessage(value);
  };
  return (
    <>
      <div className="flex w-full flex-col items-center justify-center gap-6">
        {message && <AlertMessage message={message} variant="destructive" />}
        <SectionHeader
          className="hidden lg:block"
          variant="hero"
          eyebrow="Inicia sesión"
          title="Lleva tu negocio al siguiente nivel."
          description="Ten tus cuentas claras, tus movimientos organizados y el control de tu negocio siempre a tu alcance."
        />
      </div>
      <section className="flex w-full items-center justify-center">
        <LoginForm onSubmit={login} handleUrlError={handleUrlError} />
      </section>
    </>
  );
}
