import SearchBar from "@/src/components/common/search-bar";
import ItemCard from "@/src/components/dashboard/property/items/item-card";
import { LinkButton } from "@/src/components/ui/button";
import { ROUTES } from "@/src/types/constants/routes";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import filterIcon from "@/public/assets/icons/filter-icon.svg";
import { useState } from "react";
import FilterItemsModal from "@/src/components/dashboard/property/items/filter-items-modal";
const PropertyItems = () => {
  const [openFilterMoal, setOpenFilterModal] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex flex-col  ">
      <div className="flex justify-between items-center">
        <div className="flex justify-between">
          <h1 className="font-medium text-2xl">Items</h1>
        </div>
        <div className="flex gap-4 items-center px-2 sm:px-0">
          <SearchBar
            search=""
            className="flex-1 w-40 sm:w-full"
            setSearch={() => {}}
          />
          <div className="relative">
            <Image
              src={filterIcon}
              alt="Filter Icon"
              className="cursor-pointer "
              onClick={() => setOpenFilterModal(true)}
            />
            <div className="absolute bg-[#F14D4D] w-3 h-3 aspect-square rounded-full bottom-8 left-8"></div>
          </div>
          <LinkButton
            className="py-3!"
            href={`${pathname + "/" + ROUTES.PROPERTY.ADD_ITEM}`}
          >
            <PlusIcon />
            Add Item
          </LinkButton>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 overflow-y-auto max-h-[32dvh]">
        {Array.from({ length: 10 }).map((_, index) => (
          <ItemCard
            key={index}
            floor="Floor2"
            space="Kitchen"
            title="Kitchen Stove Range"
            image=""
          />
        ))}
      </div>
      <FilterItemsModal
        openModal={openFilterMoal}
        setOpenModal={setOpenFilterModal}
      />
    </div>
  );
};

export default PropertyItems;
