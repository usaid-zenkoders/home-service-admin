"use client";
import { useState } from "react";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { Options } from "@/src/components/common/options";
import SearchBar from "@/src/components/common/search-bar";
import UserDetailsAvatar from "@/src/components/common/user-avatar";
import { ASSIGN_PROPERTY_ROLES } from "@/src/types/constants/property";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { FaCheckCircle, FaRegCircle } from "react-icons/fa";
import { Button } from "@/src/components/ui/button";
import { DUMMY_USERS } from "@/src/types/constants/property/access";

const AssignPropertyModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);

  return (
    <DynamicModal
      title="Choose Client to Assign Property"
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

        <Options options={ASSIGN_PROPERTY_ROLES} className="py-5!" />
      </div>

      {/* Scrollable list */}
      <div className="flex-1 sm:overflow-y-auto mt-3 mb-4">
        <div className="flex flex-col gap-3">
          {DUMMY_USERS.map((user) => {
            const isSelected = selectedUserIds.some(
              (id) => id === user.id.toString(),
            );

            return (
              <div
                key={user.id}
                onClick={() =>
                  setSelectedUserIds([...selectedUserIds, user.id.toString()])
                }
                className="flex justify-between items-center cursor-pointer hover:bg-secondary-light p-2 rounded-md transition border-b"
              >
                <UserDetailsAvatar
                  name={user.name}
                  email={user.email}
                  image={user.image}
                />

                {isSelected ? (
                  <FaCheckCircle fill="#5272CB" size={20} />
                ) : (
                  <FaRegCircle size={20} className="text-grey-50" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Buttons at bottom */}
      <div className="flex justify-between gap-6 ">
        <Button
          className="font-medium bg-white text-black py-3 hover:bg-white"
          onClick={() => setOpenModal(false)}
        >
          Cancel
        </Button>
        <Button className="py-3 font-medium">Assign</Button>
      </div>
    </DynamicModal>
  );
};

export default AssignPropertyModal;
