"use client";
import {
  BreadCrumb,
  IBreadCrumbItem,
} from "@/src/components/common/breadcrumb";
import { CustomTabs } from "@/src/components/common/tabs";
import PropertyHeader from "@/src/components/dashboard/property/property-header";
import DraggableCard from "@/src/components/dashboard/property/space/draggable.card";
import NoSpacePlaceholder from "@/src/components/dashboard/property/space/no-space-placeholder";
import {
  PROPERTY_TABS,
  PROPERTY_TABS_ENUM,
} from "@/src/types/constants/property";
import React, { useMemo, useState } from "react";

const PropertyDetails = () => {
  const [tab, setTab] = useState<string>(PROPERTY_TABS_ENUM.SPACE);
  // const breadcrumbs=useMemo(()=>{

  // },[])

  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: "",
      title: "Vail Residence",
    },
  ];

  return (
    <div className="mt-10">
      <BreadCrumb items={breadcrumbs} />
      <PropertyHeader />
      <div className="mt-5">
        <CustomTabs
          tabs={PROPERTY_TABS}
          className="font-normal h-8! "
          setTab={setTab}
          tab={tab}
        />
      </div>
      <div className="flex flex-col gap-4 mt-4 justify-center">
        <h1 className="text-2xl font-medium capitalize">{tab}</h1>
        <NoSpacePlaceholder />
        {/* <DraggableCard /> */}
      </div>
    </div>
  );
};

export default PropertyDetails;
