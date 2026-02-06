"use client";
import { ArrowLeft } from "lucide-react";
import ForgotPasswordForm from "../../../../components/forms/forgot-password";
import Link from "next/link";
import { ROUTES } from "@/src/types/constants/routes";

const ForgotPasswordView = () => {
  return (
    <main className="flex flex-col gap-4 h-full w-full justify-center items-center">
      <div className="w-full flex flex-col items-center justify-center gap-8">
        <Link
          className="w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4"
          href={ROUTES.AUTH.LOGIN}
        >
          <ArrowLeft className="text-[#25292A]" />
        </Link>
        <ForgotPasswordForm />
      </div>
    </main>
  );
};

// hello
export default ForgotPasswordView;
