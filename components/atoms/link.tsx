"use client";
import Link from "next/link";
interface LinkProps {
  href: string;
  text: string | React.ReactNode;
  className?: string;
}
export default function LinkComponent({ href, text, className }: LinkProps) {
  const classes: string = `font-semibold text-[#0F3D3E] transition-colors duration-200 hover:text-[#47766D] hover:underline ${className ?? ""}`;
  return (
    <Link href={href} className={classes}>
      {text}
    </Link>
  );
}
