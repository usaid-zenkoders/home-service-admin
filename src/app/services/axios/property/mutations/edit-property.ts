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

export const useEditProperty = (
  propertyId: string,
): UseMutationResult<
  AddPropertyResponse,
  AxiosError<{ message: string }>,
  AddProperyFormType
> => {
  const query = useQueryClient();
  const editProperty = async (
    payload: AddProperyFormType,
  ): Promise<AddPropertyResponse> => {
    const response = await api.patch(
      API_URLS.PROPERTY.GET_PROPERTY_DETAILS(propertyId),
      payload,
    );
    return response.data;
  };
  return useMutation({
    mutationFn: editProperty,
    mutationKey: ["edit-property"],
    onSuccess({ message }) {
      query.invalidateQueries({ queryKey: ["property-details", propertyId] });
      query.invalidateQueries({ queryKey: ["property-floors", propertyId] });
      showToast(message);
    },
    onError: (e) => {
      handleMutationError(e);
    },
  });
};
