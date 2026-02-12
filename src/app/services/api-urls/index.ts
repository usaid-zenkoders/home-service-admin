export const AUTH_URLS = {
  LOGIN: `/auth/admin/sign-in`,
  RESET_PASSWORD: `/auth/admin/reset-password`,
  SEND_OTP: `/auth/send-otp`,
  VERIFY_OTP: `/auth/verify-otp`,
};

export const MEDIA_URLS = {
  UPLOAD_FILE: `/storage/file`,
  UPLOAD_MULTIPLE_FILES: `/storage/files`,
};

export const PROPERTY_URLS = {
  ADD_PROPERTY: `/property`,
  GET_PROPERTIES: `/property`,
  GET_PROPERTY_DETAILS: (id: string) => `/property/${id}`,
  ADD_PROPERTY_FLOOR: (id: string) => `/property/${id}/floor`,
  CREATE_OR_GET_SPACE: (id: string) => `/property/${id}/space`,
  UPDATE_SPACE: (propertyId: string, spaceId: string) =>
    `/property/${propertyId}/space/${spaceId}`,
  GET_SUBSPACES: (propertyId: string, parentSpaceId: string) =>
    `/property/${propertyId}/space/${parentSpaceId}/sub-spaces`,
  GET_BREADCRUMBS: (propertyId: string, spaceId: string) =>
    `/property/${propertyId}/space/${spaceId}/breadcrumbs`,
  CREATE_MANY_SPACES: (id: string) => `/property/${id}/space/bulk`,
};
export const API_URLS = {
  AUTH: AUTH_URLS,
  MEDIA: MEDIA_URLS,
  PROPERTY: PROPERTY_URLS,
};
