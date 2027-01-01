import "server-only";

import { createClient } from "@/infrastructure/supabase/server";
import { AUTH_ERROR_MESSAGES } from "../constants";

const { callback } = AUTH_ERROR_MESSAGES;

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

        throw new Error(callback);
      }

      if (!data.user) {
        throw new Error(callback);
      }

      return data.user;
    } catch (error) {
      console.error("[AUTH SERVER SERVICE ERROR]", error);

      throw error;
    }
  },
};
