# Universitas Infinita — Semper ultra, nusquam

Односторінковий лендінг вигаданого університету (React + Vite + Tailwind CSS v4 + three.js + Motion).

## Запуск

```bash
npm install
npm run dev            # локальний сервер розробки
npm run build          # звичайна збірка в dist/
npm run build:single   # один самодостатній index.html у dist-single/
```

## SEO

- Адреса сайту задається в `.env` (`VITE_SITE_URL`): з неї будуються canonical, Open Graph, Twitter-картки, JSON-LD, `robots.txt` і `sitemap.xml`
- Картинка для соцмереж: `public/og-image.jpg` (1200×630), іконки й маніфест лежать у `public/`
- `netlify.toml` вже містить команду збірки та папку `dist`

## Структура

- `src/components/InfinityScene.jsx` — 3D-символ нескінченності (three.js), частинки й реакція на рух миші
- `src/components/Hero.jsx` — шапка сайту й перший екран
- `src/components/Sections.jsx` — декларація, лічильники, стратегічний цикл, віхи, «вступ», футер
- `src/assets/` — герби (прозорий фон, webp)
- `src/index.css` — тема Tailwind (кольори, шрифти) й анімації

Форм для введення даних на сторінці немає: кнопка «Подати заявку» запускає нескінченний індикатор етапів.
