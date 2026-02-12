import { IPropertyFloor } from "@/src/types/interfaces/property";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import api from "../../api";
import { API_URLS } from "../../../api-urls";

export const useGetPropertyFloors = (
  id: string,
): UseQueryResult<IPropertyFloor[], AxiosError<{ message: string }>> => {
  const getPropertyFloors = async (): Promise<IPropertyFloor[]> => {
    // USING ADD PROPERTY FLOOR ROUTE AS END POINT IS SAME BUT METHODS ARE DIFFERENT

    const response = await api.get(API_URLS.PROPERTY.ADD_PROPERTY_FLOOR(id));
    return response.data;
  };
  return useQuery({
    queryFn: getPropertyFloors,
    queryKey: ["property-floors", id],
  });
};
