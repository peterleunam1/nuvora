"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button, Card, LinkComponent, Typography } from "@/components/atoms";
import { AlertMessage, Input } from "@/components/molecules";

import { loginSchema, type LoginFormValues } from "../schemas/login-schema";
import { PUBLIC_ROUTES } from "@/shared/constants";
import { useUrlErrors } from "../hooks";

type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => Promise<void> | void;
  handleUrlError: (value: string) => void;
};

export default function LoginForm({ onSubmit, handleUrlError }: LoginFormProps) {
  const {
    register,
    clearErrors,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });
  useUrlErrors({ handleError: handleUrlError });
  const handleLogin = async (values: LoginFormValues) => {
    clearErrors("root.server");

    try {
      const credentials = {
        ...values,
        email: values.email.trim().toLowerCase(),
      };
      await onSubmit(credentials);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message:
          error instanceof Error
            ? error.message
            : "No pudimos iniciar sesión. Inténtalo nuevamente.",
      });
    }
  };

  return (
    <Card style="w-full max-w-[460px] px-6 py-4 md:px-10 md:py-11 hover:translate-y-0">
      <div className="space-y-3">
        <Typography as="h1" variant="title" className="text-5xl leading-tight tracking-tight">
          Qué bueno verte de nuevo.
        </Typography>

        <Typography as="p" variant="description" className="leading-relaxed">
          Inicia sesión y descubre cómo va tu negocio hoy.
        </Typography>
      </div>
      {errors.root?.server && (
        <AlertMessage
          message={errors.root.server.message || "Ocurrió un error inesperado."}
          title=""
          variant="destructive"
          className="my-2"
        />
      )}
      <form onSubmit={handleSubmit(handleLogin)} className="space-y-5" noValidate>
        <Input
          id="email"
          label="Correo electrónico"
          type="email"
          placeholder="nombre@ejemplo.com"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="password" className="text-sm font-medium text-[#17211F]">
              Contraseña
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-[#0F3D3E] transition-colors duration-200 hover:text-[#47766D] hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <Input
            id="password"
            label=""
            type="password"
            placeholder="Ingresa tu contraseña"
            autoComplete="current-password"
            required
            error={errors.password?.message}
            {...register("password")}
          />
        </div>

        <Button
          type="submit"
          variant="dark"
          disabled={isSubmitting}
          className="mt-2 w-full justify-center rounded-full! py-4! transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={16} className={isSubmitting ? "animate-spin" : ""} aria-hidden="true" />
          {isSubmitting ? "Iniciando sesión..." : <>Iniciar sesión</>}
        </Button>
      </form>

      <div className="mt-7 text-center">
        <Typography as="p" variant="description" className="text-sm">
          ¿Todavía no tienes una cuenta?{" "}
          <LinkComponent href={PUBLIC_ROUTES.REGISTER_BUSINESS} text="Regístrate gratis" />
        </Typography>
      </div>
    </Card>
  );
}
