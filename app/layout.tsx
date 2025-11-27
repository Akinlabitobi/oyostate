import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OYO STATE COMMAND - Man O' War Nigeria",
  description: "Oyo State Command of Man O' War Nigeria - Pacesetter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://unpkg.com/boxicons@2.1.2/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
