import { AuthNavbar } from "@/features/auth/components";
import type { PropsWithChildren } from "react";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <main className="auth-background min-h-screen overflow-hidden text-[#171F1E]">
      <AuthNavbar />
      <div className="mx-auto grid min-h-[calc(100svh-80px)] max-w-7xl grid-cols-1 items-center gap-8 px-6 py-4 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-16 lg:pb-6">
        {children}
      </div>
    </main>
  );
}
