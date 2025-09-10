"use client";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white mt-[35px] lg:mt-[50px] fixed bottom-0 w-full inset-x-0">
      <div className="container mx-auto px-4    lg:py-8">
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 justify-center md:justify-start w-full md:w-auto">
            <span>Footer section</span>
          </div>
          <div className="text-sm text-gray-500">
            <Link
              href="https://mufeed-vp.github.io/portfolio/"
              className="hover:text-[#E41847] transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
             My Portfolio
            </Link>
          </div>
           <div className="text-sm text-gray-500">
            <Link
              href="https://github.com/mufeed-vp"
              className="hover:text-[#E41847] transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              My LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
