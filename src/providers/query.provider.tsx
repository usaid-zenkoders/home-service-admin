"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ChildrenProps } from "../types/interfaces/common";

const queryClient = new QueryClient();

const QueryProvider: React.FC<ChildrenProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default QueryProvider;
