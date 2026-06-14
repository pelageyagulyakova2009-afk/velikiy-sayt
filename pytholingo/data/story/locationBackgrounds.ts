/** Фоны локаций для саг и ключевых катсцен */

export type LocationKey =
  | "corridor"
  | "monitoring"
  | "server"
  | "office"
  | "tunnel"
  | "mainframe"
  | "terminal"
  | "command"
  | "cold_reserve"
  | "cable_bridge"
  | "ghost_office"
  | "dark_datacenter"
  | "clue_hall"
  | "digital_court"
  | "guardian_core"
  | "interpol"
  | "lab"
  | "break_room"
  | "dev_wing"
  | "emergency_terminal"
  | "archive";

export interface LocationBackground {
  imageSrc?: string;
  gradientClass: string;
  overlayOpacity: number;
  parallax?: boolean;
}

export const LOCATION_BACKGROUNDS: Record<LocationKey, LocationBackground> = {
  corridor: {
    imageSrc: "/game/bg-lab-empty.png",
    gradientClass: "from-zinc-900/80 via-black/70 to-zinc-950/90",
    overlayOpacity: 0.72,
    parallax: true,
  },
  monitoring: {
    imageSrc: "/game/bg-lab-pelageya.png",
    gradientClass: "from-sky-950/70 via-black/75 to-zinc-950/90",
    overlayOpacity: 0.7,
    parallax: true,
  },
  server: {
    imageSrc: "/game/terminal.png",
    gradientClass: "from-emerald-950/60 via-black/80 to-zinc-950/95",
    overlayOpacity: 0.78,
    parallax: true,
  },
  office: {
    imageSrc: "/game/pelageya-room.png",
    gradientClass: "from-amber-950/50 via-black/75 to-zinc-950/90",
    overlayOpacity: 0.68,
  },
  tunnel: {
    imageSrc: "/game/bg.png",
    gradientClass: "from-violet-950/80 via-black/85 to-black/95",
    overlayOpacity: 0.82,
    parallax: true,
  },
  mainframe: {
    imageSrc: "/game/terminal.png",
    gradientClass: "from-red-950/70 via-black/85 to-zinc-950/95",
    overlayOpacity: 0.8,
    parallax: true,
  },
  terminal: {
    imageSrc: "/game/terminal.png",
    gradientClass: "from-cyan-950/50 via-black/80 to-zinc-950/90",
    overlayOpacity: 0.75,
  },
  command: {
    imageSrc: "/game/bg-lab-empty.png",
    gradientClass: "from-slate-900/70 via-black/75 to-zinc-950/90",
    overlayOpacity: 0.7,
  },
  cold_reserve: {
    imageSrc: "/game/bg-o.png",
    gradientClass: "from-blue-950/60 via-indigo-950/80 to-black/90",
    overlayOpacity: 0.74,
    parallax: true,
  },
  cable_bridge: {
    imageSrc: "/game/bg.png",
    gradientClass: "from-purple-950/70 via-black/80 to-zinc-950/95",
    overlayOpacity: 0.8,
    parallax: true,
  },
  ghost_office: {
    imageSrc: "/game/pelageya-room.png",
    gradientClass: "from-zinc-800/60 via-black/85 to-black/95",
    overlayOpacity: 0.85,
  },
  dark_datacenter: {
    imageSrc: "/game/bg.png",
    gradientClass: "from-black via-zinc-950/95 to-black",
    overlayOpacity: 0.88,
    parallax: true,
  },
  clue_hall: {
    imageSrc: "/game/bg-lab-pelageya.png",
    gradientClass: "from-amber-900/40 via-black/80 to-zinc-950/90",
    overlayOpacity: 0.72,
  },
  digital_court: {
    imageSrc: "/game/bg-o.png",
    gradientClass: "from-violet-950/60 via-black/85 to-red-950/70",
    overlayOpacity: 0.8,
  },
  guardian_core: {
    imageSrc: "/game/terminal.png",
    gradientClass: "from-yellow-900/40 via-black/85 to-amber-950/80",
    overlayOpacity: 0.82,
    parallax: true,
  },
  interpol: {
    imageSrc: "/game/bg-lab-pelageya.png",
    gradientClass: "from-sky-900/50 via-black/70 to-emerald-950/60",
    overlayOpacity: 0.65,
  },
  lab: {
    imageSrc: "/game/bg-lab-pelageya.png",
    gradientClass: "from-emerald-950/40 via-black/70 to-sky-950/50",
    overlayOpacity: 0.6,
  },
  break_room: {
    imageSrc: "/game/pelageya-room.png",
    gradientClass: "from-amber-950/50 via-black/70 to-zinc-950/85",
    overlayOpacity: 0.65,
  },
  dev_wing: {
    imageSrc: "/game/bg-lab-empty.png",
    gradientClass: "from-cyan-950/50 via-black/75 to-emerald-950/70",
    overlayOpacity: 0.7,
    parallax: true,
  },
  emergency_terminal: {
    imageSrc: "/game/terminal.png",
    gradientClass: "from-red-950/70 via-black/85 to-zinc-950/95",
    overlayOpacity: 0.82,
    parallax: true,
  },
  archive: {
    imageSrc: "/game/bg-o.png",
    gradientClass: "from-indigo-950/60 via-black/80 to-violet-950/70",
    overlayOpacity: 0.75,
    parallax: true,
  },
};

const LOCATION_HINTS: [RegExp, LocationKey][] = [
  [/коридор|командный/i, "corridor"],
  [/мониторинг/i, "monitoring"],
  [/серверн/i, "server"],
  [/кабинет|призрак/i, "office"],
  [/туннел/i, "tunnel"],
  [/главный сервер|ядро ранга/i, "mainframe"],
  [/терминал/i, "terminal"],
  [/холодн|лёд|резервный зал/i, "cold_reserve"],
  [/мост кабел/i, "cable_bridge"],
  [/дата-центр/i, "dark_datacenter"],
  [/улик/i, "clue_hall"],
  [/суд/i, "digital_court"],
  [/страж/i, "guardian_core"],
  [/интерпол/i, "interpol"],
  [/лаборатор/i, "lab"],
];

export function resolveLocationBackground(
  locationKey?: string,
  locationLabel?: string
): LocationBackground {
  if (locationKey && locationKey in LOCATION_BACKGROUNDS) {
    return LOCATION_BACKGROUNDS[locationKey as LocationKey];
  }
  if (locationLabel) {
    for (const [re, key] of LOCATION_HINTS) {
      if (re.test(locationLabel)) {
        return LOCATION_BACKGROUNDS[key];
      }
    }
  }
  return {
    gradientClass: "from-zinc-900 via-black to-zinc-950",
    overlayOpacity: 0.75,
  };
}
