/**
 * Returns minimal monochromatic theme-adaptive props for technology icons
 * matching the warm charcoal & cream editorial palette.
 */
export function getAdaptiveIconProps(_color?: string): {
  color?: string;
  className?: string;
} {
  void _color;

  return {
    className: "text-[#262624] dark:text-[#FAF9F6]",
  };
}
