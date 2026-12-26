import { SectionHeader } from "@/components/molecules";
import { AuthNavbar } from "@/features/auth/components";
import type { PropsWithChildren } from "react";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <main className="auth-background min-h-screen overflow-hidden bg-white text-[#171F1E]">
      <AuthNavbar />

      <div className="mx-auto grid min-h-[calc(100svh-80px)] max-w-[1440px] grid-cols-1 items-center gap-8 px-6 py-4 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-16 lg:py-0">
        {/* Hero */}

        <SectionHeader
          className="hidden lg:block"
          variant="hero"
          eyebrow="Iniciar sesión o registrarse"
          title="Lleva tu negocio al siguiente nivel."
          description="Ten tus cuentas claras, tus movimientos organizados y el control de tu negocio siempre a tu alcance."
        />

        {/* Contenido de autenticación */}
        <section className="flex w-full items-center justify-center">{children}</section>
      </div>
    </main>
  );
}
