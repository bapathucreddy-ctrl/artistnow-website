import { BadgeCheck } from "lucide-react";

/** The blue verified badge used everywhere a professional has passed review. */
export const VERIFIED_BLUE = "#1d9bf0";

export default function VerifiedTick({ className = "h-4 w-4", title = "Verified" }: { className?: string; title?: string }) {
  return (
    <BadgeCheck
      className={`shrink-0 text-white ${className}`}
      fill={VERIFIED_BLUE}
      strokeWidth={2.2}
      aria-label={title}
      role="img"
    />
  );
}
