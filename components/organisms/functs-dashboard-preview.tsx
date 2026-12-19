
import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  ShoppingBag,
  HandCoins,
  TrendingUp,
  CalendarDays,
  Clock3,
  FileSpreadsheet,
  CircleCheck,
  Receipt,
} from "lucide-react";
import { Typography } from "../atoms/typography";


export type FeatureType = "transactions" | "loans" | "reports";

type FeaturesDashboardPreviewProps = {
  activeFeature: FeatureType;
};

const dashboardContent = {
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

export function FunctsDashboardPreview({
  activeFeature,
}: FeaturesDashboardPreviewProps) {
  const content = dashboardContent[activeFeature];

  return (
    <div
      key={activeFeature}
      className="
        relative mx-auto w-full max-w-[490px]
        animate-dashboard-enter
        ease duration-500
      "
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -inset-5
          rounded-[32px] bg-[#B9DED1]/50
          opacity-70 blur-2xl
        "
      />

      {/* Dashboard card */}
      <div className="
        relative z-10 rounded-[22px]
        border border-white/80 bg-[#F9FBF9]
        p-4 shadow-[0_24px_65px_rgba(15,61,62,0.09)]
        sm:p-6
      ">

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <Typography
              variant="eyebrow"
              className="
                text-[9px] font-semibold
                uppercase tracking-widest text-[#47766D]
              "
            >
              {content.eyebrow}
            </Typography>

            <h3 className="
              mt-1 text-xl font-bold
              tracking-tight text-[#17211F]
            ">
              {content.title}
            </h3>

            <p className="mt-1 text-[10px] text-[#89938F]">
              {content.description}
            </p>
          </div>

          <div className="rounded-xl bg-[#EAF1EF] p-2.5 text-[#0F3D3E]">
            {activeFeature === "transactions" && <Wallet size={20} />}
            {activeFeature === "loans" && <HandCoins size={20} />}
            {activeFeature === "reports" && <FileSpreadsheet size={20} />}
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="
                rounded-xl border border-[#E8EFEB]
                bg-white p-3
              "
            >
              <span className="text-[10px] text-gray-500">
                {metric.label}
              </span>

              <p className={`
                mt-2 text-base font-bold
                tracking-tight sm:text-lg
                ${
                  metric.color === "green"
                    ? "text-[#0F3D3E]"
                    : "text-[#17211F]"
                }
              `}>
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Chart */}
        {/* <div className="
          mt-4 rounded-2xl
          border border-[#E8EFEB]
          bg-white p-4
        ">
          <div className="mb-5 flex items-center justify-between">
            <Typography
              variant="title"
              className="text-sm font-semibold text-[#17211F]"
            >
              {activeFeature === "loans"
                ? "Evolución de cobros"
                : activeFeature === "reports"
                  ? "Rendimiento del negocio"
                  : "Actividad financiera"}
            </Typography>

            <span className="text-[10px] text-gray-400">
              Últimos 6 meses
            </span>
          </div>

          <div className="
            flex h-[105px] items-end
            justify-between gap-3
          ">
            {content.chart.map((height, index) => (
              <div
                key={index}
                className="
                  flex h-full flex-1 items-end
                  justify-center gap-1
                "
              >
                <div
                  style={{ height: `${height}%` }}
                  className="
                    w-full max-w-[24px]
                    rounded-t-md bg-[#0F3D3E]
                    transition-all duration-500 ease-out
                  "
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-[#0F3D3E]" />
            <span className="text-[10px] text-gray-500">
              {activeFeature === "loans"
                ? "Cobros registrados"
                : activeFeature === "reports"
                  ? "Resultados del período"
                  : "Movimientos registrados"}
            </span>
          </div>
        </div> */}

        {/* Recent activity */}
        <div className="
          mt-4 rounded-2xl
          border border-[#E8EFEB]
          bg-white p-4
        ">
          <div className="mb-3 flex items-center justify-between">
            <Typography
              variant="title"
              className="text-sm font-semibold text-[#17211F]"
            >
              {activeFeature === "loans"
                ? "Actividad de clientes"
                : activeFeature === "reports"
                  ? "Resumen del período"
                  : "Movimientos recientes"}
            </Typography>

            <span className="text-[10px] font-medium text-[#47766D]">
              Ver todos
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {content.rows.map((row) => {
              const Icon = row.icon;

              return (
                <div
                  key={row.title}
                  className="flex items-center gap-3"
                >
                  <div className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-xl bg-[#EAF1EF]
                    text-[#0F3D3E]
                  ">
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="
                      truncate text-xs font-semibold text-[#17211F]
                    ">
                      {row.title}
                    </p>

                    <p className="text-[10px] text-gray-400">
                      {row.category}
                    </p>
                  </div>

                  <span className={`
                    whitespace-nowrap text-[11px]
                    font-semibold tabular-nums
                    ${
                      row.positive
                        ? "text-[#25866B]"
                        : "text-[#17211F]"
                    }
                  `}>
                    {row.amount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status footer */}
        <div className="
          mt-4 flex items-center gap-2
          px-1
        ">
          <CircleCheck size={14} className="text-[#25866B]" />
          <span className="text-[10px] text-[#66716D]">
            Información organizada en un solo lugar
          </span>
        </div>
      </div>
    </div>
  );
}
