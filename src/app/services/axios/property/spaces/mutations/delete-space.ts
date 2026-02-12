import { handleMutationError } from "@/src/lib/handle-mutation-error";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

import { showToast } from "@/src/lib/utils";
import { SuccessResponse } from "@/src/types/interfaces/common";
import { API_URLS } from "@/src/app/services/api-urls";
import api from "../../../api";
import { PropertyResourceType } from "@/src/app/(dashboard)/properties/[id]/spaces/[spaceId]/views/space-details";

export const useDeleteSpace = (
  type: PropertyResourceType,
): UseMutationResult<
  SuccessResponse,
  AxiosError<{ message: string }>,
  { propertyId: string; spaceId: string }
> => {
  const query = useQueryClient();
  const deleteSpace = async ({
    propertyId,
    spaceId,
  }: {
    propertyId: string;
    spaceId: string;
  }): Promise<SuccessResponse> => {
    // USING UPDATE ROUTE AS END POINT IS SAME BUT METHODS ARE DIFFERENT
    const response = await api.delete(
      API_URLS.PROPERTY.UPDATE_SPACE(propertyId, spaceId),
    );
    return response.data;
  };
  return useMutation({
    mutationFn: deleteSpace,
    mutationKey: ["delete-space"],
    onSuccess({ message }, { propertyId, spaceId }) {
      if (type === "space") {
        query.invalidateQueries({
          queryKey: ["property-spaces", propertyId, spaceId],
        });
      }
      showToast(message);
    },
    onError: (e) => {
      handleMutationError(e);
    },
  });
};
