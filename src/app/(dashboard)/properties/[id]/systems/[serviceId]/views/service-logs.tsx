"use client";
import {
  BreadCrumb,
  IBreadCrumbItem,
} from "@/src/components/common/breadcrumb";
import SearchBar from "@/src/components/common/search-bar";
import ServiceLogModal from "@/src/components/dashboard/property/systems/service-log-modal";
// import NoServiceLogsPlaceholder from "@/src/components/dashboard/property/systems/no-service-logs-placeholder";
import ServiceLogTable from "@/src/components/dashboard/property/systems/service-logs-table";
import { DUMMY_SERVICE_LOGS } from "@/src/types/constants/property/systems";
import { useState } from "react";

const ServiceLogs = () => {
  const [openModal, setOpenModal] = useState(false);
  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: "/properties/dummy",
      title: "Vail Residence",
    },

    {
      href: "",
      title: "HVAC",
    },
  ];

  return (
    <>
      <BreadCrumb items={breadcrumbs} />
      <h1 className="text-2xl my-10">HVAC</h1>
      {/* <div className="min-h-[88dvh] flex items-center">
        <NoServiceLogsPlaceholder />
      </div> */}
      <div className="flex flex-col gap-8">
        <SearchBar className="" search="" setSearch={() => {}} />
        <ServiceLogTable
          data={DUMMY_SERVICE_LOGS}
          setOpenModal={setOpenModal}
        />
      </div>
      <ServiceLogModal openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
};

export default ServiceLogs;
