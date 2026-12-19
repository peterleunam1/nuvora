import {
  Cloud,
  LockKeyhole,
  UserRound,
  Zap,
} from "lucide-react";

import { FeatureItem } from "../molecules/feature-item";

const features = [
  {
    id: "cloud",
    icon: Cloud,
    title: "Respaldo en la nube",
    description:
      "Tu información siempre segura y disponible desde cualquier dispositivo.",
  },
  {
    id: "security",
    icon: LockKeyhole,
    title: "Datos protegidos",
    description:
      "Disfruta de un entorno seguro para gestionar tus finanzas.",
  },
  {
    id: "easy",
    icon: UserRound,
    title: "Fácil para todos",
    description:
      "Diseñado claro e intuitivo, sin necesidad de ser experto en finanzas.",
  },
  {
    id: "support",
    icon: Zap,
    title: "Respuesta inmediata",
    description:
      "Una app ágil que responde al instante, incluso con conexiones lentas.",
  },
];

export function FeaturesSection() {
  return (
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {features.map((feature) => (
            <FeatureItem
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
  );
}