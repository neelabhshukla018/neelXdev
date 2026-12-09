/**
 * Returns theme-adaptive props for technology icons so monochrome
 * dark/light brand colors remain high-contrast in both themes.
 */
export function getAdaptiveIconProps(color: string): {
  color?: string;
  className?: string;
} {
  const normalized = color.trim().toUpperCase();

  if (normalized === "#FFFFFF" || normalized === "#FFF" || normalized === "#010101" || normalized === "#000000") {
    return {
      className: "text-slate-900 dark:text-white",
    };
  }

  if (normalized === "#2D3748") {
    return {
      className: "text-[#2D3748] dark:text-[#94A3B8]",
    };
  }

  return { color };
}
