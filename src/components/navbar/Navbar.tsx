"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import Logo from "./Logo";
import NavMenu from "./NavMenu";
import SocialLinks from "./SocialLinks";
import ThemeToggle from "./ThemeToggle";

import { navItems } from "@/data/nav";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className="
          fixed
          inset-x-0
          top-0
          z-[999]
          h-20
          border-b
          border-[#E5E0D8]
          bg-[#FAF9F6]/90
          backdrop-blur-md
          transition-colors
          duration-300
          dark:border-[#FAF9F6]/12
          dark:bg-[#262624]/90
        "
      >
        <div
          className="
            mx-auto
            flex
            h-full
            max-w-[1600px]
            items-center
            justify-between
            px-4
            sm:px-6
            md:px-8
            xl:px-16
          "
        >
          <Logo />

          <NavMenu />

          <div className="hidden items-center gap-3 lg:flex">
            <SocialLinks />
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-2xl
                border
                border-[#E5E0D8]
                bg-[#FFFFFF]
                text-[#262624]
                transition-all
                hover:border-[#D97757]/50
                hover:bg-[#F0EAE0]
                dark:border-[#FAF9F6]/12
                dark:bg-[#33312E]
                dark:text-[#FAF9F6]
                dark:hover:border-[#D97757]/60
                dark:hover:bg-[#3D3A36]
              "
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ================= Mobile Overlay ================= */}

      <div
        className={`
          fixed
          left-0
          right-0
          top-20
          z-[998]

          origin-top
          transition-all
          duration-300

          ${
            mobileOpen
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "-translate-y-4 opacity-0 pointer-events-none"
          }

          lg:hidden
        `}
      >
        <div
          className="
            mx-4
            rounded-2xl
            border
            border-[#E5E0D8]
            bg-[#FFFFFF]
            shadow-[0_20px_50px_rgba(38,38,36,0.1)]
            overflow-hidden
            dark:border-[#FAF9F6]/12
            dark:bg-[#33312E]
            dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
          "
        >
          <nav className="flex flex-col p-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="
                  rounded-xl
                  px-4
                  py-3
                  text-base
                  font-medium
                  text-[#262624]
                  transition-all
                  hover:bg-[#F0EAE0]
                  dark:text-[#FAF9F6]
                  dark:hover:bg-[#3D3A36]
                "
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-[#E5E0D8] p-4 dark:border-[#FAF9F6]/12">
            <SocialLinks />
          </div>
        </div>
      </div>
    </>
  );
}
