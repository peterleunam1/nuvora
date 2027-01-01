"use client";

import { useEffect } from "react";
interface UseUrlErrorsProps {
  handleError?: (value: string) => void;
}

export default function useUrlErrors({ handleError }: UseUrlErrorsProps) {
  useEffect(() => {
    try {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));

      const searchParams = new URLSearchParams(window.location.search);

      const errorCode = hashParams.get("error_code") || searchParams.get("error");

      if (!errorCode) return;

      const errorMessages: Record<string, string> = {
        otp_expired:
          "El enlace de recuperación ha expirado o ya fue utilizado. Solicita uno nuevo.",
        access_denied: "No pudimos validar el enlace de recuperación. Solicita uno nuevo.",
        missing_code: "No encontramos el código de recuperación. Solicita un nuevo enlace.",
        recovery_failed: "No pudimos validar tu solicitud de recuperación. Inténtalo nuevamente.",
      };

      window.history.replaceState(null, "", window.location.pathname);
      if (handleError) {
        handleError(
          errorMessages[errorCode] ||
            "No pudimos procesar el enlace de recuperación. Solicita uno nuevo.",
        );
      }
    } catch (error) {
      console.error("[URL ERROR]", error);
    }
  }, [handleError]);
}
