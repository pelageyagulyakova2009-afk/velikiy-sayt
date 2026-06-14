import type { Exercise, Tier } from "../types";
import { getLabNode } from "../storyTasks";
import { ex, pick } from "./helpers";

type Gen = (tier: Tier, variant: number, levelId: number) => Exercise;

export const MINI_PROJECT_GENERATORS: Record<
  "beginner" | "intermediate" | "advanced",
  Gen
> = {
  beginner: (tier, variant, levelId) => {
    const node = getLabNode(levelId);
    const secret = (levelId % 5) + 3;
    const guess = secret - 1;
    if (tier >= 4) {
      return ex(
        `Проект Stepik · узел «${node}»: калькулятор лаборатории — выведи код доступа ${levelId % 7}.`,
        "# калькулятор\n",
        `${levelId % 7}\n`,
        `print(${levelId % 7})`,
        "На старте калькулятор просто показывает число."
      );
    }
    return ex(
      `Проект «Угадайка» · «${node}»: secret=${secret}, guess=${guess}. Выведи «Угадал!» или «Мимо!».`,
      `secret = ${secret}\nguess = ${guess}\n`,
      guess === secret ? "Угадал!\n" : "Мимо!\n",
      `secret = ${secret}\nguess = ${guess}\nif guess == secret:\n    print('Угадал!')\nelse:\n    print('Мимо!')`,
      "Сравни guess и secret."
    );
  },

  intermediate: (tier, variant, levelId) => {
    const words = ["привет", "мир", "python", "stepik"];
    const w = pick(words, variant + levelId);
    if (tier >= 5) {
      return ex(
        `Проект Stepik: шифр Цезаря — сдвинь «${w[0]}» на 1 (ord/chr) и выведи.`,
        `ch = '${w[0]}'\n`,
        `${String.fromCharCode(w.charCodeAt(0) + 1)}\n`,
        `ch = '${w[0]}'\nprint(chr(ord(ch) + 1))`,
        "ord → число, chr → буква."
      );
    }
    return ex(
      `Проект: генератор пароля — первые 4 символа «${w}${levelId}» через срез [:4].`,
      `raw = '${w}${levelId}'\n`,
      `${(`${w}${levelId}`).slice(0, 4)}\n`,
      `raw = '${w}${levelId}'\nprint(raw[:4])`,
      "Срез [:4] берёт первые 4 символа."
    );
  },

  advanced: (tier, variant, levelId) => {
    const ips = ["10.0.0.1", "192.168.0.5", "172.16.0.9"];
    const ip = pick(ips, levelId);
    if (tier >= 6) {
      return ex(
        `Проект: разбери IP «${ip}» через split('.') и выведи последний октет.`,
        `ip = '${ip}'\n`,
        `${ip.split(".").pop()}\n`,
        `ip = '${ip}'\nparts = ip.split('.')\nprint(parts[-1])`,
        "split('.') делит строку по точкам."
      );
    }
    return ex(
      `Проект: JSON-лог — data={'level': ${levelId % 50}}. Выведи значение ключа level.`,
      `data = {'level': ${levelId % 50}}\n`,
      `${levelId % 50}\n`,
      `data = {'level': ${levelId % 50}}\nprint(data['level'])`,
      "data['ключ'] — доступ к словарю."
    );
  },
};
