import { Metadata } from "next";
import LoginView from "./views/login.view";
export const metadata: Metadata = {
  title: "Login",
};

const LoginPage = () => {
  return <LoginView />;
};

export default LoginPage;
