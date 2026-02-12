import {
  PaginationMeta,
  PaginationParams,
} from "@/src/types/interfaces/common";
import { IProperty } from "@/src/types/interfaces/property";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import api from "../../api";
import { API_URLS } from "../../../api-urls";

interface PropertiesListingResponse {
  data: IProperty[];
  meta: PaginationMeta;
}

export const useGetProperties = (
  params: PaginationParams,
): UseQueryResult<
  PropertiesListingResponse,
  AxiosError<{ message: string }>
> => {
  const getProperties = async (): Promise<PropertiesListingResponse> => {
    const response = await api.get(API_URLS.PROPERTY.GET_PROPERTIES, {
      params,
    });
    return response.data;
  };
  return useQuery({
    queryFn: getProperties,
    queryKey: ["properties", params.search, params.skip, params.take],
  });
};
