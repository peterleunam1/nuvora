"use client";

import { authService } from "../services/auth.service";

export default function useResendConfirmation() {
  const resendEmail = async (email: string): Promise<void> => {
    try {
      await authService.resendConfirmationEmail(email);
    } catch (error) {
      throw error;
    }
  };

  return { resendEmail };
}
