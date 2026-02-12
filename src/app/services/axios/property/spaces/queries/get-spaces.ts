import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { IPropertySpace } from "@/src/types/interfaces/space";
import { API_URLS } from "@/src/app/services/api-urls";
import api from "../../../api";
import { IProperty } from "@/src/types/interfaces/property";

export interface GetPropertySpacesResponse {
  spaces: IPropertySpace[];
  property: IProperty;
}

export const useGetPropertySpaces = (
  propertyId: string,
  floorId?: string | null,
): UseQueryResult<
  GetPropertySpacesResponse,
  AxiosError<{ message: string }>
> => {
  const getPropertySpaces = async (): Promise<GetPropertySpacesResponse> => {
    const response = await api.get(
      API_URLS.PROPERTY.CREATE_OR_GET_SPACE(propertyId),
      { params: { floorId } },
    );
    return response.data;
  };
  return useQuery({
    queryFn: getPropertySpaces,
    queryKey: ["property-spaces", propertyId, floorId],
  });
};
