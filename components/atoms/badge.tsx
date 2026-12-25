import type { HTMLAttributes } from "react";

export default function Badge({
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`text-[10px] font-semibold uppercase tracking-wider text-[#47766D] ${className}`}
      {...props}
    />
  );
}