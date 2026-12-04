import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShipYard | Everyday essentials",
  description: "Thoughtful essentials for the miles, music, and moments ahead.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
