import { Metadata } from "next";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create New Account",
  description: "Headless VP",
};

const CustomerRegister = () => {
  return <RegisterForm />;
};

export default CustomerRegister;
