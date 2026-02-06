import { handleMutationError } from "@/src/lib/handle-mutation-error";
import { IUser } from "@/src/types/interfaces/user";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { setCookie } from "cookies-next";
import { API_URLS } from "../../../api-urls";
import api from "../../api";
import { showToast } from "@/src/lib/utils";

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  token: string;
  data: IUser;
}

export const useLogin = (): UseMutationResult<
  LoginResponse,
  AxiosError<{ message: string }>,
  LoginPayload
> => {
  const login = async (payload: LoginPayload): Promise<LoginResponse> => {
    const response = await api.post(API_URLS.AUTH.LOGIN, payload);
    return response.data;
  };
  return useMutation({
    mutationFn: login,
    mutationKey: ["login"],
    onSuccess({ message, token }) {
      showToast(message);
      setCookie("accessToken", token);
    },
    onError: (e) => handleMutationError(e),
  });
};
