"use client";
import {
  BreadCrumb,
  IBreadCrumbItem,
} from "@/src/components/common/breadcrumb";
import Dropdown from "@/src/components/common/dropdown-menu";
import ItemsImageSection from "@/src/components/dashboard/property/items/image-section";
import ItemDocuments from "@/src/components/dashboard/property/items/item-documents";
import ItemInfo from "@/src/components/dashboard/property/items/item-info";
import ItemServiceHistory from "@/src/components/dashboard/property/items/item-service-history";
import { EllipsisVertical } from "lucide-react";
import trash from "@/public/assets/icons/trash.svg";
import pencil from "@/public/assets/icons/pencil.svg";
import ItemInfoForm from "@/src/components/dashboard/property/items/item-info-form";
import DeleteItemModal from "@/src/components/dashboard/property/items/delete-item-modal";
import { useState } from "react";
const ItemDetails = () => {
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: "/properties/dummy",
      title: "Vail Residence",
    },
    {
      href: "/properties/dummy",
      title: "Space",
    },
    {
      href: "/properties/dummy",
      title: "Floor 2",
    },
    {
      href: "/properties/dummy/spaces/dummy",
      title: "Kitchen",
    },
    {
      href: "",
      title: "Kitchen Stove Range",
    },
  ];
  return (
    <>
      <BreadCrumb items={breadcrumbs} />
      <div className="flex flex-col lg:flex-row gap-2 mt-10  items-start ">
        {/* Image Section */}
        <ItemsImageSection />
        <div className="flex flex-col gap-4  flex-1 px-1 sm:px-6">
          <div className="flex justify-between items-center">
            <h1 className="text-xl mt-2 2xl:mt-0 font-medium">
              Kitchen Stove Range
            </h1>
            <Dropdown
              trigger={<EllipsisVertical />}
              items={[
                { title: "Edit", icon: pencil },
                {
                  title: "Delete Item",
                  icon: trash,
                  onClick: () => setOpenDeleteModal(true),
                },
              ]}
              otherStyles="w-30"
            />
          </div>
          <ItemInfo />
          {/* <ItemInfoForm /> */}
          <ItemServiceHistory />
          <ItemDocuments />
        </div>
        <DeleteItemModal
          openModal={openDeleteModal}
          setOpenModal={setOpenDeleteModal}
        />
      </div>
    </>
  );
};

export default ItemDetails;
