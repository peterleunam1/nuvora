import type { HTMLAttributes } from "react";

type TypographyProps = HTMLAttributes<HTMLElement> & {
  as?: "h2" | "h3" | "p" | "span";
  variant?: "eyebrow" | "title" | "description" | "label";
};

const variants = {
  eyebrow: "text-[10px] font-semibold uppercase tracking-[0.15em]",
  title: "text-lg font-semibold tracking-tight text-[#183B36]",
  description: "text-sm leading-relaxed text-gray-500",
  label: "text-xs font-medium text-gray-600",
};

export default function Typography({
  as: Component = "p",
  variant = "description",
  className = "",
  ...props
}: TypographyProps) {
  return (
    <Component
      className={`${variants[variant]} ${className}`}
      {...props}
    />
  );
}