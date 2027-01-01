import { createClient } from "@/infrastructure/supabase/client";
import {
  ForgotPasswordParams,
  LoginParams,
  RegisterBusinessParams,
  ResetPasswordParams,
} from "../types/auth.types";
import { AUTH_ERROR_MESSAGES } from "../constants";

const getEmailRedirectTo = () => `${window.location.origin}/callback`;

const {
  general,
  existingUser,
  unexpected,
  resend,
  invalidCredentials,
  emailNotConfirmed,
  tooManyRequests,
  forgotPassword,
  updatePassword,
} = AUTH_ERROR_MESSAGES;

export const authService = {
  async registerBusiness(params: RegisterBusinessParams) {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email: params.email.trim().toLowerCase(),
      password: params.password,
      options: {
        emailRedirectTo: getEmailRedirectTo(),
        data: {
          first_name: params.firstName.trim(),
          last_name: params.lastName.trim(),
          phone: params.phone?.trim() || null,
          user_type: "business",
          business_name: params.businessName.trim(),
          business_category: params.businessCategory,
        },
      },
    });

    if (error) {
      throw new Error(general);
    }

    if (!data.user) {
      throw new Error(unexpected);
    }

    if (data.user.identities?.length === 0) {
      throw new Error(existingUser);
    }

    return data.user;
  },
  async login(params: LoginParams) {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: params.email.trim().toLowerCase(),
      password: params.password,
    });

    if (error) {
      if (error.code === "email_not_confirmed") {
        throw new Error(emailNotConfirmed);
      }

      if (error.code === "over_request_rate_limit") {
        throw new Error(tooManyRequests);
      }

      if (error.code === "invalid_credentials") {
        throw new Error(invalidCredentials);
      }

      throw new Error(unexpected);
    }

    if (!data.user || !data.session) {
      throw new Error(unexpected);
    }

    return data.user;
  },

  async resendConfirmationEmail(email: string): Promise<void> {
    const supabase = createClient();

    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim().toLowerCase(),
      options: {
        emailRedirectTo: getEmailRedirectTo(),
      },
    });

    if (error) {
      throw new Error(resend);
    }
  },

  async forgotPassword(params: ForgotPasswordParams): Promise<void> {
    try {
      const supabase = createClient();

      const redirectTo = new URL("/callback", window.location.origin);

      redirectTo.searchParams.set("flow", "recovery");

      const { error } = await supabase.auth.resetPasswordForEmail(
        params.email.trim().toLowerCase(),
        {
          redirectTo: redirectTo.toString(),
        },
      );

      if (error) {
        console.error("[SUPABASE FORGOT PASSWORD ERROR]", {
          message: error.message,
          code: error.code,
          status: error.status,
        });

        throw new Error(forgotPassword);
      }
    } catch (error) {
      console.error("[AUTH SERVICE FORGOT PASSWORD ERROR]", error);

      throw error;
    }
  },

  async updatePassword(params: ResetPasswordParams): Promise<void> {
    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.updateUser({
        password: params.password,
      });

      if (error) {
        if (error.code === "invalid_password") {
          throw new Error("La contraseña no cumple con los requisitos de seguridad.");
        }

        if (error.code === "same_password") {
          throw new Error(
            "La contraseña no puede ser la misma que la anterior. Por favor, elige una diferente.",
          );
        }

        console.error("[SUPABASE UPDATE PASSWORD ERROR]", {
          message: error.message,
          code: error.code,
          status: error.status,
        });

        throw new Error(updatePassword);
      }

      if (!data.user) {
        throw new Error(updatePassword);
      }
    } catch (error) {
      console.error("[AUTH SERVICE UPDATE PASSWORD ERROR]", error);

      throw error;
    }
  },
};
