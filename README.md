# AI Automation Specialist Portfolio

Современный адаптивный лендинг-портфолио для AI Automation Specialist / AI Generalist.

## Стек

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn/UI-подход к компонентам
- next-themes для светлой и темной темы

## Запуск

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

На Windows, если PowerShell блокирует `npm.ps1`, используйте `npm.cmd`:

```bash
npm.cmd install
npm.cmd run clean
npm.cmd run dev
```

Dev-режим запускается через Turbopack. В этой Windows/OneDrive/кириллической папке обычный webpack dev-режим Next.js может отдавать HTML, но возвращать 404 на `/_next/static/chunks/app/page.js`, `layout.js`, `main-app.js` и `layout.css`.

## Production

```bash
npm run build
npm run start
```

## Если в dev появляются 404 на `_next/static`

Такое бывает, если одновременно запускать `next dev` и `next build` или если браузер держит старые dev-чанки.

1. Остановите dev-сервер.
2. Очистите `.next`.
3. Запустите Turbopack dev-сервер:

```bash
npm.cmd run clean
npm.cmd run dev
```

После этого обновите страницу с очисткой кеша браузера.

## Настройка

- Контакты находятся в массиве `contacts` в `app/page.tsx`.
- Резюме для скачивания: `public/resume-ai-automation-specialist.txt`.
- Hero-изображение: `public/images/ai-automation-hero.png`.
- Для корректных canonical/sitemap URL задайте `NEXT_PUBLIC_SITE_URL`.

## Деплой

Проект подготовлен для GitHub Pages через workflow `.github/workflows/pages.yml`.
Workflow собирает static export и публикует папку `out` в ветку `gh-pages`.

После push в ветку `main` GitHub Actions соберет статическую версию сайта и опубликует ее по адресу:

```text
https://l1ket.github.io/ai-automation-portfolio/
```

Кнопка скачивания резюме использует файл `public/Python-разработчик.doc`.
