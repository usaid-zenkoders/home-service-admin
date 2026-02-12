"use client";
import {
  BreadCrumb,
  IBreadCrumbItem,
} from "@/src/components/common/breadcrumb";
import DashboardHeader from "@/src/components/common/dashboard-header";
import { CustomTabs } from "@/src/components/common/tabs";
import DeleteSpaceModal from "@/src/components/dashboard/property/space/delete-space-modal";
import RenameSpaceModal from "@/src/components/dashboard/property/space/rename-space-modal";
import {
  SPACE_DETAILS_TABS,
  SPACE_DETAILS_TABS_ENUM,
} from "@/src/types/constants/property/space";
import { EllipsisVertical, PlusIcon } from "lucide-react";

import { useState } from "react";
import ItemCard from "@/src/components/dashboard/property/items/item-card";
import { LinkButton } from "@/src/components/ui/button";
// import NoSubspacePlaceholder from "@/src/components/dashboard/property/space/no-subspace-placeholder";
import Dropdown from "@/src/components/common/dropdown-menu";
import { ROUTES } from "@/src/types/constants/routes";
import { useParams, useSearchParams } from "next/navigation";
import { useGetPropertySubSpaces } from "@/src/app/services/axios/property/spaces/queries/get-subspaces";
import NoSubspacePlaceholder from "@/src/components/dashboard/property/space/no-subspace-placeholder";
import { IPropertySpace } from "@/src/types/interfaces/space";
import toast from "react-hot-toast";
import { useGetBreadCrumbs } from "@/src/app/services/axios/property/spaces/queries/get-breadcrumbs";

export type PropertyResourceType = "space" | "sub-space";

const SpaceDetails = () => {
  const params = useParams();

  const ids = {
    propertyId: params.id as string,
    spaceId: params.spaceId as string,
  };
  const [tab, setTab] = useState<string>(SPACE_DETAILS_TABS_ENUM.ITEMS);
  const [openRenameModal, setOpenRenameModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [subSpaceDetails, setSubSpaceDetails] =
    useState<Partial<IPropertySpace | null>>(null);

  const [type, setType] = useState<PropertyResourceType>("space");

  const { data: breadCrumbs, isLoading: isBreadCrumbsLoading } =
    useGetBreadCrumbs(ids.propertyId, ids.spaceId);

  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: `/properties/${ids.propertyId}`,
      title: breadCrumbs?.propertyName ?? "",
    },
    {
      href: `/properties/${ids.spaceId}`,
      title: "Space",
    },
    {
      href: `/properties/${ids.propertyId}?tab=${breadCrumbs?.propertyFloorId}`,
      title: breadCrumbs?.propertyFloorName ?? "",
    },
    {
      href: `/properties/${ids.propertyId}/spaces/${ids.spaceId}`,
      title: breadCrumbs?.propertySpaceName ?? "",
    },
  ];

  const handleOpenRenameModal = (
    type: PropertyResourceType,
    subSpace?: Partial<IPropertySpace>,
  ) => {
    setType(type);

    if (type === "sub-space") {
      if (!subSpace) {
        toast.error("Invalid subspace details");
      } else {
        setSubSpaceDetails(subSpace);
      }
    }
    setOpenRenameModal(true);
  };

  const handleOpenDeleteModal = (
    type: PropertyResourceType,
    subSpace?: Partial<IPropertySpace>,
  ) => {
    setType(type);
    if (type === "sub-space") {
      if (!subSpace) {
        toast.error("Invalid subspace details");
      } else {
        setSubSpaceDetails(subSpace);
      }
    }
    setOpenDeleteModal(true);
  };

  const { data, isLoading, refetch } = useGetPropertySubSpaces(
    ids.propertyId,
    ids.spaceId,
    // tab === SPACE_DETAILS_TABS_ENUM.SUB_SPACE || enabled,
  );

  const handleMutationSuccess = () => {
    refetch();
  };

  return (
    <>
      <BreadCrumb items={breadcrumbs} isLoading={isBreadCrumbsLoading} />
      <div className="px-6">
        <div className="flex items-center justify-between">
          <DashboardHeader
            title={data?.spaceName ?? ""}
            className="pt-10 pb-4"
            isLoading={isLoading}
          />
          <Dropdown
            trigger={<EllipsisVertical />}
            items={[
              {
                title: "Rename Space",
                onClick: () => handleOpenRenameModal("space"),
              },
              {
                title: "Delete Space",
                onClick: () => handleOpenDeleteModal("space"),
              },
            ]}
            otherStyles="w-40"
            triggerClassName="pt-10 pb-4"
          />
        </div>
        <CustomTabs
          tabs={SPACE_DETAILS_TABS}
          setTab={setTab}
          tab={tab}
          className="font-normal h-9! data-[state=active]:bg-primary data-[state=active]:text-white bg-secondary-light py-4! text-base! "
          tabListClassName="bg-white gap-2"
        />
        {tab === SPACE_DETAILS_TABS_ENUM.ITEMS ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6">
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
        ) : tab === SPACE_DETAILS_TABS_ENUM.SUB_SPACE &&
          data?.subSpaces?.length === 0 ? (
          <NoSubspacePlaceholder />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6 gap-y-6 mt-6">
            {isLoading ? (
              <div></div>
            ) : (
              data?.subSpaces?.map(({ id, name }) => (
                <div
                  className="flex items-center justify-between w-97.5 px-4"
                  key={id}
                >
                  <h1 className="text-lg">{name}</h1>
                  <Dropdown
                    trigger={<EllipsisVertical />}
                    items={[
                      {
                        title: "Rename Sub-Space",
                        onClick: () =>
                          handleOpenRenameModal("sub-space", { id, name }),
                      },
                      {
                        title: "Delete Sub-Space",
                        onClick: () =>
                          handleOpenDeleteModal("sub-space", { id, name }),
                      },
                    ]}
                    otherStyles="w-40"
                  />
                </div>
              ))
            )}
          </div>
        )}

        {tab === SPACE_DETAILS_TABS_ENUM.ITEMS && (
          <div className="flex w-full justify-end">
            <LinkButton
              className="py-4!"
              href={`/properties/${ids.propertyId}/${ROUTES.PROPERTY.ADD_ITEM}`}
            >
              <PlusIcon />
              Add Item
            </LinkButton>
          </div>
        )}

        <RenameSpaceModal
          openModal={openRenameModal}
          setOpenModal={setOpenRenameModal}
          type={type}
          handleMutationSuccess={handleMutationSuccess}
          spaceDetails={
            type === "space"
              ? { name: data?.spaceName, id: params.spaceId as string }
              : subSpaceDetails
          }
        />
        <DeleteSpaceModal
          openModal={openDeleteModal}
          setOpenModal={setOpenDeleteModal}
          type={type}
          handleMutationSuccess={handleMutationSuccess}
          spaceId={
            type === "space"
              ? (params.spaceId as string)
              : (subSpaceDetails?.id as string)
          }
        />
      </div>
    </>
  );
};

export default SpaceDetails;
