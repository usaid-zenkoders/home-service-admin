"use client";
import Image, { StaticImageData } from "next/image";
import tool from "@/public/assets/icons/tool-right.svg";
import React from "react";
import { Button, LinkButton } from "@/src/components/ui/button";
import { ROUTES } from "@/src/types/constants/routes";
import { useParams } from "next/navigation";

interface SystemCardProps {
  icon: StaticImageData;
  title: string;
  serviceRecords?: number;
  lastServiceAt?: string;
}

const SystemCard = ({
  icon,
  lastServiceAt,
  serviceRecords,
  title,
}: SystemCardProps) => {
  const params = useParams();

  const href = ROUTES.PROPERTY.SERVICE_LOGS(
    params.id as string,
    "dummmy" as string,
  );
  return (
    <div className="bg-secondary-light rounded-lg border p-4">
      <div className="flex gap-4 items-center">
        {/* Left Icon */}
        <Image src={icon} alt="System Icon" width={40} height={40} />

        {/* Content */}
        <div className="flex flex-col justify-center w-full">
          <h1 className="font-medium text-lg">{title}</h1>

          <div className="flex gap-2 items-center">
            <Image src={tool} alt="Tool Icon" width={16} height={16} />
            <p className="text-[#626D6F] text-sm">
              {serviceRecords ?? 0} service records
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center gap-3 mt-1">
        <p className="text-[#626D6F] text-sm">
          Last Service
          <span className="text-[#363636] pl-1 ">
            {lastServiceAt ?? "Dec 15, 2024"}
          </span>
        </p>

        <LinkButton className="shrink-0 py-4!" href={href}>
          View Logs
        </LinkButton>
      </div>
    </div>
  );
};

export default SystemCard;
