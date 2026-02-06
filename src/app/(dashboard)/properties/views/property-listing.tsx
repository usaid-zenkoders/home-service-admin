"use client";
import DashboardHeader from "@/src/components/common/dashboard-header";
import SearchBar from "@/src/components/common/search-bar";
import AddProperyModal from "@/src/components/dashboard/property/add-property-modal";
import NoPropertyPlaceholder from "@/src/components/dashboard/property/no-propery-placeholder";
import PropertyCard from "@/src/components/dashboard/property/property-card";
import { Button } from "@/src/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useState } from "react";

const PropertyListings = () => {
  const [search, setSearch] = useState<string>("");
  const [openModal, setOpenModal] = useState<boolean>(false);

  return (
    <div className="px-6">
      <div className="flex justify-between items-center">
        <DashboardHeader title="Properties Management" />
        <Button className="py-5! mt-4" onClick={() => setOpenModal(true)}>
          <PlusIcon />
          Add Property
        </Button>
      </div>
      <div className="flex flex-col gap-6 mt-10 ">
        <SearchBar search={search} setSearch={setSearch} className="" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6 gap-y-6 ">
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
          <PropertyCard />
        </div>
      </div>
      {/* <NoPropertyPlaceholder />; */}
      <AddProperyModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default PropertyListings;
