"use client";

import { authService } from "../services";
import { ForgotPasswordParams } from "../types";

export default function useForgotPassword() {
  const forgotPassword = async (params: ForgotPasswordParams): Promise<void> => {
    try {
      await authService.forgotPassword(params);
    } catch (error) {
      console.error("[USE FORGOT PASSWORD ERROR]", error);
      throw error;
    }
  };

  return {
    forgotPassword,
  };
}
