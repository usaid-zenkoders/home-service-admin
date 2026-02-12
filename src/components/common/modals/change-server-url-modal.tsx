"use client";

import { useMemo } from "react";
import DynamicModal from "./dynamic-modal";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { getCookie, setCookie } from "cookies-next";

const PROD_URL = process.env.NEXT_PUBLIC_API_PRODUCTION_URL ?? "";
const STAGING_URL = process.env.NEXT_PUBLIC_API_STAGING_URL ?? "";
const LOCAL_URL = process.env.NEXT_PUBLIC_API_LOCAL_URL ?? "";

const ChangeServerUrlModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const currentUrl =
    typeof window !== "undefined"
      ? getCookie("API_URL") || LOCAL_URL
      : LOCAL_URL;

  const currentEnv = useMemo(() => {
    if (currentUrl === PROD_URL) return "production";
    if (currentUrl === STAGING_URL) return "staging";
    if (currentUrl === LOCAL_URL) return "local";
    return "custom";
  }, [currentUrl]);

  const switchServer = (url: string) => {
    setCookie("API_URL", url);
    window.location.reload();
  };

  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Change Server Url"
      className="max-w-md"
    >
      <div className="flex flex-col gap-5 py-2">
        {/* Current Server Info */}
        <div className="bg-secondary-light rounded-lg p-3 flex flex-col gap-1">
          <p className=" text-grey-50 mb-1">Current Server</p>
          <p className=" break-all">{currentUrl}</p>
          <p
            className={cn(
              "text-lg capitalize px-2 py-1 rounded max-w-fit",
              currentEnv === "production" && "bg-green-100 text-green-700",
              currentEnv === "staging" && "bg-yellow-100 text-yellow-700",
              currentEnv === "local" && "bg-blue-100 text-blue-700",
            )}
          >
            {currentEnv}
          </p>
        </div>

        {/* Switch Buttons */}
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => switchServer(PROD_URL)}
            disabled={currentUrl === PROD_URL}
            className="w-full justify-center bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Production
          </Button>

          <Button
            onClick={() => switchServer(STAGING_URL)}
            disabled={currentUrl === STAGING_URL}
            className="w-full justify-center bg-amber-500 text-white hover:bg-amber-600"
          >
            Staging
          </Button>

          <Button
            onClick={() => switchServer(LOCAL_URL)}
            disabled={currentUrl === LOCAL_URL}
            className="w-full justify-center bg-emerald-500 text-white hover:bg-emerald-600"
          >
            Local
          </Button>
        </div>

        {/* Footer note */}
        <p className=" text-grey-50 text-center">
          App will reload after switching server
        </p>
      </div>
    </DynamicModal>
  );
};

export default ChangeServerUrlModal;
