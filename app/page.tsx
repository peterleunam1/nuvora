"use client";
import BenefitsSection from "@/components/organisms/benefits-section";
import { ContactSection } from "@/components/organisms/contact-section";
import { CTACard } from "@/components/organisms/cta-card";
import { FeaturesSection } from "@/components/organisms/features-section";
import { FunctsSection } from "@/components/organisms/functs-section";
import { HeroSection } from "@/components/organisms/hero-section";
import { Navbar } from "@/components/organisms/nav-bar";
import { SiteFooter } from "@/components/organisms/site-footer";
import { StoryCard } from "@/components/organisms/story-card";
import { SuccessStoriesSection } from "@/components/organisms/success-stories";
import { TrustSection } from "@/components/organisms/trust-section";

export default function Home() {
  const handleStart = () => {
    window.location.href = "/registro/negocio";
  };
  const stories = [
    {
      initials: "J&J",
      background: "#EAF1EF",
      location: "Cartagena, Colombia",
      title: "Variedades J&J",
      description:
        "Una pequeña tienda de Cartagena que día a día crece gracias a su constancia y compromiso.",
      href: "/historias/variedades-jj",
    },
    {
      initials: "FA",
      background: "#ADD8E6",
      location: "Tunja, Boyacá",
      title: "Fritos Ms. Milena",
      description:
        "Una emprendedora organiza sus cuentas y puede cumplir sus sueños de crecer.",
      href: "/historias/fritos-ms-milena",
    },
  ];
  const onSubmitEmail = (email: string) => {
    console.log("Email submitted:", email);
  };
  return (
    <main>
      <Navbar />
      <HeroSection onStart={handleStart} />
      <BenefitsSection>
        <FeaturesSection />
      </BenefitsSection>
      <FunctsSection onExplore={() => console.log("Explorar funciones")} />
<TrustSection
stats={[
{
value: "[+500]",
label: "Negocios activos",
},
{
value: "[2 países]",
label: "Con presencia",
},
{
value: "[+$1.000 millones]",
label: "Gestionados",
},
]}
quote="Ahora sé exactamente cuánto gana mi negocio cada mes."
customerName="Nombre del negocio"
customerBusiness="Nombre del comercio"
customerLocation="Bogotá, Colombia"
avatarInitial="N"
/>
      <SuccessStoriesSection>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.title} {...story} />
          ))}

          <CTACard
            eyebrow="Tu historia es"
            title="Tu historia puede ser la siguiente."
            description="Cuéntanos cómo Nuvora apoya y acompaña cada etapa de tu emprendimiento."
            buttonText="Cuéntanos tu historia"
            onClick={() => console.log("Abrir formulario")}
          />
        </div>
      </SuccessStoriesSection>
      <ContactSection onSubmitEmail={onSubmitEmail} />
      <SiteFooter/>
    </main>
  );
}
