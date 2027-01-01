"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button, Card, LinkComponent, Typography } from "@/components/atoms";
import { AlertMessage, FormStepper, Input, SimpleDropdown } from "@/components/molecules";
import {
  businessRegisterDefaultValues,
  businessRegisterSchema,
  BusinessRegisterValues,
} from "../schemas/register-schema";
import { BUSINESS_CATEGORIES } from "../constants";

const STEPS = [{ label: "Tus datos" }, { label: "Tu negocio" }];

const PERSONAL_FIELDS = ["firstName", "lastName", "email", "password"] as const;

type BusinessRegisterFormProps = {
  onSubmit: (values: BusinessRegisterValues) => Promise<void> | void;
};

export function BusinessRegisterForm({ onSubmit }: BusinessRegisterFormProps) {
  const [currentStep, setCurrentStep] = useState(1);

  const {
    setValue,
    watch,
    register,
    setError,
    clearErrors,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<BusinessRegisterValues>({
    resolver: yupResolver(businessRegisterSchema),
    defaultValues: businessRegisterDefaultValues,
    mode: "onChange",
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const selectedCategory = watch("category");

  const handleNext = async () => {
    const isValid = await trigger([...PERSONAL_FIELDS]);
    if (!isValid) return;

    if (isValid) {
      setCurrentStep(2);
    }
  };
  const handleBack = () => {
    setCurrentStep(1);
  };

  const handleFormSubmit = async (values: BusinessRegisterValues) => {
    clearErrors("root.server");
    try {
      await onSubmit(values);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error instanceof Error ? error.message : "Ocurrió un error inesperado.",
      });
    }
  };
  const handleCategoryValue = (value: string) => {
    setValue("category", value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const dropDownLabel: string =
    BUSINESS_CATEGORIES.find((category) => category.value === selectedCategory)?.label ??
    "Selecciona una categoría";
  const title: string = currentStep === 1 ? "Crea tu cuenta" : "Cuéntanos sobre tu negocio";
  const description: string =
    currentStep === 1
      ? "Comienza con tus datos personales para crear tu cuenta."
      : "Unos últimos datos para preparar tu espacio de trabajo.";

  return (
    <Card style="w-full max-w-[520px] px-5 py-7 sm:px-8 sm:py-9 hover:translate-y-0">
      <div className="space-y-7">
        <div className="space-y-2">
          <Typography as="h2" variant="title">
            {title}
          </Typography>
          <Typography as="p" variant="description">
            {description}
          </Typography>
        </div>

        <FormStepper steps={STEPS} currentStep={currentStep} />

        {errors.root?.server?.message && (
          <AlertMessage
            variant="destructive"
            title="No pudimos crear tu cuenta"
            message={errors.root.server.message}
          />
        )}

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6" noValidate>
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  id="firstName"
                  label="Nombre"
                  placeholder="Ej. Pedro"
                  autoComplete="given-name"
                  maxLength={40}
                  error={errors.firstName?.message}
                  {...register("firstName")}
                />

                <Input
                  id="lastName"
                  label="Apellido"
                  placeholder="Ej. Agames"
                  autoComplete="family-name"
                  maxLength={50}
                  error={errors.lastName?.message}
                  {...register("lastName")}
                />
              </div>

              <Input
                id="email"
                label="Correo electrónico"
                type="email"
                placeholder="nombre@correo.com"
                autoComplete="email"
                maxLength={254}
                error={errors.email?.message}
                {...register("email")}
              />

              <div className="relative">
                <Input
                  id="password"
                  label="Contraseña"
                  type="password"
                  placeholder="Crea una contraseña segura"
                  autoComplete="new-password"
                  maxLength={64}
                  error={errors.password?.message}
                  {...register("password")}
                />
                <p className="mt-2 text-xs text-[#89938F]">
                  Mínimo 8 caracteres, con mayúsculas, minúsculas, números y símbolos.
                </p>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <Input
                id="businessName"
                label="Nombre del negocio"
                placeholder="Ej. Variedades J&J"
                autoComplete="organization"
                maxLength={80}
                error={errors.businessName?.message}
                {...register("businessName")}
              />

              <div className="w-full space-y-2">
                <label htmlFor="category" className="text-sm font-medium text-[#17211F]">
                  Categoría del negocio
                </label>
                <div className="flex min-h-11 w-full items-center rounded-lg border border-gray-200 px-3">
                  <SimpleDropdown
                    label={dropDownLabel}
                    items={BUSINESS_CATEGORIES}
                    minWidth="260px"
                    onSelect={handleCategoryValue}
                    className="hover:text-gray-500"
                  />
                </div>
                {errors.category?.message && (
                  <p className="text-xs text-red-600">{errors.category.message}</p>
                )}
              </div>

              <Input
                id="phone"
                label="Celular (opcional)"
                type="tel"
                placeholder="300 000 0000"
                autoComplete="tel-national"
                maxLength={10}
                error={errors.phone?.message}
                {...register("phone")}
              />

              <p className="text-xs leading-relaxed text-[#89938F]">
                Podrás completar o actualizar los datos de tu negocio más adelante.
              </p>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            {currentStep === 2 && (
              <>
                <Button type="button" variant="light" onClick={handleBack} disabled={isSubmitting}>
                  <ArrowLeft size={16} />
                  Atrás
                </Button>
                <Button
                  type="submit"
                  variant="dark"
                  disabled={isSubmitting}
                  className="flex-1 justify-center"
                >
                  <RefreshCw
                    size={16}
                    className={isSubmitting ? "animate-spin" : ""}
                    aria-hidden="true"
                  />

                  {isSubmitting ? "Creando cuenta..." : "Crear mi cuenta"}
                  {!isSubmitting && <ArrowRight size={16} />}
                </Button>
              </>
            )}

            {currentStep === 1 && (
              <Button
                type="button"
                variant="dark"
                onClick={handleNext}
                className="w-full justify-center"
              >
                Continuar
                <ArrowRight size={16} />
              </Button>
            )}
          </div>
        </form>
      </div>
      <Typography variant="description" as="span" className="w-full text-center">
        ¿Ya tienes una cuenta? <LinkComponent href="/login" text="Inicia sesión" />
      </Typography>
    </Card>
  );
}
