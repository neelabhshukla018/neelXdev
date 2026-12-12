"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";

import { navItems } from "@/data/nav";

export default function NavMenu() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden lg:flex items-center">
      <ul
        className="
          flex
          items-center
          gap-1.5
          rounded-2xl
          border
          border-[#E5E0D8]
          bg-[#F0EAE0]/80
          p-1.5
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]
        "
      >
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setActive(item.href)}
              className={clsx(
                `
                  relative
                  inline-block
                  rounded-xl
                  px-5
                  py-2.5
                  text-sm
                  font-medium
                  tracking-tight
                  transition-all
                  duration-300
                `,
                active === item.href
                  ? `
                      bg-[#262624]
                      text-[#FAF9F6]
                      shadow-sm
                      dark:bg-[#FAF9F6]
                      dark:text-[#262624]
                    `
                  : `
                      text-[#68635C]
                      hover:-translate-y-0.5
                      hover:bg-[#FFFFFF]
                      hover:text-[#262624]
                      dark:text-[#A39D94]
                      dark:hover:bg-[#3D3A36]
                      dark:hover:text-[#FAF9F6]
                    `
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
