"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const VERIFICATION_EMAIL_KEY = "nuvora:verification-email";

export default function useVerificationEmail() {
  const router = useRouter();

  const [email] = useState<string>(() => {
    if (typeof window === "undefined") return "";

    return sessionStorage.getItem(VERIFICATION_EMAIL_KEY) ?? "";
  });

  useEffect(() => {
    if (!email) {
      router.replace("/register/business");
    }
  }, [email, router]);

  return { email };
}
