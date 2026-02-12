"use client";

import { useGetProperties } from "@/src/app/services/axios/property/queries/get-properties";
import DashboardHeader from "@/src/components/common/dashboard-header";
import SearchBar from "@/src/components/common/search-bar";
import AddProperyModal from "@/src/components/dashboard/property/add-property-modal";
import NoPropertyPlaceholder from "@/src/components/dashboard/property/no-property-placeholder";
import PropertyCard from "@/src/components/dashboard/property/property-card";
import { Button } from "@/src/components/ui/button";
import { Skeleton } from "@/src/components/ui/skeleton";
import { useDebounce } from "@/src/hooks/useDebounce";
import { PlusIcon } from "lucide-react";
import { useState } from "react";

const PropertyListings = () => {
  const [search, setSearch] = useState<string>("");
  const [openModal, setOpenModal] = useState<boolean>(false);
  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading } = useGetProperties({
    search: debouncedSearch,
    skip: 0,
    take: 10,
  });

  const skeletonCount = 8;

  const properties = data?.data || [];

  return (
    <div className="px-6">
      <div className="flex justify-between items-center">
        <DashboardHeader title="Properties Management" />
        <Button className="py-5! mt-4" onClick={() => setOpenModal(true)}>
          <PlusIcon />
          Add Property
        </Button>
      </div>
      {properties.length === 0 && !debouncedSearch && !isLoading && (
        <NoPropertyPlaceholder
          isSearch={false}
          onAddProperty={() => setOpenModal(true)}
        />
      )}

      <div className="flex flex-col gap-6 mt-10">
        <SearchBar search={search} setSearch={setSearch} className="" />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6 gap-y-6">
            {Array.from({ length: skeletonCount }).map((_, i) => (
              <Skeleton
                key={i}
                className="animate-pulse bg-gray-100 rounded-lg h-40 w-full"
              />
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6 gap-y-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <NoPropertyPlaceholder
            isSearch={!!debouncedSearch}
            onAddProperty={() => setOpenModal(true)}
          />
        )}
      </div>
      <AddProperyModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        isEdit={false}
      />
    </div>
  );
};

export default PropertyListings;
