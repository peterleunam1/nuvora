import Button from "@/components/atoms/button";
import SectionHeader from "@/components/molecules/section-header";
import { ArrowRight } from "lucide-react";

type HeroContentProps = {
  onStart?: () => void;
};

export default function HeroContent({ onStart }: HeroContentProps) {
  return (
    <div className="flex max-w-140 flex-col items-start">
      <SectionHeader
        variant="hero"
        eyebrow="Finanzas para pequeños negocios"
        title={
          <>
            Tus finanzas,
            <br />
            claras y bajo
            <br />
            control.
          </>
        }
        description="
          Registra ingresos y gastos, da seguimiento a tus
          préstamos y entiende cuánto gana realmente tu
          negocio, desde el celular o el computador.
        "
      />

      <div className="mt-8">
        <Button
          variant="dark"
          onClick={onStart}
          className="
            min-h-13.5
            rounded-full
            px-8
            text-sm
            shadow-[0_8px_20px_rgba(15,61,62,0.15)]
          "
        >
          Probar gratis
          <ArrowRight size={17} />
        </Button>
      </div>

      <p className="mt-5 text-xs text-gray-500">
        Sin tarjeta de crédito · Listo en 2 minutos
      </p>

    </div>
  );
}
