import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interface | Web & Mobile Developers",
  description:
    "Interface builds custom web applications, cross-platform mobile apps, and digital payment integrations for businesses and organizations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
