// How the run is laid out, and why: rider-run.md.
import {
  RIDER_HOOK,
  RIDER_HOOK_ATTRIBUTE,
  type RiderHook,
} from "../data/rider-hooks";
import { TRAIL_SEGMENT } from "../data/trail";

type Spot = { x: number; width: number };
type Leg = { from: number; to: number; spotAt: (y: number) => Spot };
type Box = {
  left: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
};
type Parts = {
  hero: Element;
  heroLinks: Element;
  avatar: HTMLImageElement;
  sprite: HTMLImageElement;
  work: Element;
  trail: Element;
  community: Element;
  lodge: Element;
  segments: Element[];
  stops: Element[];
};
type Run = {
  legs: Leg[];
  startY: number;
  endY: number;
  maxScroll: number;
  aspect: number;
  riderY: (scroll: number) => number;
};

const RUN_ATTRIBUTE = "data-rider-run";
const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)";

const CRUISE_ANCHOR = 0.5;
const ANCHOR_EASE_VIEWPORTS = 0.75;
const ANCHOR_EASE_PER_OFFSET = 3;
const LANE_MIN_WIDTH = 32;
const LANE_OVERHANG = 1;
const SHORT_HOP = 120;
const CARVE_MAX = 18;
const CARVE_MARGIN = 6;
const CARVE_WAVELENGTH = 360;
const CARVE_FADE = 0.15;
const PARK_WIDTH_SHARE = 0.09;
const PARK_SINK = 2;
const LEAN_SPAN = 30;
const LEAN_PER_SLOPE = 14;
const LEAN_MAX = 12;
const CURVE_SAMPLES = 32;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);
const mix = (from: number, to: number, share: number) =>
  from + (to - from) * share;
const smooth = (share: number) => share * share * (3 - 2 * share);
const shareOf = (value: number, from: number, to: number) =>
  to > from ? clamp((value - from) / (to - from), 0, 1) : 1;
// Half a pixel off the grid blurs the sprite, which shows when it stands in for the avatar.
const toDevicePixel = (value: number) =>
  Math.round(value * window.devicePixelRatio) / window.devicePixelRatio;

