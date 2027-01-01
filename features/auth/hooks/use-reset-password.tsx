"use client";

import { authService } from "../services/auth.service";
import type { ResetPasswordParams } from "../types/auth.types";

export default function useResetPassword() {
  const updatePassword = async (params: ResetPasswordParams): Promise<void> => {
    try {
      await authService.updatePassword(params);
    } catch (error) {
      console.error("[USE RESET PASSWORD ERROR]", error);
      throw error;
    }
  };

  return {
    updatePassword,
  };
}
