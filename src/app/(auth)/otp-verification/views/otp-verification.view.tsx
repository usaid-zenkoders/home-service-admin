"use client";
import { Suspense } from "react";
import { ROUTES } from "@/src/types/constants/routes";
import { ArrowLeft } from "lucide-react";
import OtpVerificationForm from "../../../../components/forms/otp-verification";
import Link from "next/link";

const OtpVerificationView = () => {
  return (
    <main className="flex flex-col gap-4 h-full w-full justify-center items-center">
      <div className="w-full flex flex-col items-center justify-center gap-8">
        <Link
          className="w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4"
          href={ROUTES.AUTH.FORGOT_PASSWORD}
        >
          <ArrowLeft className="text-[#25292A]" />
        </Link>
        <Suspense fallback={<div>Loading...</div>}>
          <OtpVerificationForm />
        </Suspense>
      </div>
    </main>
  );
};

export default OtpVerificationView;
