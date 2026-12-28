import { Check } from "lucide-react";

export type FormStepStatus = "completed" | "active" | "pending";

type FormStepIndicatorProps = {
  number: number;
  label: string;
  status: FormStepStatus;
};

export default function FormStepIndicator({ number, label, status }: FormStepIndicatorProps) {
  const isCompleted = status === "completed";
  const isActive = status === "active";

  const indicatorClasses = [
    "relative flex size-9 shrink-0 items-center justify-center",
    "rounded-full border transition-all duration-300",
    "text-xs font-semibold",
    isCompleted && "border-[#0F3D3E] bg-[#0F3D3E] text-white shadow-sm",
    isActive && "border-[#0F3D3E] bg-[#EAF1EF] text-[#0F3D3E] ring-4 ring-[#0F3D3E]/5",
    !isCompleted && !isActive && "border-[#DCE3DF] bg-white text-[#89938F]",
  ]
    .filter(Boolean)
    .join(" ");

  const labelClasses = [
    "whitespace-nowrap text-xs transition-colors duration-300",
    isActive
      ? "font-semibold text-[#0F3D3E]"
      : isCompleted
        ? "font-medium text-[#52635E]"
        : "font-medium text-[#89938F]",
  ].join(" ");

  return (
    <div
      className="flex shrink-0 items-center gap-2.5"
      aria-current={isActive ? "step" : undefined}
    >
      <div className={indicatorClasses}>
        {isCompleted ? <Check size={16} strokeWidth={2.5} /> : number}
      </div>

      <span className={labelClasses}>{label}</span>
    </div>
  );
}
