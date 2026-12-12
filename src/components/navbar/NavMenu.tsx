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
          gap-2
          rounded-2xl
          border
          border-slate-200/80
          bg-slate-100/80
          p-1.5
          shadow-sm
          backdrop-blur-xl
          dark:border-white/10
          dark:bg-white/5
          dark:shadow-none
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
                  font-semibold
                  transition-all
                  duration-300
                `,
                active === item.href
                  ? `
                      bg-slate-900
                      text-white
                      shadow-md
                      shadow-slate-900/15
                      dark:bg-white
                      dark:text-zinc-950
                      dark:shadow-white/15
                    `
                  : `
                      text-slate-600
                      hover:-translate-y-0.5
                      hover:bg-white/90
                      hover:text-slate-950
                      hover:shadow-sm
                      dark:text-zinc-300
                      dark:hover:bg-white/10
                      dark:hover:text-white
                      dark:hover:shadow-white/5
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
