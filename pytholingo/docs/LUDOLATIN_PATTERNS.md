# Паттерны LudoLatin (референс для Pytholingo)

Источник: [ludolatin/ludolatin](https://github.com/ludolatin/ludolatin)

## Уроки в YAML

LudoLatin загружает контент из `data/lessons.yml` и `data/quiz_data.yml` через `manage.py`:

- `load_lessons()` — структура курса (темы, порядок)
- `load_quiz_data()` — вопросы и предложения для квизов

Pytholingo использует аналогичный подход: `data/lessons.yaml` + загрузчик в `lib/lessons.ts`.

## XP (очки)

Из `app/quiz/common.py`:

- Базовый счёт: `количество_вопросов * 2`
- Штраф за неверные ответы
- Минимум 3 XP за урок

В Pytholingo: фиксированный `xp_reward` за урок (10–20 XP), минимум 5 XP.

## Streak (серия дней)

Из `app/quiz/victory.py` и `app/store/views.py`:

- Streak сбрасывается, если с последней активности прошло **> 36 часов**
- При завершении квиза обновляется `streak_start_date`

В Pytholingo (localStorage):

- Если последний визит был **вчера** → streak + 1
- Если **сегодня** → streak без изменений
- Если **раньше вчера** → streak = 1

## Последовательная разблокировка

Из `app/quiz/victory.py`:

```python
if user.quiz_id <= quiz_id:
    user.quiz_id += 1  # открыть следующий урок
```

В Pytholingo: урок N+1 разблокируется после `completeLesson(lesson-N)`.

## Прогресс урока

Из `app/quiz/common.py`:

```python
progress = len(correct) / total_questions * 100
```

В Pytholingo: урок либо `completed`, либо `locked` / `available`.
