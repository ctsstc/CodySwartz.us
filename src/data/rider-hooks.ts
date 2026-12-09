export const RIDER_HOOK_ATTRIBUTE = "data-rider";

export const RIDER_HOOK = {
  hero: "hero",
  heroLinks: "hero-links",
  avatar: "avatar",
  sprite: "sprite",
  work: "work",
  trail: "trail",
  segment: "segment",
  community: "community",
  lodge: "lodge",
  turn: "turn",
  stop: "stop",
} as const;

export type RiderHook = (typeof RIDER_HOOK)[keyof typeof RIDER_HOOK];
