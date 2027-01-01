"use client";

import { useRouter } from "next/navigation";

import { authService } from "../services/auth.service";
import type { LoginParams } from "../types/auth.types";
import { PRIVATE_ROUTES } from "@/shared/constants";

export default function useLogin() {
  const router = useRouter();

  const login = async (params: LoginParams): Promise<void> => {
    try {
      await authService.login(params);
      router.replace(PRIVATE_ROUTES.DASHBOARD);
      router.refresh();
    } catch (error) {
      console.error("[USE LOGIN ERROR]", error);
      throw error;
    }
  };

  return {
    login,
  };
}
