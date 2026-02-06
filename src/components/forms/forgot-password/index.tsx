"use client";
import Input from "@/src/components/common/form-components/input.component";
import { Button } from "@/src/components/ui/button";
import { Resolver, SubmitHandler, useForm } from "react-hook-form";
import { useSendOtp } from "@/src/app/services/axios/auth/mutations/send-otp";
import { OTP_REASON_ENUM, ROLE } from "@/src/types/interfaces/user";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/src/types/constants/routes";
import { setCookie } from "cookies-next";

interface FormValues {
  email: string;
}

const resolver: Resolver<FormValues> = async (values) => {
  return {
    values: values.email ? values : {},
    errors: !values.email
      ? {
          email: {
            type: "required",
            message: "This is required.",
          },
        }
      : {},
  };
};
const ForgotPasswordForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormValues>({ resolver });
  const { push } = useRouter();
  const { mutateAsync, isPending } = useSendOtp();

  const email = watch("email");
  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    await mutateAsync({
      email: data.email,
      reason: OTP_REASON_ENUM.FORGOT_PASSWORD,
      role: ROLE.ADMIN,
    });

    if (!isPending) {
      setCookie("email", data.email);
      push(ROUTES.AUTH.OTP_VERIFICATION);
    }
  };
  const isDisabled = isPending || !email || Boolean(errors.email);
  return (
    <form
      className="flex flex-col gap-4 w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4 bg-white px-4 sm:px-6 py-6 md:py-12 rounded-2xl"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-4 md:gap-6 px-4">
        <div>
          <p className="sm:text-3xl text-2xl font-semibold">
            Reset your password
          </p>
          <p className="text-sm md:text-base text-light-gray pt-1">
            We&apos;ll send you a reset code via email
          </p>
        </div>

        <div>
          <Input
            label="Email"
            registration={register("email", { required: "Email is required" })}
            error={errors.email?.message}
            placeholder="Enter email address"
            isRequired={true}
          />
        </div>
      </div>
      <div>
        <Button
          type="submit"
          className="w-full sm:py-6 sm:text-lg mt-4 "
          disabled={isDisabled}
          isLoading={isPending}
        >
          Send Reset Code
        </Button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
