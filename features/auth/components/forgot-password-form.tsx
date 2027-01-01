"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, MailCheck, RefreshCw } from "lucide-react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button, Card, LinkComponent, Typography } from "@/components/atoms";
import { AlertMessage, Input } from "@/components/molecules";

import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "../schemas/forgot-password-schema";
type ForgotPasswordFormProps = {
  onSubmit: (values: ForgotPasswordFormValues) => Promise<void> | void;
};

export function ForgotPasswordForm({ onSubmit }: ForgotPasswordFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    try {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));

      const searchParams = new URLSearchParams(window.location.search);

      const errorCode = hashParams.get("error_code") || searchParams.get("error");

      if (!errorCode) {
        return;
      }

      const errorMessages: Record<string, string> = {
        otp_expired:
          "El enlace de recuperación ha expirado o ya fue utilizado. Solicita uno nuevo.",
        access_denied: "No pudimos validar el enlace de recuperación. Solicita uno nuevo.",
        missing_code: "No encontramos el código de recuperación. Solicita un nuevo enlace.",
        recovery_failed: "No pudimos validar tu solicitud de recuperación. Inténtalo nuevamente.",
      };

      setError("root.server", {
        type: "server",
        message:
          errorMessages[errorCode] ||
          "No pudimos procesar el enlace de recuperación. Solicita uno nuevo.",
      });

      // Limpiamos los parámetros de error de la URL.
      window.history.replaceState(null, "", window.location.pathname);
    } catch (error) {
      console.error("[FORGOT PASSWORD URL ERROR]", error);
    }
  }, [setError]);

  const handleForgotPassword = async (values: ForgotPasswordFormValues) => {
    try {
      clearErrors("root.server");

      await onSubmit(values);

      setIsSubmitted(true);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message:
          error instanceof Error
            ? error.message
            : "No pudimos procesar tu solicitud. Inténtalo nuevamente.",
      });
    }
  };

  if (isSubmitted) {
    return (
      <Card style="w-full max-w-[460px] px-6 py-4 md:px-10 md:py-11 hover:translate-y-0">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF1EF]">
            <MailCheck size={28} className="text-[#0F3D3E]" />
          </div>

          <Typography as="h1" variant="title">
            Revisa tu correo
          </Typography>

          <Typography as="p" variant="description">
            Si existe una cuenta asociada a este correo, recibirás un enlace para restablecer tu
            contraseña. Revisa también tu carpeta de spam.
          </Typography>

          <LinkComponent
            href="/login"
            className="mt-6 flex items-center justify-center gap-2 text-sm"
            text={
              <>
                <ArrowLeft size={16} />
                Volver al inicio de sesión
              </>
            }
          />
        </div>
      </Card>
    );
  }

  return (
    <Card style="flex flex-col gap-6 w-full max-w-[460px] px-6 py-4 md:px-10 md:py-11 hover:translate-y-0">
      <div className="flex flex-col gap-2">
        <Typography as="h1" variant="title">
          ¿Olvidaste tu contraseña?
        </Typography>

        <Typography as="p" variant="description">
          No te preocupes. Ingresa el correo electrónico asociado a tu cuenta y te enviaremos un
          enlace para restablecerla.
        </Typography>
      </div>

      {errors.root?.server?.message && (
        <AlertMessage variant="destructive" message={errors.root.server.message} />
      )}
      <form onSubmit={handleSubmit(handleForgotPassword)} className="space-y-5" noValidate>
        <Input
          id="email"
          label="Correo electrónico"
          type="email"
          placeholder="nombre@empresa.com"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />

        <Button type="submit" variant="dark" disabled={isSubmitting} className="w-full">
          <RefreshCw size={16} className={isSubmitting ? "animate-spin" : ""} aria-hidden="true" />

          {isSubmitting ? "Enviando enlace..." : "Enviar enlace de recuperación"}
        </Button>
      </form>

      <LinkComponent
        href="/login"
        className="flex items-center justify-center gap-2 text-sm"
        text={
          <>
            <ArrowLeft size={16} />
            Volver al inicio de sesión
          </>
        }
      />
    </Card>
  );
}
