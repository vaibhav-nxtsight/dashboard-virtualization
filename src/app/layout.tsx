import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virtualization Market Intelligence",
  description:
    "Compare virtualization providers, origins, products, and clearly labeled illustrative regional market-share charts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
