import { DropdownItem } from "@/features/landing/types";

export const businessCategories: string[] = [
  "retail",
  "food",
  "fashion",
  "beauty",
  "technology",
  "services",
  "other",
];

export const BUSINESS_CATEGORIES: DropdownItem[] = [
  { label: "Tienda y comercio", href: "#", value: businessCategories[0] },
  { label: "Alimentos y restaurantes", href: "#", value: businessCategories[1] },
  { label: "Moda y accesorios", href: "#", value: businessCategories[2] },
  { label: "Belleza y cuidado personal", href: "#", value: businessCategories[3] },
  { label: "Tecnología", href: "#", value: businessCategories[4] },
  { label: "Servicios", href: "#", value: businessCategories[5] },
  { label: "Otro", href: "#", value: businessCategories[6] },
];
