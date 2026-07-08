import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import { Dancing_Script } from "next/font/google";

const floral = Dancing_Script({
  subsets:["latin"],
  weight:["400","700"],
});

export const metadata: Metadata = {
  title: "Budget Manager",
  description: "Personal finance manager",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {


  return (

    <html lang="en">

      <body>

        <Providers>

          {children}

        </Providers>

      </body>

    </html>

  );

}