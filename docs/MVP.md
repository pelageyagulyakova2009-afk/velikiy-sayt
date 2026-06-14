# MVP: «Великий сайт» v1

**Срок:** 2–3 недели  
**Стек:** Next.js 15 · TypeScript · Tailwind CSS · Sanity CMS · Vercel

---

## 5 фич MVP

| # | Фича | Описание | Критерий готовности |
|---|---|---|---|
| 1 | **Главная + каталог статей** | Лендинг с hero, сетка последних публикаций | Главная отображает ≥6 статей из CMS |
| 2 | **Страница статьи** | Полный текст, автор, дата, обложка | SSR, корректные meta/OG-теги |
| 3 | **Админ через Sanity Studio** | Создание/редактирование статей в CMS | Статья появляется на сайте после publish |
| 4 | **Теги + поиск** | Фильтр по тегам, поиск по заголовку/тексту | `/tags/[tag]`, поиск на `/search` |
| 5 | **RSS + sitemap** | `/feed.xml`, `/sitemap.xml` | Валидный RSS, sitemap в Google Search Console |

---

## Вне scope v1 (бонус после релиза)

- Комментарии
- Подписка на рассылку
- Мультиязычность (i18n)
- Тёмная тема
- AI-генерация черновиков

---

## Структура репозитория (целевая)

```
velikiy-sayt/
├── src/
│   ├── app/           # App Router: страницы, API routes
│   ├── components/    # UI-компоненты
│   └── lib/           # Sanity client, utils
├── sanity/            # Sanity schema + studio config
├── docs/              # Документация проекта
└── public/            # Статика
```

---

## Этапы разработки

| Неделя | Задачи |
|---|---|
| **1** | Scaffold Next.js, Sanity schema (Post, Tag, Author), главная + `/blog/[slug]` |
| **2** | Теги, поиск, SEO (metadata, OG), RSS |
| **3** | Полировка UI, деплой на Vercel, README, sitemap |

---

## Переменные окружения

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=
```
