import {
  LOCATION_BACKGROUNDS,
  type LocationKey,
} from "@/data/story/locationBackgrounds";

const BLOCK_LOCATIONS: LocationKey[] = [
  "lab",
  "corridor",
  "monitoring",
  "break_room",
  "dev_wing",
  "server",
  "terminal",
  "command",
  "tunnel",
  "emergency_terminal",
  "mainframe",
  "office",
  "cold_reserve",
  "cable_bridge",
  "ghost_office",
  "dark_datacenter",
  "clue_hall",
  "digital_court",
  "guardian_core",
  "interpol",
];

/** Фон меняется каждые 5 уровней */
export function getLevelBackgroundKey(levelId: number): LocationKey {
  const block = Math.floor((levelId - 1) / 5);
  return BLOCK_LOCATIONS[block % BLOCK_LOCATIONS.length] ?? "lab";
}

export function getLevelBackgroundSrc(levelId: number): string {
  const key = getLevelBackgroundKey(levelId);
  const bg = LOCATION_BACKGROUNDS[key];
  return bg.imageSrc ?? "/game/terminal.png";
}

export function getLevelBackgroundGradient(levelId: number): string {
  const key = getLevelBackgroundKey(levelId);
  return LOCATION_BACKGROUNDS[key].gradientClass;
}
