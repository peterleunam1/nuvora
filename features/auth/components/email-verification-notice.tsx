"use client";

import { useState } from "react";
import { Mail, MailCheck, RefreshCw } from "lucide-react";
import { Button, Card, LinkComponent, Typography } from "@/components/atoms";
import { AlertMessage } from "@/components/molecules";
import { VERIFICATION_STEPS } from "../constants";
import { PUBLIC_ROUTES } from "@/shared/constants/router-storage";

type EmailVerificationNoticeProps = {
  email: string;
  onResend: () => Promise<void>;
};

type ResendStatus = "idle" | "success" | "error";
export function EmailVerificationNotice({ email, onResend }: EmailVerificationNoticeProps) {
  const [isResending, setIsResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<ResendStatus>("idle");

  const handleResend = async (): Promise<void> => {
    if (isResending) return;
    setIsResending(true);
    setResendStatus("idle");
    try {
      await onResend();
      setResendStatus("success");
    } catch {
      setResendStatus("error");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <Card style="w-full max-w-[480px] px-5 py-8 sm:px-8 sm:py-10 hover:translate-y-0">
      <div className="flex flex-col items-center gap-6">
        <header className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-[#EAF1EF]">
            <MailCheck size={38} strokeWidth={1.5} className="text-[#0F3D3E]" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <Typography as="h1" variant="title">
              ¡Revisa tu correo electrónico!
            </Typography>

            <Typography as="p" variant="description">
              Estamos a un paso de tener tu cuenta de Nuvora lista. Confirma tu dirección de correo
              para continuar.
            </Typography>
          </div>
        </header>

        {resendStatus !== "idle" && (
          <div className="w-full" role="status" aria-live="polite">
            <AlertMessage
              variant={resendStatus === "success" ? "success" : "destructive"}
              message={
                resendStatus === "success"
                  ? "Hemos solicitado un nuevo correo de confirmación. Revisa tu bandeja de entrada."
                  : "No pudimos reenviar el correo. Inténtalo nuevamente en unos momentos."
              }
            />
          </div>
        )}
        <section className="w-full rounded-xl border border-[#E5EAE7] bg-[#F8FAF9] p-4">
          <p className="text-xs font-medium tracking-wide text-[#89938F]">ENVIAMOS UN CORREO A</p>

          <div className="flex items-center gap-2">
            <Mail size={17} className="shrink-0 text-[#0F3D3E]" aria-hidden="true" />

            <p className="text-sm font-semibold break-all text-[#17211F]">{email}</p>
          </div>
        </section>

        <section className="w-full space-y-4">
          <Typography as="h2" variant="description">
            ¿Qué debes hacer?
          </Typography>

          <ol className="space-y-4">
            {VERIFICATION_STEPS.map((step, index) => (
              <li key={step.label} className="flex items-start gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#EAF1EF] text-xs font-semibold text-[#0F3D3E]">
                  {index + 1}
                </span>

                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#17211F]">{step.label}</p>

                  <p className="text-sm leading-relaxed text-[#89938F]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <AlertMessage message="Si no encuentras el mensaje, revisa la carpeta de spam o correo no deseado." />

        <Button
          type="button"
          variant="dark"
          className="w-full justify-center"
          onClick={handleResend}
          disabled={isResending}
        >
          <RefreshCw size={16} className={isResending ? "animate-spin" : ""} aria-hidden="true" />
          {isResending ? "Enviando correo..." : "Reenviar correo de confirmación"}
        </Button>
        <Typography variant="description" as="span" className="w-full text-center">
          ¿Ya confirmaste tu correo?{" "}
          <LinkComponent href={PUBLIC_ROUTES.LOGIN} text="Inicia sesión" />
        </Typography>
      </div>
    </Card>
  );
}
