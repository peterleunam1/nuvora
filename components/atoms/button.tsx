import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "light" | "dark";
};

export default function Button({
  variant = "dark",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const styles = {
    dark: "bg-[#0F3D3E] text-white hover:bg-[#185453]",
    light: "bg-white text-[#0F3D3E] hover:bg-gray-100",
  };

  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition-colors disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