const bezier = ([a, b, c, d]: number[], t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

const curveXs = TRAIL_SEGMENT.curve.map(([x]) => x);
const curveYs = TRAIL_SEGMENT.curve.map(([, y]) => y);
const curveSamples = Array.from({ length: CURVE_SAMPLES + 1 }, (_, index) => {
  const t = index / CURVE_SAMPLES;
  return {
    progress: bezier(curveYs, t) / TRAIL_SEGMENT.height,
    offset: bezier(curveXs, t) / TRAIL_SEGMENT.width - 0.5,
  };
});

// Sideways offset of the trail, as a share of a segment's width, at a share of its height.
const segmentOffset = (progress: number) => {
  const next = curveSamples.findIndex((sample) => sample.progress >= progress);
  if (next < 0) return curveSamples[CURVE_SAMPLES].offset;
  if (next === 0) return curveSamples[0].offset;
  const before = curveSamples[next - 1];
  const after = curveSamples[next];
  return mix(
    before.offset,
    after.offset,
    shareOf(progress, before.progress, after.progress),
  );
};

const boxOf = (element: Element): Box => {
  const rect = element.getBoundingClientRect();
  const left = rect.left + window.scrollX;
  const top = rect.top + window.scrollY;
  return {
    left,
    top,
    bottom: top + rect.height,
    width: rect.width,
    height: rect.height,
    centerX: left + rect.width / 2,
    centerY: top + rect.height / 2,
  };
};

const isMirrored = (element: Element) =>
  new DOMMatrixReadOnly(getComputedStyle(element).transform).a < 0;

const glide = (from: number, to: number, start: Spot, end: Spot): Leg => ({
  from,
  to,
  spotAt: (y) => {
    const share = smooth(shareOf(y, from, to));
    return {
      x: mix(start.x, end.x, share),
      width: mix(start.width, end.width, share),
    };
  },
});

const carve = (from: number, to: number, lane: Spot, sway: number): Leg => ({
  from,
  to,
  spotAt: (y) => {
    const share = shareOf(y, from, to);
    const fade =
      smooth(shareOf(share, 0, CARVE_FADE)) *
      smooth(shareOf(1 - share, 0, CARVE_FADE));
    const wave = Math.sin(((y - from) / CARVE_WAVELENGTH) * 2 * Math.PI);
    return { x: lane.x + sway * fade * wave, width: lane.width };
  },
});

const followSegment = (segment: Element, width: number): Leg => {
  const box = boxOf(segment);
  const direction = isMirrored(segment) ? -1 : 1;
  return {
    from: box.top,
    to: box.bottom,
    spotAt: (y) => {
      const offset = segmentOffset(shareOf(y, box.top, box.bottom));
      return { x: box.centerX + direction * box.width * offset, width };
    },
  };
};

const spotOn = (legs: Leg[], y: number): Spot => {
  const leg = legs.findLast((candidate) => candidate.from <= y) ?? legs[0];
  return leg.spotAt(clamp(y, leg.from, leg.to));
};

const buildRun = (parts: Parts): Run => {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - viewportHeight,
    0,
  );

  const hero = boxOf(parts.hero);
  const heroLinks = boxOf(parts.heroLinks);
  const avatar = boxOf(parts.avatar);
  const work = boxOf(parts.work);
  const trail = boxOf(parts.trail);
  const community = boxOf(parts.community);
  const lodge = boxOf(parts.lodge);
  const aspect = avatar.height / avatar.width;
  const trailWidth = Number(parts.sprite.getAttribute("width"));

  const gutter = work.left;
  const laneWidth = clamp(gutter, LANE_MIN_WIDTH, trailWidth);
  const leftLane = Math.max(gutter / 2, laneWidth / 2 - LANE_OVERHANG);
  const sway = clamp((gutter - laneWidth) / 2 - CARVE_MARGIN, 0, CARVE_MAX);
  const lane: Spot = { x: leftLane, width: laneWidth };

  const trailLegs = parts.segments.map((segment) =>
    followSegment(segment, trailWidth),
  );
  const firstTrailLeg = trailLegs[0];
  const lastTrailLeg = trailLegs[trailLegs.length - 1];
  const trailStart = firstTrailLeg.spotAt(firstTrailLeg.from);
  const trailEnd = lastTrailLeg.spotAt(lastTrailLeg.to);
  const isShortHop = Math.abs(trailStart.x - lane.x) < SHORT_HOP;

  const lodgeIsOnRight = lodge.centerX - viewportWidth / 2 > SHORT_HOP;
  const valleyLane: Spot = {
    x: lodgeIsOnRight ? viewportWidth - leftLane : leftLane,
    width: laneWidth,
  };
  const stop = parts.stops
    .map(boxOf)
    .reduce((nearest, candidate) =>
      Math.abs(candidate.centerX - valleyLane.x) <
      Math.abs(nearest.centerX - valleyLane.x)
        ? candidate
        : nearest,
    );
  const park: Spot = {
    x: stop.centerX,
    width: clamp(lodge.width * PARK_WIDTH_SHARE, LANE_MIN_WIDTH, trailWidth),
  };
  const parkY = stop.bottom + PARK_SINK - (park.width * aspect) / 2;
  const linksAreBelowAvatar = heroLinks.top >= avatar.bottom;
  const dropInEnd = linksAreBelowAvatar ? heroLinks.top : hero.bottom;

  const legs = [
    glide(
      avatar.centerY,
      dropInEnd,
      { x: avatar.centerX, width: avatar.width },
      lane,
    ),
    carve(dropInEnd, work.bottom, lane, sway),
    isShortHop
      ? glide(trail.top, firstTrailLeg.from, lane, trailStart)
      : glide(work.bottom, trail.top, lane, trailStart),
    ...trailLegs,
    glide(lastTrailLeg.to, community.top, trailEnd, valleyLane),
    carve(community.top, lodge.top, valleyLane, sway),
    glide(lodge.top, parkY, valleyLane, park),
  ];

  const startAnchor = avatar.centerY / viewportHeight;
  const endAnchor = (parkY - maxScroll) / viewportHeight;
  const easeSpan = (anchor: number) =>
    Math.min(
      viewportHeight *
        Math.max(
          ANCHOR_EASE_VIEWPORTS,
          ANCHOR_EASE_PER_OFFSET * Math.abs(anchor - CRUISE_ANCHOR),
        ),
      maxScroll / 2,
    );
  const settleSpan = easeSpan(startAnchor);
  const arriveSpan = easeSpan(endAnchor);

  return {
    legs,
    startY: avatar.centerY,
    endY: parkY,
    maxScroll,
    aspect,
    riderY: (scroll) => {
      const settle = smooth(shareOf(scroll, 0, settleSpan));
      const arrive = smooth(shareOf(scroll, maxScroll - arriveSpan, maxScroll));
      const anchor = mix(
        mix(startAnchor, CRUISE_ANCHOR, settle),
        endAnchor,
        arrive,
      );
      return scroll + anchor * viewportHeight;
    },
  };
};

