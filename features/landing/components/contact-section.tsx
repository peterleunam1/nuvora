import { SectionHeader } from "@/components/molecules";
import ContactForm from "./contact-form";

type ContactSectionProps = {
  onSubmitEmail?: (email: string) => void;
};

export default function ContactSection({ onSubmitEmail }: ContactSectionProps) {
  return (
    <section
      id="contactanos"
      className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-8 lg:py-28 lg:pb-32"
    >
      <div className="o grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-md">
          <SectionHeader
            eyebrow="Contacto"
            title="Contáctanos."
            description="
              Queremos conocerte mejor. Déjanos tu correo
              y te escribimos en menos de 24 horas.
            "
            variant="section"
            theme="light"
          />
        </div>

        {/* Contact form */}
        <div className="w-full">
          <ContactForm onSubmitEmail={onSubmitEmail} />
        </div>
      </div>
    </section>
  );
}
