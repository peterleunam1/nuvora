"use client";

import { SectionHeader } from "@/components/molecules";

import { BusinessRegisterForm } from "./business-register-form";
import { BusinessRegisterValues } from "../schemas/register-schema";
import { useRouter } from "next/navigation";
import { useRegisterBusiness } from "../hooks";
import { PUBLIC_ROUTES } from "@/shared/constants";

export default function BusinessRegisterPage() {
  const router = useRouter();
  const { registerBusiness } = useRegisterBusiness();

  const handleRegister = async (values: BusinessRegisterValues) => {
    await registerBusiness({
      email: values.email,
      password: values.password,
      firstName: values.firstName,
      lastName: values.lastName,
      phone: values.phone,
      businessName: values.businessName,
      businessCategory: values.category,
    });
    router.push(PUBLIC_ROUTES.VERIFY_EMAIL);
    sessionStorage.setItem("nuvora:verification-email", values.email);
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
