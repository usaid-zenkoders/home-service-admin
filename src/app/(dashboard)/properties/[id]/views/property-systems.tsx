import SystemCard from "@/src/components/dashboard/property/systems/system-card";
import { BASE_SYSTEMS_CONST } from "@/src/types/constants/property/systems";

const PropertySystems = () => {
  return (
    <div className="flex flex-col gap-6 ">
      <h1 className="font-medium text-2xl">Systems</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6 overflow-y-auto max-h-[35dvh] pr-4 sm:pr-0">
        {BASE_SYSTEMS_CONST.map(({ icon, title }, index) => (
          <SystemCard
            key={index}
            icon={icon}
            lastServiceAt="Dec 15,2024"
            serviceRecords={20}
            title={title}
          />
        ))}
      </div>
    </div>
  );
};

export default PropertySystems;
