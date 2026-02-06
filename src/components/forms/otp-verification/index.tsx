"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/src/components/ui/input-otp";
import { useOtpCountdown } from "@/src/hooks/useOtpCountdown";
import { Button } from "@/src/components/ui/button";
import { formatTime } from "@/src/lib/format-time";
import { useSendOtp } from "@/src/app/services/axios/auth/mutations/send-otp";
import { ROUTES } from "@/src/types/constants/routes";
import { OTP_REASON_ENUM, ROLE } from "@/src/types/interfaces/user";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useVerifyOtp } from "@/src/app/services/axios/auth/mutations/verify-otp";
import { deleteCookie, setCookie } from "cookies-next";

const REGEXP_ONLY_DIGITS_AND_CHARS = /^[0-9]+$/;

type OtpFormValues = {
  otp: string;
};

const OtpVerificationForm = () => {
  const {
    handleSubmit,
    watch,
    setValue,
    reset,

    formState: { errors },
  } = useForm<OtpFormValues>({
    defaultValues: {
      otp: "",
    },
  });
  const router = useRouter();
  const { remainingTime, canResend, restart } = useOtpCountdown(60);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const email = localStorage.getItem("email");
    if (!email) {
      toast.error("Email not found,redirecting you to forgot password screen");
      router.push(ROUTES.AUTH.FORGOT_PASSWORD);
    }
    setEmail(email);
  }, [email, router]);

  const otpValue = watch("otp");

  const { mutateAsync, isPending } = useSendOtp();
  const { mutateAsync: verifyOtp, isPending: isVerifyOtpPending } =
    useVerifyOtp();

  const handleResend = async () => {
    await mutateAsync({
      email: email as string,
      reason: OTP_REASON_ENUM.FORGOT_PASSWORD,
      role: ROLE.ADMIN,
    });
    if (!isPending) {
      restart(60);
      reset();
      return;
    }
  };

  const onSubmit: SubmitHandler<OtpFormValues> = async (data) => {
    await verifyOtp({
      email: email as string,
      reason: OTP_REASON_ENUM.FORGOT_PASSWORD,
      role: ROLE.ADMIN,
      code: Number(data.otp),
    });

    if (!isVerifyOtpPending) {
      setCookie("code", data.otp);
      router.push(ROUTES.AUTH.SET_PASSWORD);
    }
  };
  return (
    <form
      className="flex flex-col gap-4 w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4 bg-white px-4 sm:px-6 py-6 md:py-12 rounded-2xl"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* Heading */}
      <div className="flex flex-col gap-4 md:gap-6 px-4">
        <div>
          <p className="sm:text-3xl text-2xl font-semibold">Check your email</p>
          <p className="text-base text-light-gray">
            Enter the 6-digit code sent to
            <span className="font-medium text-black">{` ${email}`}</span>
          </p>
        </div>
        <div>
          {/* OTP Input */}
          <InputOTP
            maxLength={6}
            value={otpValue}
            onChange={(value) => {
              if (REGEXP_ONLY_DIGITS_AND_CHARS.test(value) || value === "") {
                setValue("otp", value, { shouldValidate: true });
              }
            }}
          >
            <InputOTPGroup
              aria-invalid={!!errors.otp}
              className="w-full flex justify-between items-center gap-3"
            >
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  className="border-gray-200"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>

          {errors.otp && (
            <div className="text-sm font-normal text-red-500">
              {errors.otp.message}
            </div>
          )}
        </div>
        {remainingTime !== 60 ? (
          <span className="text-orange-primary text-center">
            {formatTime(remainingTime)}
          </span>
        ) : (
          <></>
        )}
      </div>

      {/* Submit */}
      <div className=" flex flex-col gap-4">
        <Button
          type="submit"
          className="w-full sm:py-6 sm:text-lg  "
          disabled={isVerifyOtpPending}
          isLoading={isVerifyOtpPending}
        >
          Verify
        </Button>
        <div>
          <p className="text-light-gray w-full text-center">
            Didn&apos;t receive a code?
          </p>
          <p
            className={` text-primary ${canResend ? " cursor-pointer" : ""} w-full text-center `}
            onClick={handleResend}
          >
            Resend Code
          </p>
        </div>
      </div>
    </form>
  );
};

export default OtpVerificationForm;
