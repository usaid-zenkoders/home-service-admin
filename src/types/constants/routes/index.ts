export const AUTH_ROUTE = {
  LOGIN: "login",
  FORGOT_PASSWORD: "forgot-password",
  OTP_VERIFICATION: "otp-verification",
  SET_PASSWORD: "set-password",
};
export const DASHBOARD_ROUTE = {
  PROPERTIES: "properties",
  PROPERTY_DETAILS: (id: string) => `properties/${id}`,

  CLIENTS: "clients",
  SERVICE_PROVIDERS: "service-providers",
  SYSTEM_SETTINGS: "system-settings",
};

export const ROUTES = {
  AUTH: AUTH_ROUTE,
  DASHBOARD: DASHBOARD_ROUTE,
};
