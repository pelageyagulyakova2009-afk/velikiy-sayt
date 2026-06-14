# Pytholingo

**Pytholingo** — веб-приложение для изучения Python в стиле Duolingo: короткие уроки, XP, daily streak и карта прогресса.

Форк [HudsonGri/py-lab-game](https://github.com/HudsonGri/py-lab-game) (Professor Py's Lab) с добавлением геймификации по образцу [LudoLatin](https://github.com/ludolatin/ludolatin) и упражнений из [Pylings](https://github.com/CompEng0001/Pylings).

## Возможности

- **Карта уроков** (`/lessons`) — 8 уроков Python с последовательной разблокировкой
- **XP и уровни** — очки за прохождение, уровень = `floor(xp / 100) + 1`
- **Daily streak** — серия дней при ежедневных визитах
- **Сюжетная игра** — 10 уровней: хакеры vs лаборатория (Данил Евгеньевич + Пелагеечка)
- **Катсцены** — `CutscenePlayer` + `data/cutscenes.ts`
- **Комната** (`/overworld`) — point-and-click по 10 станциям
- **Целостность системы** — `CrisisMeter` (game over при 0%)

## Быстрый старт

```bash
cd pytholingo
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Структура

```
pytholingo/
├── data/lessons.yaml      # Уроки (YAML)
├── lib/
│   ├── lessons.ts         # Загрузчик уроков
│   └── progress.ts        # XP, streak, localStorage
├── app/
│   ├── lessons/           # Карта уроков + челленджи
│   ├── game/              # Сюжетные уровни 1–4
│   └── overworld/         # Комната лаборатории (point-and-click)
└── docs/
    ├── LESSON_SCHEMA.md
    └── LUDOLATIN_PATTERNS.md
```

## Уроки (10 уровней)

| # | Название | Python | Маршрут |
|---|----------|--------|---------|
| 1 | Вторжение | print, переменные | `/game/1` |
| 2 | След хакера | списки | `/game/2` |
| 3 | Брешь в периметре | if/else | `/game/3` |
| 4 | Ложный след | while | `/game/4` |
| 5 | Тишина в эфире | def | `/game/5` |
| 6 | Пелагея берёт управление | строки | `/game/6` |
| 7 | Взлом ответный | dict | `/game/7` |
| 8 | Туннель | вложенные for | `/game/8` |
| 9 | Точка входа | данные | `/game/9` |
| 10 | IP-адрес | join, финал | `/game/10` |

## Референсы

- [py-lab-game](https://github.com/HudsonGri/py-lab-game) — база (редактор, сюжет)
- [ludolatin](https://github.com/ludolatin/ludolatin) — XP, streak, YAML-уроки
- [Pylings](https://github.com/CompEng0001/Pylings) — упражнения Python

## ИИ-помощник Пелагеи

На экране уровня (`/game/[level]`) доступен ИИ-помощник: подсказки по коду и кнопка «Объясни проще» в справке.

1. Скопируйте `.env.example` в `.env.local`
2. Заполните ключи Yandex Cloud / AI Studio (агент на DeepSeek) или `DEEPSEEK_API_KEY`
3. Перезапустите `npm run dev`

```env
AI_TUTOR_PROVIDER=yandex_agent
YANDEX_API_KEY=
YANDEX_FOLDER_ID=
YANDEX_AGENT_ID=
DEEPSEEK_API_KEY=
```

Без ключей помощник работает в офлайн-режиме (статичные подсказки). Лимит запросов: `AI_TUTOR_MAX_PER_SESSION` (по умолчанию 15).

## Лицензия

Основано на open-source проекте py-lab-game. См. оригинальный репозиторий для условий лицензии.
