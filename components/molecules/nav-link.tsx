
import type { AnchorHTMLAttributes } from "react";
import { Typography } from "../atoms/typography";

type NavLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
};

export function NavLink({
  active = false,
  className = "",
  children,
  ...props
}: NavLinkProps) {
  return (
    <a
      {...props}
      className={`
        relative inline-flex items-center
        py-1
        transition-colors duration-200
        hover:text-[#0F3D3E]
        ${active ? "text-[#0F3D3E]" : "text-gray-500"}
        ${className}
      `}
    >
      <Typography
        as="span"
        variant="description"
        className="text-sm font-normal hover:font-bold ease duration-200"
      >
        {children}
      </Typography>

      {active && (
        <span className="absolute -bottom-1 left-0 h-px w-full bg-[#0F3D3E]" />
      )}
    </a>
  );
}
