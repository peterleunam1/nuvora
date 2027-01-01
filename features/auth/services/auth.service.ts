import { createClient } from "@/infrastructure/supabase/client";
import {
  ForgotPasswordParams,
  LoginParams,
  RegisterBusinessParams,
  ResetPasswordParams,
} from "../types/auth.types";

const AUTH_ERROR_MESSAGES = {
  general: "No pudimos crear tu cuenta. Verifica tus datos e inténtalo nuevamente.",
  existingUser:
    "No fue posible completar el registro. Si ya tienes una cuenta, puedes iniciar sesión.",
  unexpected: "Algo salió mal. Por favor, inténtalo nuevamente en unos momentos.",
  resend: "No pudimos reenviar el correo de confirmación. Inténtalo nuevamente.",
  verification:
    "No pudimos verificar tu correo electrónico. El enlace puede haber expirado o ya no ser válido.",
  invalidCredentials: "El correo electrónico o la contraseña son incorrectos.",
  emailNotConfirmed: "Debes confirmar tu correo electrónico antes de iniciar sesión.",
  tooManyRequests: "Has realizado demasiados intentos. Espera unos minutos e inténtalo nuevamente.",
  forgotPassword: "No pudimos enviar el enlace de recuperación. Inténtalo nuevamente.",
  updatePassword: "No pudimos actualizar tu contraseña. Inténtalo nuevamente.",
};

const getEmailRedirectTo = () => `${window.location.origin}/callback`;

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
      throw new Error(AUTH_ERROR_MESSAGES.general);
    }

    if (!data.user) {
      throw new Error(AUTH_ERROR_MESSAGES.unexpected);
    }

    if (data.user.identities?.length === 0) {
      throw new Error(AUTH_ERROR_MESSAGES.existingUser);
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
        throw new Error(AUTH_ERROR_MESSAGES.emailNotConfirmed);
      }

      if (error.code === "over_request_rate_limit") {
        throw new Error(AUTH_ERROR_MESSAGES.tooManyRequests);
      }

      if (error.code === "invalid_credentials") {
        throw new Error(AUTH_ERROR_MESSAGES.invalidCredentials);
      }

      throw new Error(AUTH_ERROR_MESSAGES.unexpected);
    }

    if (!data.user || !data.session) {
      throw new Error(AUTH_ERROR_MESSAGES.unexpected);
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
      throw new Error(AUTH_ERROR_MESSAGES.resend);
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

        throw new Error(AUTH_ERROR_MESSAGES.forgotPassword);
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
        console.error("[SUPABASE UPDATE PASSWORD ERROR]", {
          message: error.message,
          code: error.code,
          status: error.status,
        });

        throw new Error(AUTH_ERROR_MESSAGES.updatePassword);
      }

      if (!data.user) {
        throw new Error(AUTH_ERROR_MESSAGES.updatePassword);
      }
    } catch (error) {
      console.error("[AUTH SERVICE UPDATE PASSWORD ERROR]", error);

      throw error;
    }
  },
};
