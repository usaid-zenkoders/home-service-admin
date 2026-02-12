import { ChildrenProps } from "@/src/types/interfaces/common";
import React from "react";

const layout = ({ children }: ChildrenProps) => {
  return <div className="mt-10">{children}</div>;
};

export default layout;
