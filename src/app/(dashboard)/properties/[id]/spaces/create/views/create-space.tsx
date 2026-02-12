"use client";
import {
  BreadCrumb,
  IBreadCrumbItem,
} from "@/src/components/common/breadcrumb";
import AddSpace from "@/src/components/dashboard/property/space/add-space";
import SpaceItem from "@/src/components/dashboard/property/space/space-item";
import { Button, LinkButton } from "@/src/components/ui/button";
import { PRE_LISTED_SPACES } from "@/src/types/constants/property/space";
import { ROUTES } from "@/src/types/constants/routes";
import { useParams } from "next/navigation";

const CreateSpace = () => {
  const params = useParams();

  const breadcrumbs: IBreadCrumbItem[] = [
    { href: "/properties", title: "Properties" },
    {
      href: "",
      title: localStorage.getItem("propertyName") ?? "N/A",
    },
  ];
  return (
    <div className="my-6 h-[8dvh] sm:h-[15dvh] 2xl:h-[39dvh]">
      <BreadCrumb items={breadcrumbs} />

      <div className=" bg-linear-to-t from-white to-primary-80 p-4 mt-6 ">
        <div className="flex justify-between ">
          <div className="flex flex-col gap-2 w-full">
            <div className="flex flex-col gap-1 px-2">
              <h1 className="text-2xl font-medium">Setup Your Space</h1>
              <p className="text-grey-dark">
                Select from the pre-listed recommended home spaces or add your
                own
              </p>
            </div>
            <div className="flex flex-col lg:flex-row justify-between  gap-5 ">
              <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3  flex-1 gap-x-3 auto-rows-min max-h-80 overflow-y-auto  ">
                {PRE_LISTED_SPACES.map((val, index) => (
                  <SpaceItem floor="" title={val} key={index} />
                ))}
              </div>
              <AddSpace />
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-end  min-h-full ">
        <LinkButton
          className="border border-gray-200 font-medium bg-white text-black py-5! hover:bg-white"
          href={"/" + ROUTES.DASHBOARD.PROPERTY_DETAILS(params.id as string)}
        >
          Cancel
        </LinkButton>
        <Button className="py-5!">Create</Button>
      </div>
    </div>
  );
};

export default CreateSpace;
