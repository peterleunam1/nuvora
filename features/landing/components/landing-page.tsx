"use client";
import { stats, stories } from "../constants";
import HeroSection from "./hero-section";
import FeaturesSection from "./features-section";
import FunctsSection from "./functs-section";
import TrustSection from "./trust-section";
import SuccessStoriesSection from "./success-stories";
import StoryCard from "./story-card";
import CTACard from "./cta-card";
import ContactSection from "./contact-section";
import SiteFooter from "./site-footer";
import Navbar from "./nav-bar";
import BenefitsSection from "./benefits-section";

export default function LandingPage() {
  const handleStart = () => {
    window.location.href = "/registro/negocio";
  };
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
        stats={stats}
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
      <SiteFooter />
    </main>
  );
}
