export const AUTH_ROUTE = {
  LOGIN: "login",
  FORGOT_PASSWORD: "forgot-password",
  OTP_VERIFICATION: "otp-verification",
  SET_PASSWORD: "set-password",
};
export const DASHBOARD_ROUTE = {
  PROPERTIES: "properties",
  PROPERTY_DETAILS: (id: string) => `properties/${id}`,
  SPACE_DETAILS: (id: string) => `spaces/${id}`,
  CREATE_SPACE: `/properties/spaces/create`,
  CLIENTS: "clients",
  SERVICE_PROVIDERS: "service-providers",
  SYSTEM_SETTINGS: "system-settings",
};

export const PROPERTY_ROUTE = {
  PROPERTIES: "properties",
  PROPERTY_DETAILS: (id: string) => `properties/${id}`,
  SPACE_DETAILS: (id: string) => `spaces/${id}`,
  CREATE_SPACE: (propertyId: string) =>
    `/properties/${propertyId}/spaces/create`,
  ITEM_DETAILS: (propertyId: string, id: string) =>
    `/properties/${propertyId}/items/${id}`,
  ADD_ITEM: `items/add`,
  SERVICE_LOGS: (propertyId: string, id: string) =>
    `/properties/${propertyId}/systems/${id}`,
};

export const ROUTES = {
  AUTH: AUTH_ROUTE,
  DASHBOARD: DASHBOARD_ROUTE,
  PROPERTY: PROPERTY_ROUTE,
};
