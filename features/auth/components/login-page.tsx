"use client";

import { SectionHeader } from "@/components/molecules";
import LoginForm from "./login-form";
import { useLogin } from "../hooks";

export default function LoginPage() {
  const { login } = useLogin();
  return (
    <>
      <SectionHeader
        className="hidden lg:block"
        variant="hero"
        eyebrow="Inicia sesión"
        title="Lleva tu negocio al siguiente nivel."
        description="Ten tus cuentas claras, tus movimientos organizados y el control de tu negocio siempre a tu alcance."
      />
      <section className="flex w-full items-center justify-center">
        <LoginForm onSubmit={login} />
      </section>
    </>
  );
}
