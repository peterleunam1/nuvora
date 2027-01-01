import "server-only";

import { createClient } from "@/infrastructure/supabase/server";

const AUTH_ERROR_MESSAGES = {
  callback:
    "No pudimos completar la autenticación. El enlace puede haber expirado o ya no ser válido.",
};

export const authServerService = {
  async exchangeCodeForSession(code: string) {
    try {
      const supabase = await createClient();

      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error("[SUPABASE AUTH CALLBACK ERROR]", {
          message: error.message,
          code: error.code,
          status: error.status,
        });

        throw new Error(AUTH_ERROR_MESSAGES.callback);
      }

      if (!data.user) {
        throw new Error(AUTH_ERROR_MESSAGES.callback);
      }

      return data.user;
    } catch (error) {
      console.error("[AUTH SERVER SERVICE ERROR]", error);

      throw error;
    }
  },
};
