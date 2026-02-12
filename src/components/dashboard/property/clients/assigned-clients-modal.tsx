"use client";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import SearchBar from "@/src/components/common/search-bar";
import UserDetailsAvatar from "@/src/components/common/user-avatar";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { Button } from "@/src/components/ui/button";
import { DUMMY_USERS } from "@/src/types/constants/property/access";
import { Dispatch, SetStateAction } from "react";

interface AssignedClientsModalProps extends BasicModalProps {
  setOpenRemoveAccessModal: Dispatch<SetStateAction<boolean>>;
}

const AssignedClientsModal = ({
  openModal,
  setOpenModal,
  setOpenRemoveAccessModal,
}: AssignedClientsModalProps) => {
  const handleOpenRemoveAccessModal = () => {
    setOpenModal(false);
    setOpenRemoveAccessModal(true);
  };
  return (
    <DynamicModal
      title="Assigned Clients"
      showCancelIcon={true}
      openModal={openModal}
      setOpenModal={setOpenModal}
      className="h-[90dvh] sm:h-[80dvh] flex flex-col"
    >
      <div className="flex flex-col gap-5">
        <SearchBar
          className="min-w-full"
          search=""
          setSearch={() => {}}
          placeholder="Search Client"
          showSearchIconAtEnd={true}
          placeholderClassName="placeholder:text-grey-50 placeholder:font-normal"
        />
      </div>

      {/* Scrollable list */}
      <div className="flex-1 sm:overflow-y-auto mt-3 mb-4">
        <div className="flex flex-col gap-3">
          {DUMMY_USERS.map((user) => {
            return (
              <div
                key={user.id}
                className="flex justify-between items-center cursor-pointer hover:bg-secondary-light p-2 rounded-md transition border-b"
              >
                <UserDetailsAvatar
                  name={user.name}
                  email={user.email}
                  image={user.image}
                />
                <Button
                  className=" py-3! text-red-500"
                  variant={"outline"}
                  onClick={handleOpenRemoveAccessModal}
                >
                  Unassign
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Buttons at bottom */}
      <div className="flex w-full justify-end  ">
        <Button className="py-3 font-medium">Assign More</Button>
      </div>
    </DynamicModal>
  );
};

export default AssignedClientsModal;
