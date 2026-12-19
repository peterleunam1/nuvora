
import type { ReactNode } from "react";
import { Typography } from "../atoms/typography";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  variant?: "hero" | "section";
  alignment?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
};

const variants = {
  hero: {
    title: "text-[42px] sm:text-[52px] lg:text-[62px] leading-[1.08]",
    description: "text-base sm:text-lg leading-[1.8]",
    gap: "mt-7",
  },
  section: {
    title: "text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.15]",
    description: "text-sm sm:text-base leading-[1.7]",
    gap: "mt-3",
  },
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  variant = "section",
  alignment = "left",
  theme = "light",
  className = "",
}: SectionHeaderProps) {
  const styles = variants[variant];
  const isDark = theme === "dark";

  return (
    <div
      className={`
        flex w-full flex-col
        ${alignment === "center"
          ? "items-center text-center"
          : "items-start text-left"}
        ${className}
      `}
    >
      <Typography
        variant="eyebrow"
        className={`
          text-[10px] sm:text-[11px]
          font-semibold uppercase tracking-[0.12em]
          ${isDark ? "text-[#A4D8C9]" : "text-[#47766D]"}
        `}
      >
        {eyebrow}
      </Typography>

      {variant === "hero" ? (
        <h1
          className={`
            mt-5 max-w-[540px]
            font-bold tracking-[-0.045em]
            ${isDark ? "text-white" : "text-[#17211F]"}
            ${styles.title}
          `}
        >
          {title}
        </h1>
      ) : (
        <h2
          className={`
            mt-3 max-w-[650px]
            font-bold tracking-[-0.035em]
            ${isDark ? "text-white" : "text-[#17211F]"}
            ${styles.title}
          `}
        >
          {title}
        </h2>
      )}

      {description && (
        <Typography
          variant="description"
          className={`
            ${styles.gap}
            max-w-[620px]
            ${isDark ? "text-white/65" : "text-gray-500"}
            ${styles.description}
          `}
        >
          {description}
        </Typography>
      )}
    </div>
  );
}
