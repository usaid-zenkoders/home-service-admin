"use client";
import {
  IBreadCrumbItem,
  BreadCrumb,
} from "@/src/components/common/breadcrumb";
import Input from "@/src/components/common/form-components/input.component";
import AddSpace from "@/src/components/dashboard/property/space/add-space";
import { AddItemForm } from "@/src/components/dashboard/property/items/add-item-form";
import SpaceItem from "@/src/components/dashboard/property/space/space-item";
import { LinkButton, Button } from "@/src/components/ui/button";
import { PRE_LISTED_SPACES } from "@/src/types/constants/property/space";
import { ROUTES } from "@/src/types/constants/routes";
import { useParams } from "next/navigation";
import React from "react";

const AddItem = () => {
  const params = useParams();
  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: "/properties/dummy",
      title: "Vail Residence",
    },
    {
      href: "/properties/dummy",
      title: "Items",
    },

    {
      href: "",
      title: "Add Item",
    },
  ];
  return (
    <div className="my-6 h-[8dvh] sm:h-[15dvh] 2xl:h-[39dvh]">
      <BreadCrumb items={breadcrumbs} />

      <div className=" bg-linear-to-t from-white to-primary-80 p-4 mt-6 ">
        <div className="flex justify-between ">
          <div className="flex flex-col gap-2 w-full p-4 ">
            <h1 className="text-2xl font-medium">Add Item</h1>
            <AddItemForm />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-end   ">
        <LinkButton
          className=" font-medium bg-white text-black py-5! hover:bg-white"
          href={"/" + ROUTES.DASHBOARD.PROPERTY_DETAILS(params.id as string)}
        >
          Cancel
        </LinkButton>
        <div className="flex items-center gap-2 sm:gap-8 sm:pr-8">
          <Button className="bg-secondary-light  flex-1 text-primary font-medium  hover:bg-secondary-light/70 py-5!">
            Save & Add Space
          </Button>
          <Button className="py-5!">Save</Button>
        </div>
      </div>
    </div>
  );
};

export default AddItem;
