import { Metadata } from "next";
import SetPasswordView from "./views/set-password-view";
export const metadata: Metadata = {
  title: "Set Password",
};

const SetPasswordPage = () => {
  return <SetPasswordView />;
};

export default SetPasswordPage;
