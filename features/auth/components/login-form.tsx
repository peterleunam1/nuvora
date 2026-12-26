"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button, Card, Typography } from "@/components/atoms";
import { Input } from "@/components/molecules";

import { loginSchema, type LoginFormValues } from "../schemas/login-schema";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (values: LoginFormValues) => {
    // TODO: Integrar autenticación con Supabase Auth.
    // Normalizar el correo antes de enviarlo.
    const credentials = {
      ...values,
      email: values.email.trim().toLowerCase(),
    };

    console.warn("Login credentials:", credentials);
  };

  return (
    <Card style="w-full max-w-[400px] px-6 py-4 md:px-10 md:py-11 hover:translate-y-0">
      {/* Header */}
      <div className="mb-8 space-y-3">
        <Typography as="h1" variant="title" className="text-5xl leading-tight tracking-tight">
          Qué bueno verte de nuevo.
        </Typography>

        <Typography as="p" variant="description" className="leading-relaxed">
          Inicia sesión y descubre cómo va tu negocio hoy.
        </Typography>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Email */}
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

        {/* Password */}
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

        {/* Submit */}
        <Button
          type="submit"
          variant="dark"
          disabled={isSubmitting}
          className="mt-2 w-full justify-center !rounded-full !py-4 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            "Iniciando sesión..."
          ) : (
            <>
              Iniciar sesión
              <ArrowRight size={16} />
            </>
          )}
        </Button>
      </form>

      {/* Register */}
      <div className="mt-7 text-center">
        <Typography as="p" variant="description" className="text-sm">
          ¿Todavía no tienes una cuenta?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#0F3D3E] transition-colors duration-200 hover:text-[#47766D] hover:underline"
          >
            Regístrate gratis
          </Link>
        </Typography>
      </div>
    </Card>
  );
}
