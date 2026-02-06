"use client";
import Input from "@/src/components/common/form-components/input.component";
import PasswordInput from "@/src/components/common/form-components/password-input.component";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import { Resolver, SubmitHandler, useForm } from "react-hook-form";
import { ROUTES } from "@/src/types/constants/routes";
import { LogoHeader } from "../../logo-header";
import { useLogin } from "@/src/app/services/axios/auth/mutations/login";
import { useRouter } from "next/navigation";

interface FormValues {
  email: string;
  password: string;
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
const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver });
  const { push } = useRouter();
  const { mutateAsync, isPending } = useLogin();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    await mutateAsync({ ...data });
    if (!isPending) {
      push(ROUTES.DASHBOARD.PROPERTIES);
    }
  };

  return (
    <form
      className="flex flex-col gap-4 w-[90dvw] md:w-2/3 lg:1/2 2xl:w-1/4 bg-white px-4 sm:px-6 py-6 md:py-12 rounded-2xl"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-4 md:gap-6 px-4">
        <LogoHeader />
        <div>
          <p className="sm:text-3xl text-2xl font-semibold">
            Sign in to your Account
          </p>
          <p className="text-sm md:text-base text-light-gray pt-1">
            Let’s sign in to your Account and Get Started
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
        <div>
          <PasswordInput
            label="Password"
            isRequired={true}
            placeholder="Enter password"
            registration={register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={errors.password?.message}
          />
        </div>
      </div>
      <div>
        <Button
          type="submit"
          className="w-full sm:py-6 sm:text-lg mt-4 "
          disabled={isPending}
          isLoading={isPending}
        >
          Sign In
        </Button>
      </div>
      <div className="flex justify-center">
        <Link
          href={ROUTES.AUTH.FORGOT_PASSWORD}
          className="text-sm sm:text-base text-primary text-center font-medium"
        >
          Forgot your password?
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;
