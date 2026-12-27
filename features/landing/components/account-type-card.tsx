import type { ReactNode } from "react";
import { RadioButton, Typography } from "@/components/atoms";

type AccountTypeCardProps = {
  id: string;
  name: string;
  value: string;
  title: string;
  description: string;
  badge: string;
  icon: ReactNode;
  checked: boolean;
  onChange: (value: string) => void;
};

export function AccountTypeCard({
  id,
  name,
  value,
  title,
  description,
  badge,
  icon,
  checked,
  onChange,
}: AccountTypeCardProps) {
  const labelClasses: string = `group flex cursor-pointer flex-col gap-4 rounded-2xl border p-4 transition-all duration-800 ease-out sm:p-5 ${
    checked
      ? "border-[#0F3D3E] bg-[#EAF1EF] shadow-[0_5px_20px_rgba(15,61,62,0.06)]"
      : "border-[#E5EAE7] bg-white hover:border-[#A9BCB4] hover:bg-[#FCFDFC]"
  } `;

  const iconClasses: string = `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
    checked ? "bg-[#EAF1EF] text-[#0F3D3E]" : "bg-[#F1F4F2] text-[#47766D]"
  } `;

  const checkClasses: string = `inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium ${
    checked ? "bg-[#E1F2E9] text-[#28734B]" : "bg-[#F1F3F1] text-[#66716D]"
  } `;

  return (
    <label htmlFor={id} className={labelClasses}>
      <div className="flex items-start gap-3">
        <div className={iconClasses}>{icon}</div>

        <div className="min-w-0 flex-1 space-y-1">
          <Typography variant="title" as="h3">
            {title}
          </Typography>

          <span className={checkClasses}>{badge}</span>
        </div>

        <div className="pt-1">
          <RadioButton id={id} name={name} value={value} checked={checked} onChange={onChange} />
        </div>
      </div>

      <Typography variant="description" as="p">
        {description}
      </Typography>
    </label>
  );
}
