import "./finance-preview.css";

import { Check } from "lucide-react";

const chartBars = [
  { height: "40%", delay: "150ms" },
  { height: "62%", delay: "280ms" },
  { height: "48%", delay: "390ms" },
  { height: "78%", delay: "520ms" },
  { height: "92%", delay: "650ms", active: true },
];

export function FinancePreview() {
  return (
    <div
      className="
        relative flex min-h-[420px] w-full
        items-center justify-center
        overflow-hidden rounded-[32px]
        bg-[#EAF1EF] px-5 py-10
        sm:min-h-[520px]
        lg:min-h-[560px]
      "
    >
      {/* Decorative background glow */}
      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[300px] w-[300px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-white/60 blur-3xl
        "
      />
      

      {/* Phone */}
      <div
        className="
          animate-phone-float
          relative z-10
          w-[235px]
          rounded-[42px]
          border-[9px] border-[#17211F]
          bg-[#FCFCF9]
          px-5 pb-6 pt-8
          shadow-[0_20px_50px_rgba(15,61,62,0.10)]
          sm:w-[250px]
        "
      >
        
        {/* Notch */}
        <div
          className="
            absolute left-1/2 top-0
            h-4 w-24 -translate-x-1/2
            rounded-b-xl bg-[#17211F]
          "
        />

        {/* Balance */}
        <div className="mt-2">
          <p className="text-xs text-gray-500">Saldo de hoy</p>

          <p
            className="
              mt-3 whitespace-nowrap
              text-[32px] font-bold
              tracking-tight text-[#17211F]
            "
          >
            $1.250.000
          </p>
        </div>

        {/* Income and expense */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#EAF1EF] p-3">
            <p className="text-[10px] text-gray-500">Ingresos</p>

            <p className="mt-1 text-xs font-medium text-[#16835D]">+</p>

            <p className="text-sm font-bold text-[#16835D]">840.000</p>
          </div>

          <div className="rounded-xl bg-[#F1F1EC] p-3">
            <p className="text-[10px] text-gray-500">Gastos</p>

            <p className="mt-1 text-xs font-medium text-[#17211F]">−</p>

            <p className="text-sm font-bold text-[#17211F]">310.000</p>
          </div>
        </div>

        {/* Animated chart */}
        <div
          className="
            mt-7 flex h-[100px]
            items-end justify-between gap-2
          "
        >
          {chartBars.map((bar, index) => (
            <div
              key={index}
              className={`
                animate-bar-rise
                flex-1 rounded-t-md
                ${bar.active ? "bg-[#0F3D3E]" : "bg-[#CDE3DB]"}
              `}
              style={{
                height: bar.height,
                animationDelay: bar.delay,
              }}
            />
          ))}
        </div>

        {/* Phone CTA */}
        <div
          className="
            mt-8 rounded-full
            bg-[#0F3D3E]
            px-3 py-3
            text-center text-[11px]
            font-semibold text-white
          "
        >
          Registrar movimiento
        </div>
      </div>

      {/* Floating notification */}
      <div
        className="
          animate-notification-float
          absolute bottom-[12%] left-[5%]
          z-20 flex items-center gap-3
          rounded-2xl bg-white
          px-4 py-3
          shadow-[0_10px_30px_rgba(0,0,0,0.08)]
          sm:bottom-[12%] sm:left-[7%]
        "
      >
        {/* Success indicator */}
        <div
          className="
            animate-success-pulse
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-full bg-[#A4E5D2]
            text-[#0F3D3E]
          "
        >
          <Check size={18} strokeWidth={2.5} />
        </div>

        <p
          className="
            max-w-[140px]
            text-xs font-semibold
            leading-relaxed text-[#17211F]
          "
        >
          Maneja tu dinero de forma fácil
        </p>
      </div>
    </div>
  );
}
