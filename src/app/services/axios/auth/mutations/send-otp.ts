import { handleMutationError } from "@/src/lib/handle-mutation-error";
import { OTP_REASON_ENUM, ROLE } from "@/src/types/interfaces/user";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { API_URLS } from "../../../api-urls";
import api from "../../api";
import { showToast } from "@/src/lib/utils";

export interface SendOtpPayload {
  email: string;
  reason: OTP_REASON_ENUM;
  role: ROLE;
}

export interface OtpResponse {
  message: string;
  success: string;
}

export const useSendOtp = (): UseMutationResult<
  OtpResponse,
  AxiosError<{ message: string }>,
  SendOtpPayload
> => {
  const sendOtp = async (payload: SendOtpPayload): Promise<OtpResponse> => {
    const response = await api.post(API_URLS.AUTH.SEND_OTP, payload);
    return response.data;
  };
  return useMutation({
    mutationFn: sendOtp,
    mutationKey: ["send-otp"],
    onSuccess({ message }) {
      showToast(message);
    },
    onError: (e) => handleMutationError(e),
  });
};
