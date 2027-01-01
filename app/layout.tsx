import type { Metadata } from "next";
import { Epilogue } from "next/font/google";
import "./globals.css";
import { cn } from "@/shared/lib/utils";

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nuvora",
  description: "Organiza las finanzas de tu negocio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={cn("h-full", epilogue.variable)}>
      <body className="flex min-h-full flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
