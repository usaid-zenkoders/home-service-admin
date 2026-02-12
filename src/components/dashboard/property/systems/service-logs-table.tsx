"use client";
import RenderAvatars from "@/src/components/common/render-avatars";
import { Column, GenericTable } from "@/src/components/common/table";
import UserDetailsAvatar from "@/src/components/common/user-avatar";
import { Button } from "@/src/components/ui/button";
import { ServiceLog } from "@/src/types/constants/property/systems";
import { Dispatch, SetStateAction } from "react";

interface ServiceLogTableProps {
  data: ServiceLog[];
  setOpenModal: Dispatch<SetStateAction<boolean>>;
}
export default function ServiceLogTable({
  data,
  setOpenModal,
}: ServiceLogTableProps) {
  const columns: Column<ServiceLog>[] = [
    {
      header: "Name",
      accessor: "name",
      render: (row) => <p className="truncate">{row.name ?? "-"}</p>,
    },
    {
      header: "Sub-Category",
      accessor: "subCategory",
      render: (row) => (
        <span className="bg-secondary-light px-2 py-1 border rounded ">
          {row.subCategory}
        </span>
      ),
    },
    {
      header: "Items",
      accessor: "items",
      render: (row) => (
        <RenderAvatars urls={row.items.map((item) => item.image)} />
      ),
    },
    {
      header: "Comments",
      accessor: "comments",
      render: (row) => <p className="truncate">{row.comments ?? "-"}</p>,
    },
    {
      header: "Date Service",
      accessor: "date",
    },
    {
      header: "Service Provider",
      accessor: "provider",
      render: (row) => (
        <UserDetailsAvatar
          name={row.provider.name}
          image={row.provider.profilePicture}
        />
      ),
    },
    {
      header: "Action",
      accessor: "action",
      render: () => (
        <Button
          size="sm"
          variant="outline"
          className="py-4! bg-secondary-light"
          onClick={() => setOpenModal(true)}
        >
          View
        </Button>
      ),
    },
  ];
  return <GenericTable columns={columns} data={data} pageSize={6} />;
}
