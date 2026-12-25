import { Typography } from "../atoms";


type StatItemProps = {
  value: string;
  label: string;
};

export default function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col gap-1">
      <Typography
        variant="title"
        className="
          text-[32px] font-bold leading-none
          tracking-[-0.045em]
          text-white
          sm:text-[40px]
          lg:text-[46px]
        "
      >
        {value}
      </Typography>

      <Typography
        variant="description"
        className="text-xs text-white/60 sm:text-sm"
      >
        {label}
      </Typography>
    </div>
  );
}
