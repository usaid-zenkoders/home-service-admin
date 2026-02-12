import { useMemo } from "react";
import { useGetPropertyFloors } from "@/src/app/services/axios/property/queries/get-property-floors";

export const useFloorOptions = (propertyId: string) => {
  const { data, isLoading } = useGetPropertyFloors(propertyId);

  const floorOptions = useMemo(
    () =>
      data?.map(({ id, name }) => ({
        label: name,
        value: id,
      })) || [],
    [data],
  );

  return {
    floorOptions,
    isLoading,
    floors: data,
  };
};
