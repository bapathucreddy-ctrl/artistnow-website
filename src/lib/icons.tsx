import { Brush, Camera, Clapperboard, Scissors, Shirt, Sparkles, type LucideProps } from "lucide-react";

const map = {
  photography: Camera,
  makeup: Brush,
  hair: Scissors,
  costume: Shirt,
  video: Clapperboard,
  content: Sparkles,
} as const;

export type ServiceId = keyof typeof map;

/** Line icon for a service category. */
export function ServiceIcon({ id, ...props }: { id: string } & LucideProps) {
  const Icon = map[id as ServiceId] ?? Sparkles;
  return <Icon strokeWidth={1.75} aria-hidden {...props} />;
}
