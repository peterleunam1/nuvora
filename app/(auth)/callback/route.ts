import { authServerService } from "@/features/auth/services/auth-server.service";
import { PRIVATE_ROUTES, PUBLIC_ROUTES } from "@/shared/constants";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { RESET_PASSWORD, LOGIN, FORGOT_PASSWORD } = PUBLIC_ROUTES;
  const { DASHBOARD } = PRIVATE_ROUTES;
  const url = new URL(request.url);

  const code = url.searchParams.get("code");
  const flow = url.searchParams.get("flow");
  const error = url.searchParams.get("error");
  const errorCode = url.searchParams.get("error_code");

  const isPasswordRecovery = flow === "recovery";

  const successPath = isPasswordRecovery ? RESET_PASSWORD : DASHBOARD;

  const errorPath = isPasswordRecovery ? FORGOT_PASSWORD : LOGIN;

  if (error || errorCode) {
    const redirectUrl = new URL(errorPath, url.origin);

    redirectUrl.searchParams.set("error", errorCode || error || "authentication_failed");

    return NextResponse.redirect(redirectUrl);
  }

  if (!code) {
    const redirectUrl = new URL(errorPath, url.origin);

    redirectUrl.searchParams.set("error", "missing_code");

    return NextResponse.redirect(redirectUrl);
  }

  try {
    await authServerService.exchangeCodeForSession(code);

    return NextResponse.redirect(new URL(successPath, url.origin));
  } catch (error) {
    console.error("[AUTH CALLBACK] Authentication failed:", error);

    const redirectUrl = new URL(errorPath, url.origin);

    redirectUrl.searchParams.set(
      "error",
      isPasswordRecovery ? "recovery_failed" : "verification_failed",
    );

    return NextResponse.redirect(redirectUrl);
  }
}
