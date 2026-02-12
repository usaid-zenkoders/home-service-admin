import { handleMutationError } from "@/src/lib/handle-mutation-error";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { SuccessResponse } from "@/src/types/interfaces/common";
import api from "../../../api";
import { API_URLS } from "@/src/app/services/api-urls";
import { PropertyResourceType } from "@/src/app/(dashboard)/properties/[id]/spaces/[spaceId]/views/space-details";
import { showToast } from "@/src/lib/utils";

export interface UpdateSpaceType {
  name: string;
}
export const useUpdateSpace = (
  type: PropertyResourceType,
): UseMutationResult<
  SuccessResponse,
  AxiosError<{ message: string }>,
  { propertyId: string; spaceId: string; payload: UpdateSpaceType }
> => {
  const query = useQueryClient();

  const updateSpace = async ({
    propertyId,
    spaceId,
    payload,
  }: {
    propertyId: string;
    spaceId: string;
    payload: UpdateSpaceType;
  }): Promise<SuccessResponse> => {
    const response = await api.patch(
      API_URLS.PROPERTY.UPDATE_SPACE(propertyId, spaceId),
      payload,
    );
    return response.data;
  };

  return useMutation({
    mutationFn: updateSpace,
    onSuccess({ message }, variables) {
      const { propertyId, spaceId } = variables;
      showToast(message);
      if (type == "sub-space") {
        query.invalidateQueries({
          queryKey: ["property-sub-spaces", propertyId, spaceId],
        });
      } else {
        query.invalidateQueries({
          queryKey: ["property-spaces", propertyId],
        });
      }
    },
    onError: (e) => handleMutationError(e),
  });
};
