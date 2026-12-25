
import { Typography } from "@/components/atoms";
import {
  Wallet,
  HandCoins,
  FileSpreadsheet,
  CircleCheck,
} from "lucide-react";
import { dashboardContent } from "../constants";


export type FeatureType = "transactions" | "loans" | "reports";

type FeaturesDashboardPreviewProps = {
  activeFeature: FeatureType;
};

export default function FunctsDashboardPreview({
  activeFeature,
}: FeaturesDashboardPreviewProps) {
  const content = dashboardContent[activeFeature];

  return (
    <div
      key={activeFeature}
      className="
        relative mx-auto w-full max-w-122.5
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
