# Shahrom Sharipov — портфолио

Сайт-портфолио на React и Vite. Один дизайн для двух портфолио (Shahrom и Zikriolloh): код одинаковый, отличаются только данные в `src/data/profile.js`.

## Как изменить содержимое

Все тексты, навыки, опыт, проекты, ссылки и пути к фото находятся в одном файле — **`src/data/profile.js`**. Компоненты трогать не нужно.

- Пустой массив `experience` или `projects` скрывает соответствующий раздел и пункт меню.
- Фото лежат в `public/images`. Для быстрой загрузки сайт показывает лёгкие WebP-копии из `public/images/optimized`, а оригиналы остаются как запасной вариант.
- Резюме — в `public/images/CV`.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # готовая сборка в dist/
```

## Структура

```
src/
  data/profile.js     ← все данные сайта
  components/         ← разделы страницы
  styles.css          ← весь дизайн (цвета и шрифты в :root)
```
