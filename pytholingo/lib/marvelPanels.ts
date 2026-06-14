import type {
  ComicPanel,
  ComicPanelStyle,
  ComicSfx,
  Cutscene,
  CutsceneLine,
  MarvelPanelLayout,
} from "@/data/cutscenes";
import type { LocationKey } from "@/data/story/locationBackgrounds";

const HQ_ROTATION: LocationKey[] = [
  "lab",
  "monitoring",
  "command",
  "server",
  "corridor",
  "dev_wing",
  "terminal",
  "office",
  "tunnel",
  "mainframe",
];

const PANEL_STYLES: ComicPanelStyle[] = ["calm", "glitch", "alarm"];
const LAYOUTS: MarvelPanelLayout[] = ["dual", "triple", "wide", "splash"];

export function locationForBeat(level: number): LocationKey {
  return HQ_ROTATION[Math.floor((level - 5) / 5) % HQ_ROTATION.length];
}

export function panelStyleForLevel(level: number): ComicPanelStyle {
  return PANEL_STYLES[Math.floor(level / 15) % PANEL_STYLES.length];
}

export function buildMarvelPanels(
  prefix: string,
  lines: CutsceneLine[],
  options: {
    locationKey?: LocationKey | string;
    panelStyle?: ComicPanelStyle;
    caption?: string;
    sfx?: ComicSfx;
    layout?: MarvelPanelLayout;
    panelCount?: number;
  } = {}
): ComicPanel[] {
  const count = options.panelCount ?? Math.min(3, Math.max(2, Math.ceil(lines.length / 2)));
  const chunkSize = Math.max(1, Math.ceil(lines.length / count));
  const panels: ComicPanel[] = [];

  for (let i = 0; i < count; i++) {
    const chunk = lines.slice(i * chunkSize, (i + 1) * chunkSize);
    if (!chunk.length) continue;
    panels.push({
      id: `${prefix}_p${i + 1}`,
      layout: options.layout ?? LAYOUTS[i % LAYOUTS.length],
      locationKey: options.locationKey,
      panelStyle: options.panelStyle,
      caption: i === 0 ? options.caption : undefined,
      sfx: i === count - 1 ? options.sfx : undefined,
      lines: chunk,
    });
  }

  return panels;
}

export function withMarvelPanels(
  cutscene: Cutscene,
  options: {
    panelCount?: number;
    caption?: string;
  } = {}
): Cutscene {
  if (cutscene.panels?.length) return cutscene;
  return {
    ...cutscene,
    pageTurn: true,
    panels: buildMarvelPanels(cutscene.id, cutscene.lines, {
      locationKey: cutscene.locationKey,
      panelStyle: cutscene.panelStyle,
      caption: options.caption ?? cutscene.location,
      sfx: cutscene.sfx,
      panelCount: options.panelCount,
    }),
  };
}

export function withMarvelPanelsList(scenes: Cutscene[]): Cutscene[] {
  return scenes.map((s) => withMarvelPanels(s));
}
