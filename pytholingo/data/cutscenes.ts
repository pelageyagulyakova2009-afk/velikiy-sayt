import { STORY_BEATS } from "@/data/storyBeats";
import { CHECKPOINT_STORIES } from "@/data/checkpointStories";

/** Реплики катсцен сюжетной арки (150 уровней) */

export type CutsceneSpeaker =
  | "professor"
  | "pelageechka"
  | "narrator"
  | "hacker"
  | "hacker_veil"
  | "hacker_cipher"
  | "hacker_glitch"
  | "hacker_spectrum"
  | "hacker_null"
  | "guardian_ai"
  | "player";

export interface CutsceneLine {
  speaker: CutsceneSpeaker;
  text: string;
  delay?: number;
}

export type ComicPanelStyle = "calm" | "glitch" | "alarm";
export type ComicLayout = "single" | "split" | "full";
export type ComicSfx = "bang" | "whoosh" | "pow" | "krack";
export type MarvelPanelLayout = "splash" | "dual" | "triple" | "wide";

export interface ComicPanel {
  id: string;
  layout: MarvelPanelLayout;
  locationKey?: string;
  panelStyle?: ComicPanelStyle;
  sfx?: ComicSfx;
  caption?: string;
  lines: CutsceneLine[];
}

export interface Cutscene {
  id: string;
  title: string;
  location?: string;
  locationKey?: string;
  lines: CutsceneLine[];
  triggerExplosion?: boolean;
  panelStyle?: ComicPanelStyle;
  comicLayout?: ComicLayout;
  sfx?: ComicSfx;
  panels?: ComicPanel[];
  pageTurn?: boolean;
}

export const CUTSCENES: Record<string, Cutscene> = {
  intro_hack: {
    id: "intro_hack",
    title: "Вторжение",
    lines: [
      {
        speaker: "pelageechka",
        text: "Данил Евгеньевич! Смотрите — на мониторе какая-то чушь! Все логи красные!",
        delay: 1200,
      },
      {
        speaker: "professor",
        text: "Спокойно, Пелагея. Это не «чушь» — это взлом. Кто-то шифрует наши данные прямо сейчас.",
        delay: 1400,
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Доступ заблокирован. Ваши файлы — наши файлы.",
        delay: 1000,
      },
      {
        speaker: "professor",
        text: "Стажёр, нам нужен ты. 150 уровней — и мы отобьём данные. Начнём с print().",
        delay: 1200,
      },
      {
        speaker: "pelageechka",
        text: "Давай-давай! У тебя получится — я в тебя верю!",
        delay: 800,
      },
    ],
  },
  rank_intermediate: {
    id: "rank_intermediate",
    title: "Средний ранг · операция продолжается",
    location: "Командный пункт · лаборатория",
    lines: [
      {
        speaker: "narrator",
        text: "Начальный ранг защищён. Данил Евгеньевич в плену у NullReference. Средний ранг — новая глава.",
        delay: 1200,
      },
      {
        speaker: "professor",
        text: "Стажёр… связь слабая. Я в изоляторе. Пиши код — я читаю ваши логи и шепчу подсказки.",
        delay: 1500,
      },
      {
        speaker: "hacker_veil",
        text: "Мы встретимся снова. На уровне 150. Не опаздывай.",
        delay: 1100,
      },
      {
        speaker: "player",
        text: "Уровни 51–100 — наш ответ. Вуаль, Шифр, Глитч — мы вас найдём.",
        delay: 1300,
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, поехали! Средний ранг не ждёт!",
        delay: 1000,
      },
    ],
  },
  rank_advanced: {
    id: "rank_advanced",
    title: "Продвинутый ранг · финальный фронт",
    location: "Холодный архив · вход в глубину",
    locationKey: "cold_reserve",
    lines: [
      {
        speaker: "pelageechka",
        text: "Стажёр, продвинутый ранг — только мы. Данил молчит, но архив цел. Уровни 101–150 — финал!",
        delay: 1400,
      },
      {
        speaker: "player",
        text: "Страж, NullReference — мы разберёмся. Интерпол ждёт наши данные.",
        delay: 1100,
      },
    ],
  },
  finale_interpol: {
    id: "finale_interpol",
    title: "Интерпол",
    lines: [
      {
        speaker: "pelageechka",
        text: "Мы вычислили IP! Хакеры из Арстотцкой Республики!",
        delay: 1400,
      },
      {
        speaker: "pelageechka",
        text: "Звоню в Интерпол! Прямо сейчас!",
        delay: 1000,
      },
      {
        speaker: "professor",
        text: "Стажёр… ты прошёл все 150 уровней. Ты спас лабораторию. Горжусь.",
        delay: 1500,
      },
      {
        speaker: "narrator",
        text: "Лаборатория снова в безопасности. Python — это навсегда.",
        delay: 1000,
      },
    ],
  },
};

/** Катсцена при входе на уровень после перехода ранга */
export const RANK_TRANSITION_CUTSCENES: Partial<Record<number, string>> = {
  101: "rank_intermediate",
  201: "rank_advanced",
};

/** Мини-катсены каждые 5 уровней (импорт из storyBeats) */
export { STORY_BEAT_LEVELS } from "@/data/storyBeats";

/** Катсцена после завершения уровня */
export const LEVEL_COMPLETE_CUTSCENES: Partial<Record<number, string>> = {
  100: "rank_intermediate",
  200: "rank_advanced",
};

export { CHECKPOINT_COMPLETE_LEVELS } from "@/data/checkpointStories";

export function getCutscene(id: string): Cutscene | undefined {
  return CUTSCENES[id] ?? STORY_BEATS[id] ?? CHECKPOINT_STORIES[id];
}
