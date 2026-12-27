import { FeatureType } from "../types";

interface FeatureItem {
  label: string;
  href: string;
}

export const featureItems: FeatureItem[] = [
  {
    label: "Beneficios",
    href: "#beneficios",
  },
  {
    label: "Funciones",
    href: "#funciones",
  },
  {
    label: "Nuestros clientes",
    href: "#clientes",
  },
  {
    label: "Prueba social",
    href: "#prueba-social",
  },
];

export const registerItems: FeatureItem[] = [
  {
    label: "Tipo negocio",
    href: "/registro/negocio",
  },
  {
    label: "Tipo cliente",
    href: "/registro/cliente",
  },
];

export const features: {
  id: FeatureType;
  title: string;
  description: string;
}[] = [
  {
    id: "transactions",
    title: "Ingresos y gastos",
    description:
      "Anota cada movimiento en segundos y organízalo por categorías para saber en qué se va tu dinero.",
  },
  {
    id: "loans",
    title: "Préstamos y cobros",
    description:
      "Controla cuotas, fechas y saldos pendientes, con recordatorios para que nada se te pase.",
  },
  {
    id: "reports",
    title: "Reportes claros",
    description:
      "Conoce los resultados de tu negocio de un vistazo y descarga tus reportes en Excel o PDF.",
  },
];
