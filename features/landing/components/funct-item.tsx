import { Typography } from "@/components/atoms";

type FunctItemProps = {
  title: string;
  description: string;
  active?: boolean;
  onActivate: () => void;
};

export default function FunctItem({
  title,
  description,
  active = false,
  onActivate,
}: FunctItemProps) {
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
      className="group flex w-full gap-3 rounded-r-lg text-left transition-all duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] focus-visible:ring-offset-4"
    >
      {/* Línea de selección */}
      <span
        className={`ease w-0.5 shrink-0 self-stretch rounded-full transition-all duration-400 ${
          active ? "bg-[#0F3D3E]" : "bg-[#DCE8E3] group-hover:bg-[#8FB9AA]"
        } `}
      />

      <span className="flex flex-col gap-1 py-1">
        <Typography
          variant="title"
          className={`text-sm font-semibold tracking-[-0.02em] transition-colors duration-300 ${
            active ? "text-[#0F3D3E]" : "text-[#17211F] group-hover:text-[#0F3D3E]"
          } `}
        >
          {title}
        </Typography>

        <Typography
          variant="description"
          className="max-w-lg text-xs leading-relaxed text-[#66716D] sm:text-[13px]"
        >
          {description}
        </Typography>
      </span>
    </button>
  );
}
