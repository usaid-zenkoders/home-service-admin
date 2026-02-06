"use client";
import LoginForm from "../../../../components/forms/login";

const LoginView = () => {
  return (
    <main className="flex flex-col gap-4 h-full w-full justify-center items-center">
      <div className="w-full flex justify-center">
        <LoginForm />
      </div>
    </main>
  );
};

export default LoginView;
