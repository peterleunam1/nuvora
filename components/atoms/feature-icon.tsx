import type { LucideIcon } from "lucide-react";

type FeatureIconProps = {
  icon: LucideIcon;
};

export default function FeatureIcon({ icon: Icon }: FeatureIconProps) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF1EF]">
      <Icon
        size={17}
        strokeWidth={1.8}
        className="text-[#0F3D3E]"
        aria-hidden="true"
      />
    </div>
  );
}