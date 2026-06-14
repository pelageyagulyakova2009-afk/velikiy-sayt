# Схема YAML-уроков Pytholingo

Файл: [`data/lessons.yaml`](../data/lessons.yaml)

## Корневая структура

```yaml
course:
  id: python-basics
  title: Python Basics
  language: python

lessons:
  - id: lesson-01
    order: 1
    title: "Привет, мир!"
    topic: basics
    description: "Функция print()"
    xp_reward: 10
    route: /game/1          # или /lessons/challenge/lesson-05
    unlock_after: null      # первый урок всегда открыт
    pylings_ref: "01_variables/intro"
```

## Поля урока

| Поле | Тип | Обязательно | Описание |
|---|---|---|---|
| `id` | string | да | Уникальный ID (`lesson-01`) |
| `order` | number | да | Порядок на карте |
| `title` | string | да | Название на карте |
| `topic` | string | да | Группа: `basics`, `control`, `data` |
| `description` | string | да | Краткое описание |
| `xp_reward` | number | да | XP за прохождение |
| `route` | string | да | URL игры или челленджа |
| `unlock_after` | string \| null | да | ID предыдущего урока |
| `pylings_ref` | string | нет | Ссылка на упражнение [Pylings](https://github.com/CompEng0001/Pylings) |

## Типы маршрутов

- `/game/1` … `/game/4` — сюжетные уровни из форка py-lab-game
- `/lessons/challenge/lesson-05` — короткие челленджи (if, for, def, while)

## Геймификация

- **XP**: суммируется в `localStorage` (`pytholingo_progress`)
- **Уровень**: `floor(xp / 100) + 1`
- **Streak**: обновляется при каждом визите на сайт
- **Разблокировка**: только если `unlock_after` завершён
