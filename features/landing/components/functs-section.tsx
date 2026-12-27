"use client";

import { useState } from "react";

import FunctsDashboardPreview from "./functs-dashboard-preview";
import FunctItem from "./funct-item";
import { Typography } from "@/components/atoms";
import { SectionHeader } from "@/components/molecules";
import { FeatureType } from "../types";
import { features } from "../constants";

type FunctsSectionProps = {
  onExplore?: () => void;
};

export default function FunctsSection({ onExplore }: FunctsSectionProps) {
  const [activeFeature, setActiveFeature] = useState<FeatureType>("transactions");

  return (
    <section id="funciones" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-8 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pt-15 lg:pb-26">
        <div className="flex flex-col items-start">
          <SectionHeader
            eyebrow="Funciones"
            title={
              <>
                Todo el control de tu
                <br className="hidden sm:block" />
                negocio, en un solo lugar.
              </>
            }
            description="
              Olvida las hojas de cálculo y los cuadernos.
              Registra, cobra y decide con información al día.
            "
            variant="section"
            theme="light"
            className="max-w-xl"
          />
          <div className="mt-8 flex w-full flex-col gap-5">
            {features.map((feature) => (
              <FunctItem
                key={feature.id}
                title={feature.title}
                description={feature.description}
                active={activeFeature === feature.id}
                onActivate={() => setActiveFeature(feature.id)}
              />
            ))}
          </div>

          <Typography
            variant="description"
            className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#47766D] transition-colors duration-300"
            onClick={onExplore}
          >
            Explora esto y mucho mas.
          </Typography>
        </div>

        <div className="relative flex min-h-95 items-center justify-center overflow-hidden rounded-[24px] bg-[#EAF1EF] px-3 py-8 sm:min-h-120 sm:px-6 lg:min-h-130">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B9DED1]/50 blur-[70px]"
          />

          <div className="relative z-10 w-full">
            <FunctsDashboardPreview activeFeature={activeFeature} />
          </div>
        </div>
      </div>
    </section>
  );
}
