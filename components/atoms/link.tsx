"use client";
import Link from "next/link";
interface LinkProps {
  href: string;
  text: string;
}
export default function LinkComponent({ href, text }: LinkProps) {
  return (
    <Link
      href={href}
      className="font-semibold text-[#0F3D3E] transition-colors duration-200 hover:text-[#47766D] hover:underline"
    >
      {text}
    </Link>
  );
}
