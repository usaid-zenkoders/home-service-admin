import { handleMutationError } from "@/src/lib/handle-mutation-error";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { showToast } from "@/src/lib/utils";
import { SuccessResponse } from "@/src/types/interfaces/common";
import api from "../../../api";
import { API_URLS } from "@/src/app/services/api-urls";
import { AddSpaceFormType } from "@/src/components/dashboard/property/space/add-space-modal";

export const useCreateSingleSpace = (
  propertyId: string,
): UseMutationResult<
  SuccessResponse,
  AxiosError<{ message: string }>,
  AddSpaceFormType
> => {
  const query = useQueryClient();
  const createSpace = async (
    payload: AddSpaceFormType,
  ): Promise<SuccessResponse> => {
    const response = await api.post(
      API_URLS.PROPERTY.CREATE_OR_GET_SPACE(propertyId),
      payload,
    );
    return response.data;
  };
  return useMutation({
    mutationFn: createSpace,
    mutationKey: ["create-space"],
    onSuccess({ message }) {
      query.invalidateQueries({ queryKey: ["property-spaces", propertyId] });
      showToast(message);
    },
    onError: (e) => {
      handleMutationError(e);
    },
  });
};
