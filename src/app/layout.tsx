import { Footer } from "@/src/widgets/footer";
import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";

import { HeaderWrapper } from "../widgets/header/HeaderWrapper";
import "./globals.css";

const workSans = Work_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Canivora Ecommerce",
  description: "Canivora Ecommerce",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en" className={workSans.className}>
      <body>
          <HeaderWrapper />
          <main className="mt-[120px] lg:mt-[145px]">{children}</main>
          <Footer  />
      </body>
    </html>
  );
}
