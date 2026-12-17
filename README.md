# Станислав Елисеев — визитка старшего менеджера по тендерной работе

Живая версия: <https://notpil333.github.io/stanislav-eliseev-portfolio-v2/>

## Стек

- **React 19 + TypeScript + Vite** — приложение.
- **Tailwind CSS v4 + shadcn/ui** — тема и утилиты.
- **Magic UI** — `Marquee`, `NumberTicker`, `BorderBeam`.
- **React Bits** — `SplitText`, `SpotlightCard` и `LiquidChrome`.
- **GSAP + ScrollTrigger** — появление секций, прогресс-бар, pinned-горизонтальная галерея кейсов.
- **Lenis** — плавный скролл и якорные ссылки.

## Дизайн

- Hero — живой WebGL-хром (React Bits `LiquidChrome`), который реагирует на курсор. При `prefers-reduced-motion` вместо WebGL показывается статичный синий градиент.
- Кейсы на широких экранах — pinned-горизонтальная галерея: GSAP ScrollTrigger прокручивает карточки вбок, пока секция закреплена. Карточки компактные, с фактами и результатом; процесс выделен отдельной широкой интерактивной карточкой.
- На мобильных и при reduced motion кейсы остаются обычным вертикальным списком.
- Цвета и типографика — в `app/src/styles/tokens.css`, вёрстка — в `app/src/styles/portfolio.css`.

## Структура

- `app/` — исходники React-проекта.
- `app/src/content.ts` — весь контент: цифры, компетенции, кейсы, опыт, контакты.
- `app/src/styles/tokens.css` — цвета, шрифты, размеры, отступы.
- `app/src/styles/portfolio.css` — вёрстка и визуал страницы.
- `index.html`, `assets/`, `favicon.svg` в корне — собранный сайт, который раздаёт GitHub Pages.

## Разработка

```bash
cd app
pnpm install
pnpm dev
```

## Сборка

```bash
cd app
pnpm build
```

Сборка кладёт `index.html` и `assets/` в корень репозитория. Именно эти файлы уходят на GitHub Pages, поэтому после изменения контента нужно пересобрать сайт.

Нужен один самодостаточный HTML (без папки `assets`) — для отправки или открытия двойным кликом:

```bash
cd app
pnpm build:single
```

Результат появится в `app/dist-single/index.html`. JS и CSS встраиваются внутрь файла; шрифты по-прежнему подгружаются с Google Fonts.

`base` для GitHub Pages задан в `app/vite.config.ts` как `/stanislav-eliseev-portfolio-v2/`. Если появится собственный домен или сайт переедет в другой путь, поменяй `base`.

## Контент

Тексты, цифры, места работы и контакты лежат в `app/src/content.ts`. Там же — ссылки на hh.ru, Telegram, email и телефон.
