interface Stories {
  initials: string;
  background: string;
  location: string;
  title: string;
  description: string;
  href: string;
}

export const stories: Stories[] = [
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
