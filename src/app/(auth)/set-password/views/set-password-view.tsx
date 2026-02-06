"use client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/src/types/constants/routes";
import SetPasswordForm from "@/src/components/forms/set-password";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCookie } from "cookies-next";

const SetPasswordView = () => {
  const [email, setEmail] = useState<string | null>(null);
  const [code, setCode] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const email = getCookie("email") as string;
    const code = getCookie("code") as string;

    if (!email) {
      toast.error("Email not found,redirecting you to forgot password screen");
      router.push(ROUTES.AUTH.FORGOT_PASSWORD);
      return;
    } else if (!code) {
      toast.error("Code not found,redirecting you to forgot password screen");
      router.push(ROUTES.AUTH.FORGOT_PASSWORD);
      return;
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail(email);
      setCode(Number(code));
    }
  }, [email, code, router]);
  return (
    <main className="flex flex-col gap-4 h-full w-full justify-center items-center">
      <div className="w-full flex flex-col items-center justify-center gap-8">
        <Link
          className="w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4"
          href={ROUTES.AUTH.FORGOT_PASSWORD}
        >
          <ArrowLeft className="text-[#25292A]" />
        </Link>
        <SetPasswordForm email={email as string} code={code as number} />
      </div>
    </main>
  );
};

// hello
export default SetPasswordView;
