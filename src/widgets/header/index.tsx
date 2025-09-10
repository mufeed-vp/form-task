"use client";
import { MenuItem } from "@/src/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);

  const menuList: MenuItem[] = [
    { menuId: "1", title: "Home", menuUrl: "/" },
    { menuId: "2", title: "Fines Inquiry and Payment", menuUrl: "/finesInquiry" },
    { menuId: "3", title: "Example", menuUrl: "/formRadioSwitcher" },
    { menuId: "4", title: "Pay Against Impound Service", menuUrl: "/PayAgainstImpoundService" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-25">
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="relative h-[100px] w-[120px] lg:w-[200px]">
              <Link href="/">
                <figure className="aspect-[2/1]">
                  <Image src="/police-red.svg" alt="Logo" fill className="object-contain" />
                </figure>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="relative h-[100px] w-[120px] lg:w-[200px]">
              <Link href="/">
                <figure className="aspect-[2/1]">
                  <Image src="/police-green.svg" alt="Logo" fill className="object-contain" />
                </figure>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <nav className="hidden lg:block bg-green-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-12 gap-6">
            {menuList.map((link) => (
              <Link
                key={link.menuId}
                href={link.menuUrl}
                className="text-white hover:text-white/80 px-4 text-lg font-medium transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-white/10 rounded-md"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="lg:hidden bg-green-600 text-white">
        <div className="container mx-auto px-4 flex items-center justify-between h-12">
          <span className="font-bold text-lg">Menu</span>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-white/10"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {open && (
          <div className="flex flex-col items-center gap-4 py-4 bg-green-700">
            {menuList.map((link) => (
              <Link
                key={link.menuId}
                href={link.menuUrl}
                className="text-white hover:text-white/80 text-lg font-medium"
              >
                {link.title}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