const find = <T extends Element>(hook: RiderHook) =>
  document.querySelector<T>(`[${RIDER_HOOK_ATTRIBUTE}="${hook}"]`);
const findAll = (hook: RiderHook) => [
  ...document.querySelectorAll(`[${RIDER_HOOK_ATTRIBUTE}="${hook}"]`),
];

const findParts = (): Parts | null => {
  const hero = find(RIDER_HOOK.hero);
  const heroLinks = find(RIDER_HOOK.heroLinks);
  const avatar = find<HTMLImageElement>(RIDER_HOOK.avatar);
  const sprite = find<HTMLImageElement>(RIDER_HOOK.sprite);
  const work = find(RIDER_HOOK.work);
  const trail = find(RIDER_HOOK.trail);
  const community = find(RIDER_HOOK.community);
  const lodge = find(RIDER_HOOK.lodge);
  const segments = findAll(RIDER_HOOK.segment);
  const stops = findAll(RIDER_HOOK.stop);
  if (!hero || !heroLinks || !avatar || !sprite) return null;
  if (!work || !trail || !community || !lodge) return null;
  if (!segments.length || !stops.length) return null;
  return {
    hero,
    heroLinks,
    avatar,
    sprite,
    work,
    trail,
    community,
    lodge,
    segments,
    stops,
  };
};

export const startRiderRun = () => {
  const parts = findParts();
  if (!parts) return;

  const { sprite } = parts;
  const root = document.documentElement;
  const motion = window.matchMedia(MOTION_ALLOWED);
  let run: Run | null = null;
  let frame = 0;

  const draw = () => {
    frame = 0;
    if (!run) return;
    const scroll = clamp(window.scrollY, 0, run.maxScroll);
    const y = run.riderY(scroll);
    const { x, width } = spotOn(run.legs, y);
    const height = width * run.aspect;
    const slope =
      (spotOn(run.legs, y + LEAN_SPAN).x - spotOn(run.legs, y - LEAN_SPAN).x) /
      (2 * LEAN_SPAN);
    const offTheEnds = smooth(
      shareOf(Math.min(y - run.startY, run.endY - y), 0, 2 * LEAN_SPAN),
    );
    const lean =
      clamp(slope * LEAN_PER_SLOPE, -LEAN_MAX, LEAN_MAX) * offTheEnds;
    const left = toDevicePixel(x - width / 2);
    const top = toDevicePixel(y - scroll - height / 2);
    sprite.style.width = `${width.toFixed(1)}px`;
    sprite.style.transform = `translate(${left}px, ${top}px) rotate(${lean.toFixed(1)}deg)`;
  };

  const requestDraw = () => {
    frame ||= requestAnimationFrame(draw);
  };
  const measure = () => {
    run = buildRun(parts);
    draw();
  };
  const resizes = new ResizeObserver(measure);

  const start = async () => {
    sprite.loading = "eager";
    try {
      await sprite.decode();
    } catch {
      return;
    }
    if (run || !motion.matches) return;
    root.setAttribute(RUN_ATTRIBUTE, "");
    measure();
    resizes.observe(root);
    window.addEventListener("scroll", requestDraw, { passive: true });
    window.addEventListener("resize", measure);
  };

  const stop = () => {
    run = null;
    cancelAnimationFrame(frame);
    frame = 0;
    resizes.disconnect();
    window.removeEventListener("scroll", requestDraw);
    window.removeEventListener("resize", measure);
    root.removeAttribute(RUN_ATTRIBUTE);
    sprite.style.width = "";
    sprite.style.transform = "";
  };

  motion.addEventListener("change", () => (motion.matches ? start() : stop()));
  if (motion.matches) start();
};
