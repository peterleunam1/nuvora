import { PropsWithChildren } from "react";
import { SectionHeader } from "../molecules/section-header";
import { Typography } from "../atoms/typography";

export default function BenefitsSection({ children }: PropsWithChildren) {
  return (
    <section
      id="beneficios"
      className="       mx-auto
            max-w-7xl
            items-center
            gap-12
            px-6
            py-8
            sm:px-10
            lg:grid-cols-2
            lg:gap-16
            lg:px-12
            lg:py-15"
    >
      <div className="mx-auto max-w-7xl pb-10">
        {/* Encabezado azul */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-8">
          <SectionHeader
            variant="section"
            eyebrow="Beneficios"
            title={
              <>
                Pensada para que tu
                <br className="hidden sm:block" />
                negocio avance, no para
                <br className="hidden sm:block" />
                complicarte.
              </>
            }
            description="
              "
          />
          <Typography
            variant="description"
            className="text-sm"
        >
Combinamos tecnología confiable con una experiencia simple, para que dediques tu tiempo a vender y no a cuadrar cuentas.
        </Typography>
        </div>
        <hr />
        {/* Contenido rojo: componente existente */}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
