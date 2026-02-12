import { handleMutationError } from "@/src/lib/handle-mutation-error";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { API_URLS } from "../../../api-urls";
import api from "../../api";
import { showToast } from "@/src/lib/utils";
import { AddProperyFormType } from "@/src/types/interfaces/property";

interface AddPropertyResponse {
  message: string;
  success: string;
}

export const useAddProperty = (): UseMutationResult<
  AddPropertyResponse,
  AxiosError<{ message: string }>,
  AddProperyFormType
> => {
  const query = useQueryClient();
  const addProperty = async (
    payload: AddProperyFormType,
  ): Promise<AddPropertyResponse> => {
    const response = await api.post(API_URLS.PROPERTY.ADD_PROPERTY, payload);
    return response.data;
  };
  return useMutation({
    mutationFn: addProperty,
    mutationKey: ["add-property"],
    onSuccess({ message }) {
      query.invalidateQueries({ queryKey: ["properties"] });
      showToast(message);
    },
    onError: (e) => {
      handleMutationError(e);
    },
  });
};
