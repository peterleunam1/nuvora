"use client";

import { SectionHeader } from "@/components/molecules";
import { BusinessRegisterValues } from "../schemas/register-schema";
import { BusinessRegisterForm } from "./business-register-form";

export default function BusinessRegisterPage() {
  const handleRegister = async (values: BusinessRegisterValues) => {
    // Próximo paso: conectar con Supabase Auth
    alert(JSON.stringify(values));
  };

  return (
    <>
      <SectionHeader
        className="hidden lg:block"
        variant="hero"
        eyebrow="REGISTRO PARA NEGOCIOS"
        title="Tu negocio merece tener sus finanzas claras."
        description="Crea tu cuenta, organiza tus ingresos y gastos, y lleva el control de tu negocio desde un solo lugar."
      />

      <section className="flex w-full items-center justify-center px-4 py-8 lg:py-12">
        <BusinessRegisterForm onSubmit={handleRegister} />
      </section>
    </>
  );
}
