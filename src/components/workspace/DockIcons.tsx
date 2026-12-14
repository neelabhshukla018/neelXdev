"use client";

import { useId } from "react";

export interface DockIconProps {
  size?: number;
  className?: string;
}

export function InstagramIcon({ size = 28, className }: DockIconProps) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gradId})`} />
      <g transform="translate(3.5 3.5) scale(0.708333)">
        <path
          fill="#FFFFFF"
          d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"
        />
      </g>
    </svg>
  );
}

export function ChromeIcon({ size = 28, className }: DockIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="24" cy="24" r="22" fill="#34A853" />
      <path
        d="M5.24 12.507A22 22 0 0 1 46 24H24l-9.093 5.25Z"
        fill="#EA4335"
      />
      <path
        d="M24 13.5h19.333a22 22 0 0 1-19.906 32.493l9.666-16.743L24 24Z"
        fill="#FBBC05"
      />
      <circle cx="24" cy="24" r="10.6" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="8.4" fill="#1A73E8" />
    </svg>
  );
}

export function BlogsIcon({ size = 28, className }: DockIconProps) {
  const gradId = useId();
  const clipId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="11" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="11" fill={`url(#${gradId})`} />
      <g
        clipPath={`url(#${clipId})`}
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeOpacity="0.92"
      >
        <ellipse cx="12" cy="12" rx="5.1" ry="11" />
        <line x1="12" y1="1" x2="12" y2="23" />
        <line x1="1" y1="12" x2="23" y2="12" />
        <path d="M2.2 7.4Q12 9.4 21.8 7.4" />
        <path d="M2.2 16.6Q12 14.6 21.8 16.6" />
      </g>
    </svg>
  );
}

export function CanvaIcon({ size = 28, className }: DockIconProps) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="10%" y1="90%" x2="90%" y2="10%">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="52%" stopColor="#2E7CF6" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11.5" fill={`url(#${gradId})`} />
      <path
        fill="#FFFFFF"
        d="M15.85 14.35c-.26 0-.47.18-.65.47-.78 1.28-1.95 2.02-3.27 2.02-1.85 0-3.04-1.58-3.04-3.95 0-3.07 1.83-5.64 4.18-5.64 1.07 0 1.69.57 1.69 1.38 0 .64-.39 1.07-.39 1.44 0 .25.2.42.5.42.68 0 1.45-.78 1.45-1.92 0-1.49-1.36-2.55-3.28-2.55-3.57 0-6.51 3.24-6.51 7.12 0 3.06 1.88 5.04 4.78 5.04 2.38 0 4.24-1.45 4.94-3.13.12-.29-.03-.7-.4-.7Z"
      />
    </svg>
  );
}

export function SpotifyIcon({ size = 28, className }: DockIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="12" fill="#1ED760" />
      <path
        fill="#FFFFFF"
        d="M17.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02Z"
      />
      <path
        fill="#FFFFFF"
        d="M18.961 14.04c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2Z"
      />
      <path
        fill="#FFFFFF"
        d="M19.081 10.68C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3Z"
      />
    </svg>
  );
}

export function MoviesIcon({ size = 28, className }: DockIconProps) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <rect x="2" y="8" width="20" height="13" rx="2.6" fill="#27272A" />
      <path
        d="M2.4 8.2L4.2 3.8A1.4 1.4 0 0 1 5.5 3h14.6a1.4 1.4 0 0 1 1.38 1.63L20.9 8.2H2.4Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M6.6 3L5.1 8.2h2.6L9.2 3H6.6Zm5.2 0-1.5 5.2h2.6L14.4 3h-2.6Zm5.2 0-1.5 5.2h2.6L19.6 3H17Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <path
        d="M10.1 11.65a.75.75 0 0 1 1.13-.65l4.3 2.55a.75.75 0 0 1 0 1.3l-4.3 2.55a.75.75 0 0 1-1.13-.65v-5.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LeetCodeIcon({ size = 28, className }: DockIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Top-right prong */}
      <path
        className="fill-[#171717] dark:fill-[#FAF9F6]"
        d="M13.483 0a1.374 1.374 0 0 0-.961.438L6.25 7.15l3.08 2.45 5.205-7.274A1.384 1.384 0 0 0 13.483 0Z"
      />
      {/* Orange C */}
      <path
        fill="#FFA116"
        d="M7.116 6.226 3.262 10.352a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202-1.78-.31-3.83.25-5.404 1.742Z"
      />
      {/* Gray bar */}
      <path
        fill="#B3B3B3"
        d="M10.617 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382Z"
      />
    </svg>
  );
}

export function XIcon({ size = 28, className }: DockIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        className="fill-[#0F1419] dark:fill-[#FAF9F6]"
        d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"
      />
    </svg>
  );
}

export function FacebookIcon({ size = 28, className }: DockIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12.044" r="11.5" fill="#FFFFFF" />
      <path
        fill="#0866FF"
        d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
      />
    </svg>
  );
}
