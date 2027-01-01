"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, LockKeyhole, RefreshCw } from "lucide-react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button, Card, Typography } from "@/components/atoms";
import { AlertMessage, Input } from "@/components/molecules";
import { ResetPasswordFormValues, resetPasswordSchema } from "../schemas/reset-password-schema";

type ResetPasswordFormProps = {
  onSubmit: (values: ResetPasswordFormValues) => Promise<void> | void;
};

export function ResetPasswordForm({ onSubmit }: ResetPasswordFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  const handleResetPassword = async (values: ResetPasswordFormValues) => {
    try {
      clearErrors("root.server");
      await onSubmit(values);
      setIsSubmitted(true);
    } catch (error) {
      console.error("[RESET PASSWORD FORM ERROR]", error);

      setError("root.server", {
        type: "server",
        message:
          error instanceof Error
            ? error.message
            : "No pudimos actualizar tu contraseña. Inténtalo nuevamente.",
      });
    }
  };

  if (isSubmitted) {
    return (
      <Card style="w-full max-w-[400px] px-6 py-8 md:px-10 md:py-11 hover:translate-y-0">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF1EF]">
            <CheckCircle2 size={28} className="text-[#0F3D3E]" />
          </div>

          <Typography as="h1" variant="title" className="mb-3">
            ¡Contraseña actualizada!
          </Typography>

          <Typography as="p" variant="description" className="mb-8">
            Tu contraseña se ha actualizado correctamente. Ya puedes continuar utilizando Nuvora.
          </Typography>

          <Link href="/dashboard" className="w-full">
            <Button variant="dark" className="w-full">
              Ir al dashboard
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card style="w-full max-w-[480px] px-6 py-8 md:px-10 md:py-11 hover:translate-y-0">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1EF]">
          <LockKeyhole size={24} className="text-[#0F3D3E]" />
        </div>

        <Typography as="h1" variant="title" className="mb-3">
          Crea una nueva contraseña
        </Typography>

        <Typography as="p" variant="description">
          Elige una contraseña segura para proteger el acceso a tu cuenta.
        </Typography>
      </div>

      {errors.root?.server?.message && (
        <AlertMessage variant="destructive" message={errors.root.server.message} />
      )}

      <form onSubmit={handleSubmit(handleResetPassword)} className="space-y-5" noValidate>
        <Input
          id="password"
          label="Nueva contraseña"
          type="password"
          placeholder="Ingresa tu nueva contraseña"
          autoComplete="new-password"
          required
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          id="confirmPassword"
          label="Confirmar contraseña"
          type="password"
          placeholder="Repite tu nueva contraseña"
          autoComplete="new-password"
          required
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <div className="rounded-lg bg-[#F7F9F8] p-3">
          <Typography as="p" variant="description">
            Tu contraseña debe tener:
          </Typography>

          <ul className="mt-2 space-y-1 text-xs text-[#66716D]">
            <li>• Al menos 8 caracteres.</li>
            <li>• Una letra mayúscula y una minúscula.</li>
            <li>• Al menos un número.</li>
          </ul>
        </div>

        <Button type="submit" variant="dark" disabled={isSubmitting} className="w-full">
          <RefreshCw size={16} className={isSubmitting ? "animate-spin" : ""} aria-hidden="true" />
          {isSubmitting ? "Actualizando contraseña..." : "Actualizar contraseña"}
        </Button>
      </form>
    </Card>
  );
}
