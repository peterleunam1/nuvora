export const PUBLIC_ROUTES = {
  LOGIN: "/login",
  REGISTER_BUSINESS: "/register/business",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  CALLBACK: "/callback",
  VERIFY_EMAIL: "/verify-email",
} as const;

export const PRIVATE_ROUTES = {
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
} as const;

export const PROTECTED_ROUTES = Object.values(PRIVATE_ROUTES);

export const GUEST_ONLY_ROUTES = Object.entries(PUBLIC_ROUTES)
  .filter(([key]) => key !== "RESET_PASSWORD")
  .map(([, route]) => route);
