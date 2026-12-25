
import type { ReactNode } from "react";
import { SectionHeader } from "@/components/molecules";

type SuccessStoriesSectionProps = {
  children: ReactNode;
};

export default function SuccessStoriesSection({
  children,
}: SuccessStoriesSectionProps) {
  return (
    <section
      id="clientes"
      className="       
        mx-auto
        max-w-7xl
        items-center
        gap-12
        px-6
        py-8
        sm:px-10
        lg:grid-cols-2
        lg:gap-16
        lg:px-12
        lg:pb-15
        lg:pt-25
        "
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          variant="section"
          eyebrow="Historias de éxito"
          title={
            <>
              Negocios reales que ya crecen
              <br className="hidden sm:block" />
              con Nuvora.
            </>
          }
          description="
            Emprendedores de Colombia y Argentina cuentan
            cómo ordenaron sus finanzas.
          "
        />
        <div className="mt-10">
          {children}
        </div>

      </div>
    </section>
  );
}
