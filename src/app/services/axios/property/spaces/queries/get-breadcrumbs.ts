import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { API_URLS } from "@/src/app/services/api-urls";
import api from "../../../api";
import { BreadCrumbsData } from "@/src/types/interfaces/common";

export const useGetBreadCrumbs = (
  propertyId: string,
  spaceId: string,
): UseQueryResult<BreadCrumbsData, AxiosError<{ message: string }>> => {
  const getPropertySpaces = async (): Promise<BreadCrumbsData> => {
    const response = await api.get(
      API_URLS.PROPERTY.GET_BREADCRUMBS(propertyId, spaceId),
    );
    return response.data;
  };
  return useQuery({
    queryFn: getPropertySpaces,
    queryKey: ["property-breadcrumbs", propertyId, spaceId],
  });
};
