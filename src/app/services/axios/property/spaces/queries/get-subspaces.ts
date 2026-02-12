import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { IPropertySpace } from "@/src/types/interfaces/space";
import { API_URLS } from "@/src/app/services/api-urls";
import api from "../../../api";

export interface GetPropertySubSpacesResponse {
  subSpaces: IPropertySpace[];
  spaceName: string;
}
export const useGetPropertySubSpaces = (
  propertyId: string,
  spaceId: string,
  //   enabled: boolean,
): UseQueryResult<
  GetPropertySubSpacesResponse,
  AxiosError<{ message: string }>
> => {
  const getPropertySubSpaces =
    async (): Promise<GetPropertySubSpacesResponse> => {
      const response = await api.get(
        API_URLS.PROPERTY.GET_SUBSPACES(propertyId, spaceId),
      );
      return response.data;
    };
  return useQuery({
    queryFn: getPropertySubSpaces,
    queryKey: ["property-sub-spaces", propertyId, spaceId],
    // enabled,
  });
};
