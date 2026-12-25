import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "A simple product inventory management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}