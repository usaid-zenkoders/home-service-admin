"use client";
import {
  BreadCrumb,
  IBreadCrumbItem,
} from "@/src/components/common/breadcrumb";
import { CustomTabs } from "@/src/components/common/tabs";
import DeletePropertyModal from "@/src/components/dashboard/property/delete-property-modal";
import PropertyHeader from "@/src/components/dashboard/property/property-header";

import {
  PROPERTY_TABS,
  PROPERTY_TABS_ENUM,
} from "@/src/types/constants/property";
import React, { useMemo, useState } from "react";
import PropertySpaces from "./property-spaces";
import PropertyItems from "./property-items";
import PropertySystems from "./property-systems";
import PropertyAccess from "./property-access";
import AssignPropertyModal from "@/src/components/dashboard/property/clients/assign-property-modal";
import AssignedClientsModal from "@/src/components/dashboard/property/clients/assigned-clients-modal";
import RemoveAccessModal from "@/src/components/dashboard/property/access/remove-access-modal";
import { useGetPropertyDetails } from "@/src/app/services/axios/property/queries/get-property-details";
import { useParams } from "next/navigation";
import { IProperty } from "@/src/types/interfaces/property";

const PropertyDetails = () => {
  const params = useParams();
  const [tab, setTab] = useState<string>(PROPERTY_TABS_ENUM.SPACE);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openAssignModal, setOpenAssignModal] = useState<boolean>(false);
  // const breadcrumbs=useMemo(()=>{
  // const [openRemoveModal, setOpenRemoveModal] = useState<boolean>(false);

  // },[])

  const { data, isLoading } = useGetPropertyDetails(params.id as string);

  const onDelete = () => {
    setOpenModal(true);
  };

  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: "",
      title: data?.name ?? "",
    },
  ];

  return (
    <div className="pr-6 sm:pr-0">
      <BreadCrumb items={breadcrumbs} isLoading={isLoading} />
      <PropertyHeader
        onDelete={onDelete}
        setOpenAssignModal={setOpenAssignModal}
        isLoading={isLoading}
        property={data as IProperty}
      />
      <div className="mt-5">
        <CustomTabs
          tabs={PROPERTY_TABS}
          className="font-normal h-8! "
          setTab={setTab}
          tab={tab}
        />
      </div>
      <div className="flex flex-col gap-4 mt-6 justify-center">
        {tab === PROPERTY_TABS_ENUM.SPACE ? (
          <PropertySpaces />
        ) : tab === PROPERTY_TABS_ENUM.ITEMS ? (
          <PropertyItems />
        ) : tab === PROPERTY_TABS_ENUM.SYSTEMS ? (
          <PropertySystems />
        ) : (
          <PropertyAccess />
        )}
      </div>
      <DeletePropertyModal openModal={openModal} setOpenModal={setOpenModal} />
      <AssignPropertyModal
        openModal={openAssignModal}
        setOpenModal={setOpenAssignModal}
      />
      {/* <RemoveAccessModal
        openModal={openRemoveModal}
        setOpenModal={setOpenRemoveModal}
      /> */}
      {/* <AssignedClientsModal
        openModal={openAssignModal}
        setOpenModal={setOpenAssignModal}
        setOpenRemoveAccessModal={setOpenRemoveModal}
      /> */}
    </div>
  );
};

export default PropertyDetails;
