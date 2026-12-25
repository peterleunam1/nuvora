import type { HTMLAttributes } from "react";

export default function Badge({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`text-[10px] font-semibold tracking-wider text-[#47766D] uppercase ${className}`}
      {...props}
    />
  );
}
