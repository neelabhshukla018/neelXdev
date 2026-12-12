"use client";

import {
  FaChrome,
  FaSpotify,
  FaInstagram,
  FaFacebook,
  FaFilm,
  FaGlobe,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { RiBrushAiFill } from "react-icons/ri";

const desktopApps = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/arjun_dream_1845/",
  },
  {
    name: "Chrome",
    icon: FaChrome,
    href: "https://www.google.com",
  },
  {
    name: "Blogs",
    icon: FaGlobe,
    href: "https://despire-blogsmt.netlify.app/",
  },
  {
    name: "Canva",
    icon: RiBrushAiFill,
    href: "https://www.canva.com/",
  },
  {
    name: "Spotify",
    icon: FaSpotify,
    href: "https://open.spotify.com/",
  },
  {
    name: "Movies",
    icon: FaFilm,
    href: "https://new2.hdhub4u.cl/?utm=mn1",
  },
  {
    name: "LeetCode",
    icon: SiLeetcode,
    href: "https://leetcode.com/u/neelabhshukla018/",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    href: "https://x.com/Neelabh01845",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    href: "https://www.facebook.com/profile.php?id=61575832483919",
  },
];

const mobileApps = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/arjun_dream_1845/",
  },
  {
    name: "Chrome",
    icon: FaChrome,
    href: "https://www.google.com",
  },
  {
    name: "Blogs",
    icon: FaGlobe,
    href: "https://despire-blogsmt.netlify.app/",
  },
  {
    name: "Spotify",
    icon: FaSpotify,
    href: "https://open.spotify.com/",
  },
  {
    name: "Movies",
    icon: FaFilm,
    href: "https://new2.hdhub4u.cl/?utm=mn1",
  },
  {
    name: "LeetCode",
    icon: SiLeetcode,
    href: "https://leetcode.com/u/neelabhshukla018/",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    href: "https://x.com/Neelabh01845",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    href: "https://www.facebook.com/profile.php?id=61575832483919",
  },
];

export default function Dock() {
  return (
    <>
      {/* ================= Desktop Dock ================= */}

      <div
        className="
          hidden
          lg:flex

          items-end
          gap-3

          rounded-[28px]
          border
          border-[#E5E0D8]
          bg-[#FFFFFF]/92

          px-5
          py-3

          backdrop-blur-md
          shadow-[0_18px_44px_rgba(38,38,36,0.1)]
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]/92
          dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
        "
      >
        {desktopApps.map((app) => {
          const Icon = app.icon;

          return (
            <div
              key={app.name}
              className="group relative flex flex-col items-center"
            >
              {/* Tooltip */}

              <div
                className="
                  pointer-events-none
                  absolute
                  -top-11

                  whitespace-nowrap
                  rounded-lg

                  bg-[#262624]
                  text-[#FAF9F6]
                  dark:bg-[#FAF9F6]
                  dark:text-[#262624]

                  px-3
                  py-1

                  text-xs
                  font-medium
                  shadow-md

                  opacity-0
                  transition-all
                  duration-200

                  group-hover:-translate-y-1
                  group-hover:opacity-100
                "
              >
                {app.name}
              </div>

              {/* Icon */}

              <a
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  h-14
                  w-14

                  items-center
                  justify-center

                  rounded-2xl

                  border
                  border-[#E5E0D8]
                  bg-[#FAF9F6]
                  shadow-sm

                  transition-all
                  duration-300

                  group-hover:-translate-y-3
                  group-hover:scale-120
                  group-hover:border-[#D97757]/55
                  group-hover:bg-[#F0EAE0]

                  active:scale-95

                  dark:border-[#FAF9F6]/12
                  dark:bg-[#262624]
                  dark:shadow-none
                  dark:group-hover:border-[#D97757]/60
                  dark:group-hover:bg-[#3D3A36]
                "
              >
                <Icon
                  size={26}
                  className="text-[#262624] transition-colors duration-300 group-hover:text-[#D97757] dark:text-[#FAF9F6] dark:group-hover:text-[#D97757]"
                />
              </a>

              {/* Running Indicator */}

              <div
                className="
                  mt-2
                  h-1.5
                  w-1.5

                  rounded-full
                  bg-[#827D75]/70
                  dark:bg-[#A39D94]/70

                  transition-all

                  group-hover:w-3
                  group-hover:bg-[#D97757]
                "
              />
            </div>
          );
        })}
      </div>

      {/* ================= Mobile Launchpad ================= */}

      <div
        className="
          grid
          grid-cols-4
          gap-3

          lg:hidden

          rounded-[28px]
          border
          border-[#E5E0D8]
          bg-[#FFFFFF]/90

          backdrop-blur-md

          p-4

          shadow-[0_18px_40px_rgba(38,38,36,0.08)]
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]/90
          dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
        "
      >
        {mobileApps.map((app) => {
          const Icon = app.icon;

          return (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group

                flex
                flex-col
                items-center
                gap-1.5

                rounded-xl

                p-2

                transition-all
                duration-300

                hover:bg-[#F0EAE0]
                dark:hover:bg-[#3D3A36]
                active:scale-95
              "
            >
              {/* Icon */}

              <div
                className="
                  flex
                  h-12
                  w-12

                  items-center
                  justify-center

                  rounded-xl

                  border
                  border-[#E5E0D8]
                  bg-[#FAF9F6]
                  shadow-sm

                  transition-all
                  duration-300

                  group-hover:scale-105
                  group-hover:border-[#D97757]/55

                  dark:border-[#FAF9F6]/12
                  dark:bg-[#262624]
                  dark:shadow-none
                "
              >
                <Icon
                  size={22}
                  className="text-[#262624] transition-colors group-hover:text-[#D97757] dark:text-[#FAF9F6] dark:group-hover:text-[#D97757]"
                />
              </div>

              {/* Label */}

              <span
                className="
                  text-center
                  text-[10px]
                  font-medium
                  text-[#68635C]
                  dark:text-[#A39D94]
                "
              >
                {app.name}
              </span>
            </a>
          );
        })}
      </div>
    </>
  );
}
