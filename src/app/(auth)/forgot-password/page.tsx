import { Metadata } from "next";
import ForgotPasswordView from "./views/forgot-password-view";
export const metadata: Metadata = {
  title: "Forgot Password",
};

const ForgotPasswordPage = () => {
  return <ForgotPasswordView />;
};

export default ForgotPasswordPage;
