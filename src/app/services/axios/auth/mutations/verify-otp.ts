import { handleMutationError } from "@/src/lib/handle-mutation-error";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { API_URLS } from "../../../api-urls";
import api from "../../api";
import { showToast } from "@/src/lib/utils";
import { OtpResponse, SendOtpPayload } from "./send-otp";

interface VerifyOtpPayload extends SendOtpPayload {
  code: number;
}

export const useVerifyOtp = (): UseMutationResult<
  OtpResponse,
  AxiosError<{ message: string }>,
  VerifyOtpPayload
> => {
  const verifyOtp = async (payload: VerifyOtpPayload): Promise<OtpResponse> => {
    const response = await api.patch(API_URLS.AUTH.VERIFY_OTP, payload);
    return response.data;
  };
  return useMutation({
    mutationFn: verifyOtp,
    mutationKey: ["verify-otp"],
    onSuccess({ message }) {
      showToast(message);
    },
    onError: (e) => handleMutationError(e),
  });
};
