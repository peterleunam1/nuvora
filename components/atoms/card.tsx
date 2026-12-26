import React, { PropsWithChildren } from "react";

interface CardProps extends PropsWithChildren {
  style?: string;
}
export default function Card({ children, style }: CardProps) {
  const className: string = `flex h-full flex-col gap-4 rounded-2xl bg-white p-3 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${style}`;
  return <article className={className}>{children}</article>;
}
