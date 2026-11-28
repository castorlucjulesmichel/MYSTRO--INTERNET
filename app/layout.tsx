import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MYSTRO INTERNET | Your Internet. Your World.",
  description: "Explore mobile data and eSIM plans for supported destinations around the world."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
