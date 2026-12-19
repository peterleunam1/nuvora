import { ContactForm } from "../molecules/contact-form";
import { SectionHeader } from "../molecules/section-header";


type ContactSectionProps = {
  onSubmitEmail?: (email: string) => void;
};

export function ContactSection({
  onSubmitEmail,
}: ContactSectionProps) {
  return (
    <section
      id="contactanos"
      className="
        px-6 py-20
        sm:px-10 sm:py-24
        lg:px-12 lg:py-28 lg:pb-32
      "
    >
      <div className="
        mx-auto grid max-w-6xl
        grid-cols-1 items-center
        gap-10
        lg:grid-cols-2
        lg:gap-20
      ">
        {/* Contact information */}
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
