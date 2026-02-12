import { IProperty } from "@/src/types/interfaces/property";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import api from "../../api";
import { API_URLS } from "../../../api-urls";

export const useGetPropertyDetails = (
  id: string,
  enabled: boolean = true,
): UseQueryResult<IProperty, AxiosError<{ message: string }>> => {
  const getPropertyDetails = async (): Promise<IProperty> => {
    const response = await api.get(API_URLS.PROPERTY.GET_PROPERTY_DETAILS(id));
    return response.data;
  };
  return useQuery({
    queryFn: getPropertyDetails,
    queryKey: ["property-details", id],
    enabled,
  });
};
