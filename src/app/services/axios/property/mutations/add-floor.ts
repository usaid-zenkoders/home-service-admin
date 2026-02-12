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
import { AddFloorType } from "@/src/components/dashboard/property/add-floor-modal";

interface Response {
  message: string;
  success: string;
}

export const useAddPropertyFloor = (
  propertyId: string,
): UseMutationResult<
  Response,
  AxiosError<{ message: string }>,
  AddFloorType
> => {
  const query = useQueryClient();
  const addPropertyFloor = async (payload: AddFloorType): Promise<Response> => {
    const response = await api.post(
      API_URLS.PROPERTY.ADD_PROPERTY_FLOOR(propertyId),
      payload,
    );
    return response.data;
  };
  return useMutation({
    mutationFn: addPropertyFloor,
    mutationKey: ["add-property-floor"],
    onSuccess({ message }) {
      query.invalidateQueries({ queryKey: ["property-floors", propertyId] });
      showToast(message);
    },
    onError: (e) => {
      handleMutationError(e);
    },
  });
};
