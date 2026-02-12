import Image from "next/image";
import calendar from "@/public/assets/icons/calendar.svg";
import avatar from "@/public/assets/icons/dummy-avatar.svg";
import ServiceCompanyIcon from "@/src/assets/svgs/sidebar-icons/service-company";
const ItemServiceHistory = () => {
  return (
    <div className="flex flex-col gap-4 border rounded-md p-4  max-h-[37dvh] overflow-y-auto">
      {/* <h1 className="text-2xl font-medium">Service History</h1> */}
      {/* <NoServiceRecordPlaceholder /> */}
      <h1 className="font-medium text-xl ">Service History</h1>
      {Array.from({ length: 6 }).map((_, index) => (
        <ServiceCard key={index} />
      ))}
    </div>
  );
};

export default ItemServiceHistory;

const ServiceCard = () => {
  return (
    <div className="flex flex-col border rounded-md p-4 gap-4 ">
      <p className="text-sm sm:text-base">
        A built-in shower unit that generates steam, providing a spa-like
        experience with controlled temperature, humidity, and relaxation
        benefits
      </p>
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <Image src={calendar} alt="Calendar Icon" />
          <p className="text-foreground-extra-light text-sm">Jan 15,2025</p>
        </div>
        <div className="flex gap-2 items-center">
          <Image
            src={avatar}
            alt="Calendar Icon"
            className="w-5 h-5 aspect-square rounded-full"
          />
          <p className="text-foreground-extra-light text-sm">Usaid Asif (Me)</p>
        </div>
      </div>
    </div>
  );
};

const NoServiceRecordPlaceholder = () => (
  <div className="w-full flex items-center justify-center">
    <div className="w-full bg-secondary-light flex flex-col py-10 gap-2 items-center justify-center rounded-xl">
      <ServiceCompanyIcon active={true} size={50} />

      <h1 className="text-lg font-medium">No Service Record Added</h1>
    </div>
  </div>
);
