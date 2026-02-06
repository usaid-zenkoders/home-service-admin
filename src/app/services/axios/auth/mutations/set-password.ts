import { handleMutationError } from "@/src/lib/handle-mutation-error";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { API_URLS } from "../../../api-urls";
import api from "../../api";
import { showToast } from "@/src/lib/utils";

interface ResetPasswordPayload {
  email: string;
  newPassword: string;
  code: number;
}

interface ResetPasswordResponse {
  message: string;
  success: boolean;
}

export const useSetPassword = (): UseMutationResult<
  ResetPasswordResponse,
  AxiosError<{ message: string }>,
  ResetPasswordPayload
> => {
  const resetPassword = async (
    payload: ResetPasswordPayload,
  ): Promise<ResetPasswordResponse> => {
    const response = await api.post(API_URLS.AUTH.RESET_PASSWORD, payload);
    return response.data;
  };
  return useMutation({
    mutationFn: resetPassword,
    mutationKey: ["reset-password"],
    onSuccess({ message }) {
      showToast(`${message}. Please login with your new password.`);
    },
    onError: (e) => handleMutationError(e),
  });
};
