/** Icon set. Paths are our own authored markup, inlined as raw SVG. */

import type { IconName } from "@/content/types";

const paths: Record<IconName, string> = {
  plane: "<path d=\"M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 1 0-3-3L13 8 4.8 6.2a.5.5 0 0 0-.5.8l3.2 4-2 2H3l-1 1 3 1.5L6.5 19l1-1v-2.5l2-2 4 3.2a.5.5 0 0 0 .8-.5Z\"/>",
  warehouse: "<path d=\"M3 21V8.5L12 4l9 4.5V21\"/><path d=\"M3 21h18\"/><path d=\"M7 21v-7h10v7\"/><path d=\"M7 17.5h10\"/>",
  truck: "<path d=\"M2 16V6.5a.5.5 0 0 1 .5-.5H15v10\"/><path d=\"M15 9h3.6a1 1 0 0 1 .8.4l2.4 3.2a1 1 0 0 1 .2.6V16\"/><path d=\"M2 16h1.5\"/><path d=\"M10.5 16h5\"/><path d=\"M20.5 16H22\"/><circle cx=\"6.5\" cy=\"17.5\" r=\"2\"/><circle cx=\"18\" cy=\"17.5\" r=\"2\"/>",
  snowflake: "<path d=\"M12 2v20\"/><path d=\"m4.9 6.5 14.2 11\"/><path d=\"m19.1 6.5-14.2 11\"/><path d=\"m9 4 3 2.5L15 4\"/><path d=\"m9 20 3-2.5 3 2.5\"/><path d=\"m3.1 9.4 1 3.1-2.6 2\"/><path d=\"m20.9 9.4-1 3.1 2.6 2\"/>",
  package: "<path d=\"M21 8.5v7a1 1 0 0 1-.5.9l-8 4.3a1 1 0 0 1-1 0l-8-4.3a1 1 0 0 1-.5-.9v-7a1 1 0 0 1 .5-.9l8-4.3a1 1 0 0 1 1 0l8 4.3a1 1 0 0 1 .5.9Z\"/><path d=\"m3.3 8 8.7 4.6L20.7 8\"/><path d=\"M12 12.6V21\"/><path d=\"m7.5 5.3 8.7 4.6\"/>",
  refresh: "<path d=\"M21 12a9 9 0 0 1-15.5 6.2\"/><path d=\"M3 12a9 9 0 0 1 15.5-6.2\"/><path d=\"M18.5 2.5v3.5H15\"/><path d=\"M5.5 21.5V18H9\"/>",
  cart: "<circle cx=\"9.5\" cy=\"20\" r=\"1.4\"/><circle cx=\"18\" cy=\"20\" r=\"1.4\"/><path d=\"M2 3h2.2a1 1 0 0 1 1 .8L7.6 15a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8l1.6-7.4H6\"/>",
  users: "<path d=\"M16.5 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20\"/><circle cx=\"9.7\" cy=\"7.6\" r=\"3.6\"/><path d=\"M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5\"/><path d=\"M15.5 4.2a3.6 3.6 0 0 1 0 7\"/>",
  droplet: "<path d=\"M12 2.8s6 6.1 6 10.2a6 6 0 1 1-12 0C6 8.9 12 2.8 12 2.8Z\"/><path d=\"M9.3 14.4a2.9 2.9 0 0 0 2.7 2.8\"/>",
  atm: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2.5\"/><path d=\"M3 9h18\"/><path d=\"M7 13h4\"/><path d=\"M7 16.5h7\"/><circle cx=\"17\" cy=\"15\" r=\"1.3\"/>",
  bank: "<path d=\"M3 10h18\"/><path d=\"m12 3 9 5H3l9-5Z\"/><path d=\"M5.5 10v7\"/><path d=\"M10 10v7\"/><path d=\"M14 10v7\"/><path d=\"M18.5 10v7\"/><path d=\"M3 20.5h18\"/>",
  pill: "<path d=\"M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7Z\"/><path d=\"m7 7 7 7\"/>",
  bottle: "<path d=\"M10 2.5h4v3a3 3 0 0 0 .7 2l.9 1.1a4 4 0 0 1 .9 2.5v8.4a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-8.4a4 4 0 0 1 .9-2.5l.9-1.1a3 3 0 0 0 .7-2Z\"/><path d=\"M8.5 13.5h7\"/>",
  box: "<path d=\"M20.5 8.3v7.4a1.5 1.5 0 0 1-.8 1.3l-6.9 3.8a1.5 1.5 0 0 1-1.6 0l-6.9-3.8a1.5 1.5 0 0 1-.8-1.3V8.3a1.5 1.5 0 0 1 .8-1.3l6.9-3.8a1.5 1.5 0 0 1 1.6 0l6.9 3.8a1.5 1.5 0 0 1 .8 1.3Z\"/><path d=\"m3.6 7.3 8.4 4.6 8.4-4.6\"/><path d=\"M12 21.2v-9.3\"/>",
  flame: "<path d=\"M12 22a6.5 6.5 0 0 0 6.5-6.5c0-4.5-5-6.3-4.2-11.5-3 1.4-5.4 4.6-5.4 7.6 0 1.4-1.2 2-1.9 1.2A4 4 0 0 1 6.4 10a7.7 7.7 0 0 0-.9 5.5A6.5 6.5 0 0 0 12 22Z\"/>",
  gear: "<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M19.5 12a7.6 7.6 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7.4 7.4 0 0 0-2.1-1.2L14.6 3H9.4l-.4 2.7a7.4 7.4 0 0 0-2.1 1.2l-2.3-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-1a7.4 7.4 0 0 0 2.1 1.2l.4 2.7h5.2l.4-2.7a7.4 7.4 0 0 0 2.1-1.2l2.3 1 2-3.4-2-1.5c.07-.4.1-.8.1-1.2Z\"/>",
  leaf: "<path d=\"M4 20c0-8 5-14 16-14 0 10-6 14-12 14a8 8 0 0 1-4 0Z\"/><path d=\"M4 20c2-5 6-9 11-11\"/>",
  chain: "<path d=\"M9.5 14.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3\"/><path d=\"M14.5 9.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3\"/>",
  phone: "<path d=\"M21 16.9v2.6a1.6 1.6 0 0 1-1.8 1.6 17.4 17.4 0 0 1-7.6-2.7 17.1 17.1 0 0 1-5.3-5.3A17.4 17.4 0 0 1 3.6 5.4 1.6 1.6 0 0 1 5.2 3.6h2.6a1.6 1.6 0 0 1 1.6 1.4c.1 1 .3 1.9.6 2.8a1.6 1.6 0 0 1-.4 1.7L8.5 10.6a14 14 0 0 0 5 5l1.1-1.1a1.6 1.6 0 0 1 1.7-.4c.9.3 1.8.5 2.8.6a1.6 1.6 0 0 1 1.4 1.6Z\"/>",
  mail: "<rect x=\"2.5\" y=\"4.5\" width=\"19\" height=\"15\" rx=\"2\"/><path d=\"m3 6.5 8.1 5.7a1.5 1.5 0 0 0 1.8 0L21 6.5\"/>",
  pin: "<path d=\"M20 10.5c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10.2\" r=\"2.9\"/>",
  clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5.3l3.3 2\"/>",
  check: "<path d=\"m4.5 12.5 5 5 10-11\"/>",
  arrowRight: "<path d=\"M4 12h15.5\"/><path d=\"m13 5.5 6.5 6.5-6.5 6.5\"/>",
  arrowUp: "<path d=\"M12 20V4.5\"/><path d=\"m5.5 11 6.5-6.5 6.5 6.5\"/>",
  chevronDown: "<path d=\"m6 9.5 6 6 6-6\"/>",
  shield: "<path d=\"M12 22s8-3.5 8-10V5.7l-8-3-8 3V12c0 6.5 8 10 8 10Z\"/><path d=\"m8.8 12 2.3 2.3 4.1-4.6\"/>",
  globe: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3.2 9.5h17.6\"/><path d=\"M3.2 14.5h17.6\"/><path d=\"M12 3a15 15 0 0 1 0 18\"/><path d=\"M12 3a15 15 0 0 0 0 18\"/>",
  target: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/>",
  layers: "<path d=\"m12 2.8 9 4.7-9 4.7-9-4.7 9-4.7Z\"/><path d=\"m3 12.5 9 4.7 9-4.7\"/><path d=\"m3 17 9 4.7 9-4.7\"/>",
  route: "<circle cx=\"6\" cy=\"19\" r=\"2.5\"/><circle cx=\"18\" cy=\"5\" r=\"2.5\"/><path d=\"M15.5 5H9.2A3.2 3.2 0 0 0 9.2 11.4h5.6A3.2 3.2 0 0 1 14.8 17.8H8.5\"/>",
  headset: "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><path d=\"M4 14a2.5 2.5 0 0 1 2.5 2.5v1A2.5 2.5 0 0 1 4 20Z\"/><path d=\"M20 14a2.5 2.5 0 0 0-2.5 2.5v1A2.5 2.5 0 0 0 20 20Z\"/>",
  award: "<circle cx=\"12\" cy=\"9\" r=\"5.5\"/><path d=\"m8.5 13.8-1.3 7.4 4.8-2.6 4.8 2.6-1.3-7.4\"/>",
  search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m16.5 16.5 4 4\"/>",
  briefcase: "<rect x=\"2.5\" y=\"7\" width=\"19\" height=\"13\" rx=\"2\"/><path d=\"M8.5 7V5.2a1.7 1.7 0 0 1 1.7-1.7h3.6a1.7 1.7 0 0 1 1.7 1.7V7\"/><path d=\"M2.5 12.5h19\"/>",
  whatsapp: "<path d=\"M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a14.6 14.6 0 0 1-6.3-5.6c-.5-.8-.8-1.7-.8-2.6 0-1 .5-1.5.7-1.7a.8.8 0 0 1 .6-.3h.4c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6a9.5 9.5 0 0 0 4 3.5c.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5a2 2 0 0 1-.1.8Z\" fill=\"currentColor\" stroke=\"none\"/>",
  linkedin: "<path d=\"M4.5 9h3v11h-3Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6\" cy=\"5.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10.5 9h2.9v1.5a3.2 3.2 0 0 1 2.9-1.6c2.5 0 4.2 1.6 4.2 4.7V20h-3v-5.7c0-1.5-.6-2.4-1.9-2.4s-2.1.9-2.1 2.4V20h-3Z\" fill=\"currentColor\" stroke=\"none\"/>",
  facebook: "<path d=\"M14.5 8.5V6.9c0-.8.3-1.2 1.2-1.2h1.6V2.6h-2.7c-3 0-4.1 1.8-4.1 4.1v1.8H8.2v3.2h2.3V21h4v-9.3h2.6l.4-3.2Z\" fill=\"currentColor\" stroke=\"none\"/>",
  factory: "<path d=\"M3 21V10.5l6 3.5V10.5l6 3.5V4.5h5V21\"/><path d=\"M2 21h20\"/><path d=\"M6 17.5h2\"/><path d=\"M11 17.5h2\"/><path d=\"M16.5 17.5h2\"/>",
  chip: "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.6\"/><rect x=\"10\" y=\"10\" width=\"4\" height=\"4\" rx=\"0.6\"/><path d=\"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4\"/>",
  crane: "<path d=\"M5 21V9\"/><path d=\"M19 21V9\"/><path d=\"M3 9h18\"/><path d=\"M5 12.5h2.5\"/><path d=\"M16.5 12.5H19\"/><path d=\"M12 9v3\"/><rect x=\"8.5\" y=\"12\" width=\"7\" height=\"4.5\" rx=\"0.6\"/><path d=\"M2 21h20\"/>",
  instagram: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>",
};

export default function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}
