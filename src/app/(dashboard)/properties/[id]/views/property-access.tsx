import AccessCard from "@/src/components/dashboard/property/access/access-card";
import RemoveAccessModal from "@/src/components/dashboard/property/access/remove-access-modal";
import ShareAccessModal from "@/src/components/dashboard/property/access/share-access-modal";
import { Button } from "@/src/components/ui/button";
import { useState } from "react";

const PropertyAccess = () => {
  const [openShareModal, setOpenShareModal] = useState<boolean>(false);
  const [openRemoveModal, setOpenRemoveModal] = useState<boolean>(false);
  return (
    <div className=" flex flex-col gap-6 ">
      <div className="flex justify-between">
        <h1 className="text-2xl font-medium capitalize">Property Access</h1>
        <Button
          className="py-5! font-medium"
          onClick={() => setOpenShareModal(true)}
        >
          Share Property Access
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 overflow-y-auto max-h-[32dvh] pr-4 sm:pr-0">
        {Array.from({ length: 6 }).map((_, index) => (
          <AccessCard
            key={index}
            email="jaen@gmail.com"
            name="John Smith"
            role="Viewer"
            setOpenRemoveModal={setOpenRemoveModal}
          />
        ))}
      </div>
      <ShareAccessModal
        openModal={openShareModal}
        setOpenModal={setOpenShareModal}
      />
      <RemoveAccessModal
        openModal={openRemoveModal}
        setOpenModal={setOpenRemoveModal}
      />
    </div>
  );
};

export default PropertyAccess;
