"use client";

import { FC } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import PasswordInput from "@/src/components/common/form-components/password-input.component";
import Input from "@/src/components/common/form-components/input.component";
import { Button } from "@/src/components/ui/button";
import { useSetPassword } from "@/src/app/services/axios/auth/mutations/set-password";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/src/types/constants/routes";

interface SetPasswordFormProps {
  email: string;
  code: number;
}

interface SetPasswordFormValues {
  email: string;
  password: string;
  confirmPassword: string;
}

const SetPasswordForm: FC<SetPasswordFormProps> = ({ email, code }) => {
  console.log(email, code);
  const router = useRouter();
  const { mutateAsync, isPending } = useSetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SetPasswordFormValues>({
    // resolver: yupResolver(setPassw-ordSchema),
    defaultValues: {
      email,
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<SetPasswordFormValues> = async (
    data: SetPasswordFormValues,
  ) => {
    await mutateAsync({
      code,
      email,
      newPassword: data.confirmPassword,
    });
    if (!isPending) {
      router.push(ROUTES.AUTH.LOGIN);
      return;
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4 bg-white px-4 sm:px-6 py-6 md:py-12 rounded-2xl"
    >
      <div className="flex flex-col gap-6">
        <div>
          <p className="sm:text-3xl text-2xl font-semibold">
            Set a new password
          </p>
          <p className="text-sm md:text-base text-light-gray pt-1">
            Choose a strong password to keep your account secure
          </p>
        </div>
        <Input
          label="Email"
          isRequired
          disabled
          placeholder="eg.john@example.com"
          {...register("email")}
          error={errors.email?.message}
        />

        <PasswordInput
          label="New Password"
          isRequired
          placeholder="Enter your new password"
          {...register("password")}
          error={errors.password?.message}
        />

        <PasswordInput
          label="Confirm New Password"
          isRequired
          placeholder="Re-enter your new password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        <Button
          type="submit"
          className="w-full "
          isLoading={isPending}
          disabled={isPending}
        >
          Reset Password
        </Button>
      </div>
    </form>
  );
};

export default SetPasswordForm;
