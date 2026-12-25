import {
  ArrowDownLeft,
  CalendarDays,
  Clock3,
  FileSpreadsheet,
  HandCoins,
  LucideIcon,
  Receipt,
  ShoppingBag,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { FeatureType } from "../components/functs-dashboard-preview";

interface ChartBar {
  height: string;
  delay: string;
  active?: boolean;
}
interface DashboardContent {
  eyebrow: string;
  title: string;
  description: string;
  metrics: { label: string; value: string; color: "green" | "dark" }[];
  rows: {
    title: string;
    category: string;
    amount: string;
    icon: LucideIcon;
    positive: boolean;
  }[];
  chart: number[];
}

export const chartBars: ChartBar[] = [
  { height: "40%", delay: "150ms" },
  { height: "62%", delay: "280ms" },
  { height: "48%", delay: "390ms" },
  { height: "78%", delay: "520ms" },
  { height: "92%", delay: "650ms", active: true },
];


export const dashboardContent: { [key in FeatureType]: DashboardContent } = {
  transactions: {
    eyebrow: "MOVIMIENTOS",
    title: "Ingresos y gastos",
    description: "Controla el dinero de tu negocio.",
    metrics: [
      { label: "Ingresos", value: "$3.480.000", color: "green" },
      { label: "Gastos", value: "$1.240.000", color: "dark" },
    ],
    rows: [
      {
        title: "Venta del día",
        category: "Ingreso",
        amount: "+ $120.000",
        icon: ArrowDownLeft,
        positive: true,
      },
      {
        title: "Compra de mercancía",
        category: "Gasto",
        amount: "- $65.000",
        icon: ShoppingBag,
        positive: false,
      },
      {
        title: "Pago de servicios",
        category: "Gasto",
        amount: "- $45.000",
        icon: Receipt,
        positive: false,
      },
    ],
    chart: [40, 65, 50, 85, 70, 100],
  },

  loans: {
    eyebrow: "CUENTAS POR COBRAR",
    title: "Préstamos y cobros",
    description: "Ten tus cuentas pendientes bajo control.",
    metrics: [
      { label: "Por cobrar", value: "$850.000", color: "green" },
      { label: "Abonos recibidos", value: "$320.000", color: "dark" },
    ],
    rows: [
      {
        title: "Juan Pérez",
        category: "Abono recibido",
        amount: "+ $80.000",
        icon: HandCoins,
        positive: true,
      },
      {
        title: "María Rodríguez",
        category: "Saldo pendiente",
        amount: "$150.000",
        icon: Clock3,
        positive: false,
      },
      {
        title: "Carlos Gómez",
        category: "Próximo vencimiento",
        amount: "$90.000",
        icon: CalendarDays,
        positive: false,
      },
    ],
    chart: [35, 50, 45, 75, 65, 90],
  },

  reports: {
    eyebrow: "REPORTES",
    title: "Resumen de resultados",
    description: "Entiende cómo evoluciona tu negocio.",
    metrics: [
      { label: "Balance neto", value: "$2.240.000", color: "green" },
      { label: "Margen estimado", value: "64,3 %", color: "dark" },
    ],
    rows: [
      {
        title: "Ingresos del período",
        category: "Resumen mensual",
        amount: "$3.480.000",
        icon: TrendingUp,
        positive: true,
      },
      {
        title: "Gastos del período",
        category: "Resumen mensual",
        amount: "$1.240.000",
        icon: Wallet,
        positive: false,
      },
      {
        title: "Reporte disponible",
        category: "Exportar información",
        amount: "Excel / PDF",
        icon: FileSpreadsheet,
        positive: true,
      },
    ],
    chart: [30, 55, 45, 75, 85, 100],
  },
};
