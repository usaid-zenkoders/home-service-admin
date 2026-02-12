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

interface DeletePropertyResponse {
  message: string;
  success: string;
}

export const useDeleteProperty = (
  id: string,
): UseMutationResult<
  DeletePropertyResponse,
  AxiosError<{ message: string }>
> => {
  const query = useQueryClient();
  const deleteProperty = async (): Promise<DeletePropertyResponse> => {
    // USING DETAILS ROUTE AS END POINT IS SAME BUT METHODS ARE DIFFERENT

    const response = await api.delete(
      API_URLS.PROPERTY.GET_PROPERTY_DETAILS(id),
    );
    return response.data;
  };
  return useMutation({
    mutationFn: deleteProperty,
    mutationKey: ["delete-property"],
    onSuccess({ message }) {
      query.invalidateQueries({ queryKey: ["properties"] });
      showToast(message);
    },
    onError: (e) => {
      handleMutationError(e);
    },
  });
};
