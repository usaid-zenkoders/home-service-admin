// import { RootProvider } from '@/providers/root.provider';
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "react-hot-toast";
import QueryProvider from "../providers/query.provider";
// import OfflineOverlay from "@/common/components/common/offline-overlay";
const sfProDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/sf-pro-display/sf-pro-display-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display/sf-pro-display-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display/sf-pro-display-semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display/sf-pro-display-bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro-display",
});

export const metadata: Metadata = {
  title: "Home Service",
  description: "Centralized platform for property virtualization",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-locator-target="vscode">
      <body
        className={` ${sfProDisplay.className}  antialiased`}
        suppressHydrationWarning
        cz-shortcut-listen="true"
      >
        <NextTopLoader
          color="#5272CB"
          initialPosition={0.15}
          crawl={true}
          speed={80}
          easing="ease"
          height={3}
          showSpinner={false}
        />
        <QueryProvider>
          {/* <RootProvider> */}
          {/* <OfflineOverlay>{children}</OfflineOverlay> */}
          {/* </RootProvider> */}
          {children}
        </QueryProvider>

        <Toaster />
      </body>
    </html>
  );
}
